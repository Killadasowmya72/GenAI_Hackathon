# --- FINAL VERSION ---
import os
import logging
import json
from typing import Optional, List, Dict, Tuple
from fastapi import FastAPI, HTTPException, status
from fastapi.responses import HTMLResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, ValidationError
from dotenv import load_dotenv
import google.generativeai as genai
import folium
from geopy.geocoders import Nominatim
from geopy.exc import GeocoderUnavailable, GeocoderTimedOut
import httpx
from cachetools import LRUCache

# --- Configuration & App Initialization ---
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)
load_dotenv()
FIREBASE_AUTH_BASE_URL = os.getenv("FIREBASE_AUTH_BASE_URL")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if not GEMINI_API_KEY:
    logger.warning("GEMINI_API_KEY not found in .env file. AI features will fail.")
else:
    genai.configure(api_key=GEMINI_API_KEY)
    gemini_model = genai.GenerativeModel('gemini-1.5-flash')

app = FastAPI(title="GoRomeoAI Travel Planner API", description="Backend for the AI-powered travel itinerary planner.", version="1.0.0")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"])

# --- In-memory caches ---
geocode_cache = LRUCache(maxsize=128)
route_cache = LRUCache(maxsize=64) # Caches marker maps

# --- Pydantic Models ---
class AuthDetails(BaseModel): identifier: str; password: str
class SendOtpRequest(BaseModel): identifier: str
class VerifyOtpRequest(BaseModel): identifier: str; otp: str
class ActivityInDestination(BaseModel): name: str; description: str; plottableLocation: str
class DestinationDetail(BaseModel): city: str; duration: int; activities: List[ActivityInDestination]
class AIGoodResponse(BaseModel): tripName: str; days: int; totalCost: int; destinations: List[DestinationDetail]
class Activity(BaseModel): id: int; title: str; time: str; description: str; image: str; plottableLocation: Optional[str] = None
class ItineraryResponse(BaseModel): destination: str; duration: int; totalCost: int; days: Dict[str, List[Activity]]
class FormPreferences(BaseModel): destination: str; dateRange: Tuple[Optional[str], Optional[str]]; budget: str; travelers: int; interests: List[str]; transportMode: str; hotelPreference: str; dietaryPreference: str
class ItineraryMapRequest(BaseModel): itinerary: ItineraryResponse

# --- API Endpoints ---

@app.get("/")
def read_root(): return {"message": "Welcome to the GoRomeoAI Planner Backend"}

# --- Auth Endpoints ---
async def forward_request(endpoint: str, payload: dict, send_method: str = "params"):
    async with httpx.AsyncClient() as client:
        try:
            if 'identifier' in payload: payload['email'] = payload.pop('identifier')
            if send_method == "json": response = await client.post(f"{FIREBASE_AUTH_BASE_URL}/{endpoint}", json=payload)
            else: response = await client.post(f"{FIREBASE_AUTH_BASE_URL}/{endpoint}", params=payload)
            response.raise_for_status()
            return response.json()
        except httpx.HTTPStatusError as exc:
            logger.error(f"Error forwarding request to {endpoint}: {exc.response.text}")
            detail = exc.response.json().get("detail", "An error occurred.")
            raise HTTPException(status_code=exc.response.status_code, detail=detail)
        except httpx.RequestError as exc:
            logger.error(f"Network error while contacting auth service: {exc}")
            raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail="Auth service is unavailable.")
@app.post("/signup")
async def signup(details: AuthDetails): return await forward_request("signup", details.dict(), send_method="params")
@app.post("/login")
async def login(details: AuthDetails): return await forward_request("login", details.dict(), send_method="params")
@app.post("/send_otp")
async def send_otp(details: SendOtpRequest): return await forward_request("send_otp", details.dict(), send_method="json")
@app.post("/verify_otp")
async def verify_otp(details: VerifyOtpRequest):
    payload = {"identifier": details.identifier, "code": details.otp}
    return await forward_request("verify_otp", payload, send_method="json")

