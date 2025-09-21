<div align="center">
  <h1 align="center">GoRomeoAI ✈️</h1>
  <p align="center">
    <b>AI-Powered Personalized Trip Planner</b><br />
    <i>Your Trip, Your Way — Choose how you want to plan. Use our intuitive form or have a conversation with our AI planner.</i>
  </p>
</div>

<p align="center">
  <a href="#">
    <img src="https://img.shields.io/badge/status-in%20development-blueviolet" alt="Project Status">
  </a>
  <a href="#">
    <img src="https://img.shields.io/badge/tech-Google%20AI%20%26%20Cloud-orange" alt="Technology">
  </a>
  <a href="#">
    <img src="https://img.shields.io/badge/platform-Web-blue" alt="Platform">
  </a>
</p>

## About The Project  

**GoRomeoAI** is a next-generation travel assistant designed to eliminate the complexity and friction of trip planning.  

Traditional planning involves hours of sifting through blogs, maps, and booking sites, often resulting in generic itineraries.  

We believe in **"Your Trip, Your Way."**  

GoRomeoAI empowers you to plan in the way that feels most natural:  
- Use our **intuitive, step-by-step form** to input your preferences, or  
- Have a **natural, free-flowing conversation** with our AI planner.  

Our platform then leverages **advanced AI** to craft a **hyper-personalized, end-to-end itinerary** tailored to your unique budget, interests, and real-time conditions. 

## Architecture Diagram
<img src="arch.png" alt="Architecture Diagram" width="800" height="400"/> 

## Core Features  

- **Dual Planning Interface**: Plan your trip using the simple, intuitive form or have a natural conversation with our advanced AI travel assistant.  

- **Dynamic Itinerary Generation**: Creates unique, day-by-day schedules that adapt to your inputs on budget, trip duration, pace (e.g., "relaxed" vs. "packed"), and themes (heritage, nightlife, adventure, etc.).  

- **Intelligent Data Aggregation**: Recommends the best accommodation, transport, and experiences by reasoning over data from Google Maps, live events, weather forecasts, and local guides.  

- **Route Map Display**: Visualizes your journey with an interactive route map, showing destinations, travel paths, and time estimates.  

- **Real-Time Smart Adjustments**: Proactively suggests modifications to the itinerary in response to real-time events like flight delays, sudden weather changes, or traffic congestion in Indian cities.  

- **Unified One-Click Booking**: Once you've finalized your itinerary, book all components—flights, hotels, and activities—in a single transaction through a deep integration with EaseMyTrip (EMT) inventory.  

- **India-First Focus**: A multilingual, context-aware experience that uncovers both popular landmarks and hidden local gems across India.  

- **Multilingual UI Support**: Our interface supports multiple languages for a seamless user experience.  

- **Secure Sign-In/Sign-Up**: OTP-based authentication via email ensures a simple and secure way to access your account.  

- **Realtime Data Storage (Firebase)**: All user profiles, trip preferences, and itineraries are securely stored and synced in **Firebase Firestore** for a fast, scalable, and reliable experience.  
  

## Technology Stack  

### AI & Machine Learning  
- **Google Gemini** – Conversational AI, itinerary generation.  
- **Google Vertex AI** – Hosting custom models, managing embeddings, orchestrating pipelines.  
- **Google Maps Platform APIs** – Geospatial data, routing, place details.  

### Backend  
- **Python (FastAPI)** – Core API services.  
- **Google Cloud Run** – Serverless microservices.  

### Database  
- **Google Firebase (Firestore)** – User profiles, real-time trip data.  
- **Google BigQuery** – Analytics, logging, training data.  

### Frontend  
- **Next.js (React)** – Web application.  

### Authentication  
- **Firebase Authentication** – Secure user sign-on.  


## System Architecture  

- **UI (Web)**: Captures user preferences (form/chat) and displays the itinerary.  
- **API Gateway**: Manages incoming requests.  
- **AI Core (Vertex AI)**:  
  - Preference Engine – Gemini extracts entities/intent.  
  - Recommendation Engine – Queries vector DB for best matches.  
  - Optimization Engine – Builds efficient itineraries.  
- **Backend Services (Cloud Run)**:  
  - Itinerary Service – Trip lifecycle.  
  - Booking Service – EMT integration.  
  - Payment Service – Secure transactions.  
- **Data Layer**: Firestore (active trips), BigQuery (analytics), real-time external API ingestion.  


## Installation  

```bash
# Clone the repository
git clone https://github.com/your-username/goromeoai.git
cd goromeoai
```
### Frontend Setup
```bash
Copy code
cd frontend
npm install
```
### Backend Setup
```bash
Copy code
cd ../backend
pip install -r requirements.txt
```
### Running the Application
Start Backend (FastAPI + Uvicorn)
```bash
cd backend
uvicorn app:app --reload
Start Frontend (React/Next.js)
cd ../frontend
npm run dev
```
The app will be running at:
👉 http://localhost:3000

### Usage Instructions

**Trip Planning**  
- Use the form to enter preferences (budget, dates, destination, themes).  
- Or chat directly with the AI assistant to build a plan.  

**Map View**  
- See your routes displayed with real-time location data.  

**Chat with Assistant**  
- Ask questions like:  
  - "Describe my 5-day Goa trip."  
  - "Suggest hidden gems in Jaipur for 2 days."  
  - "Adjust itinerary if it rains in Manali."  

**Booking**  
- Finalize and book flights, hotels, and experiences with one click.  

**Demo Video (Optional)**  
- 🔗 [Watch Demo](./Demo.mp4)