# --- Itinerary Generation Endpoint ---
@app.post("/generate_itinerary", response_model=ItineraryResponse)
async def generate_itinerary_endpoint(preferences: FormPreferences):
    if not GEMINI_API_KEY:
        raise HTTPException(status_code=500, detail="Gemini API key is not configured.")
    prompt = f"""
    You are an expert travel planner AI for an Indian audience. Your task is to generate a detailed, realistic travel itinerary.
    Your response MUST be a single, valid JSON object that strictly adheres to the structure of the AIGoodResponse model. Do not include any text, notes, or explanations outside of the JSON object.

    **User Preferences:**
    - Destination: {preferences.destination}
    - Budget (per person): INR {preferences.budget}
    - Number of Travelers: {preferences.travelers}
    - Travel Dates: From {preferences.dateRange[0]} to {preferences.dateRange[1]}
    - Interests: {', '.join(preferences.interests)}
    - Transport Mode: {preferences.transportMode}
    - Hotel Preference: {preferences.hotelPreference}
    - Dietary Preference: {preferences.dietaryPreference}

    **Required JSON Output Structure:**
    {{
      "tripName": "A creative and appealing name for the trip to {preferences.destination}",
      "days": <total number of days for the trip>,
      "totalCost": <an estimated total cost in INR for one person, as an integer>,
      "destinations": [
        {{
          "city": "Name of the city or area within {preferences.destination}",
          "duration": <number of days to spend in this specific city/area>,
          "activities": [
            {{
              "name": "Name of the activity or place",
              "description": "A brief, engaging one-sentence description of the activity.",
              "plottableLocation": "A real, specific, and plottable location name for mapping (e.g., 'India Gate, New Delhi' or 'Calangute Beach, Goa')."
            }}
          ]
        }}
      ]
    }}

    **Instructions & Constraints:**
    - The `totalCost` must be a realistic estimate based on the user's budget, hotel preference, and activities.
    - The sum of `duration` for all items in the `destinations` list must equal the total `days` of the trip.
    - The `plottableLocation` must be a real place name that a geocoding service can find.
    - Generate activities that align with the user's stated interests.
    - If the destination has multiple cities (e.g., Rajasthan), create separate entries in the `destinations` list for each.
    """
    try:
        response = gemini_model.generate_content(prompt, generation_config=genai.types.GenerationConfig(response_mime_type="application/json", temperature=0.7))
        if not response.parts:
            logger.error(f"AI response was empty or blocked. Feedback: {response.prompt_feedback}")
            raise HTTPException(status_code=503, detail="The AI failed to generate a response. Please try again.")
        raw_json = json.loads(response.text)
        try:
            ai_data = AIGoodResponse.model_validate(raw_json)
            days_dict, day_counter, activity_id_counter = {}, 1, 1
            for destination in ai_data.destinations:
                activities_for_frontend = []
                for act in destination.activities:
                    activities_for_frontend.append({"id": activity_id_counter, "title": act.name, "time": "Full Day Activity", "description": act.description, "image": "images/placeholder.jpg", "plottableLocation": act.plottableLocation})
                    activity_id_counter += 1
                for i in range(destination.duration):
                    if day_counter > ai_data.days: break
                    days_dict[str(day_counter)] = activities_for_frontend if i == 0 else []
                    day_counter += 1
            return {"destination": ai_data.tripName, "duration": ai_data.days, "totalCost": ai_data.totalCost, "days": days_dict}
        except ValidationError as e:
            logger.error(f"Pydantic validation error against AIGoodResponse: {e}\nRaw AI Response:\n{response.text}")
            raise HTTPException(status_code=500, detail="Failed to parse AI response. The AI provided an unexpected format.")
    except Exception as e:
        if isinstance(e, HTTPException): raise e
        logger.error(f"An unexpected error occurred during itinerary generation: {e}")
        raise HTTPException(status_code=500, detail="An unexpected error occurred.")

# --- Itinerary Map Endpoint (Markers Only) ---
@app.post("/itinerary_map", response_class=HTMLResponse)
async def get_itinerary_map(request: ItineraryMapRequest):
    geolocator = Nominatim(user_agent="GoRomeoAI_Travel_App", timeout=10)
    itinerary = request.itinerary
    locations = []
    # Use a unique key for caching based on all location names
    location_names_key = "_".join(sorted([activity.plottableLocation or activity.title for day in itinerary.days.values() for activity in day]))
    if location_names_key in route_cache:
        return route_cache[location_names_key]

    for day in itinerary.days.values():
        for activity in day:
            location_name = activity.plottableLocation or activity.title
            geocode_name = f"{location_name}, {itinerary.destination}"
            if geocode_name in geocode_cache:
                coords = geocode_cache[geocode_name]
                if coords: locations.append({"title": activity.title, "coords": coords})
                continue
            try:
                location = geolocator.geocode(geocode_name)
                if location:
                    coords = (location.latitude, location.longitude)
                    geocode_cache[geocode_name] = coords
                    locations.append({"title": activity.title, "coords": coords})
                else:
                    geocode_cache[geocode_name] = None
            except (GeocoderUnavailable, GeocoderTimedOut, Exception):
                logger.warning(f"Could not geocode: {geocode_name}")
                geocode_cache[geocode_name] = None
                continue

    if not locations:
        raise HTTPException(status_code=404, detail="Could not find any valid locations to create a map.")

    # Create map and add markers
    location_map = folium.Map()
    coords_list = [loc["coords"] for loc in locations]
    for loc in locations:
        folium.Marker(loc["coords"], popup=loc["title"]).add_to(location_map)

    # Fit map to bounds of all markers
    location_map.fit_bounds(coords_list)

    html_map = location_map._repr_html_()
    route_cache[location_names_key] = html_map
    return html_map

# --- Point-to-Point Map Endpoint (Markers Only) ---
@app.get("/route_map_osm", response_class=HTMLResponse)
async def get_osm_route_map(origin: str, destination: str):
    geolocator = Nominatim(user_agent="GoRomeoAI_Travel_App", timeout=10)
    cache_key = f"markers_{origin}_{destination}"
    if cache_key in route_cache:
        return route_cache[cache_key]

    try:
        origin_loc = geolocator.geocode(origin)
        destination_loc = geolocator.geocode(destination)
        if not origin_loc or not destination_loc:
            raise HTTPException(status_code=404, detail=f"Could not geocode origin '{origin}' or destination '{destination}'.")
    except (GeocoderUnavailable, GeocoderTimedOut):
        raise HTTPException(status_code=503, detail="Geocoding service is unavailable.")
    except Exception as e:
        logger.error(f"An unexpected geocoding error occurred: {e}")
        raise HTTPException(status_code=500, detail="An internal error occurred during geocoding.")

    origin_coords = (origin_loc.latitude, origin_loc.longitude)
    dest_coords = (destination_loc.latitude, destination_loc.longitude)

    # Create map and add markers
    location_map = folium.Map()
    folium.Marker(origin_coords, popup=f"Origin: {origin}", icon=folium.Icon(color='green')).add_to(location_map)
    folium.Marker(dest_coords, popup=f"Destination: {destination}", icon=folium.Icon(color='red')).add_to(location_map)

    # Fit map to bounds of the two markers
    location_map.fit_bounds([origin_coords, dest_coords])

    html_map = location_map._repr_html_()
    route_cache[cache_key] = html_map
    return html_map