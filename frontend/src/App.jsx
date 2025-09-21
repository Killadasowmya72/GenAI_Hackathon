import React, { useState, useRef, useEffect } from 'react';
import {
  MapPin, Calendar, Users, Wallet, Star, Clock, Navigation, Plane, Hotel,
  Utensils, Camera, Music, Mountain, Landmark, CloudRain, Search, Filter,
  Heart, Share2, Bookmark, ChevronLeft, ChevronRight, UploadCloud, Globe,
  Mic, Send, Image as ImageIcon, Train, Car, Bus, Leaf, Drumstick, PartyPopper,
  X, User, LogOut, Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- I18N (Internationalization) Data ---
const translations = {
  en: {
    signIn: 'Sign In', signUp: 'Sign Up', signOut: 'Sign Out', yourTripYourWay: 'Your Trip, Your Way', planSubtitle: 'Choose how you want to plan. Use our intuitive form or have a conversation with our AI planner.', formPlanner: 'Form Planner', aiChatPlanner: 'AI Chat Planner', whereToGo: 'Where do you want to go?', destinationPlaceholder: 'e.g., Ooty, Varanasi, Shillong...', next: 'Next', or: 'OR', popularDestinations: 'Select a popular destination', back: 'Back', tellUsYourStyle: 'Tell Us Your Travel Style', destinationLabel: 'Destination', travelDatesLabel: 'Travel Dates', datesPlaceholder: 'Select start and end dates', budgetLabel: 'Budget (per person)', budgetPlaceholder: 'e.g., 25,000', travelersLabel: 'Number of Travelers', transportLabel: 'Mode of Transport', flight: 'Flight', train: 'Train', car: 'Car', bus: 'Bus', hotelLabel: 'Hotel Preference', hotelBudget: 'Basic (1-2 Star)', hotelStandard: 'Standard (3 Star)', hotelLuxury: 'Luxury (5 Star)', dietaryLabel: 'Dietary Preferences', vegetarian: 'Vegetarian', nonVegetarian: 'Non-Vegetarian', interestsLabel: 'What are your interests?', generateItinerary: 'Generate My Itinerary', chatInitialMessage: 'Hello! How can I help? Click the mic to talk or type your plans.', chatPlaceholder: 'Tell me your travel plans...', eventsTitle: 'Festivals & Events Nearby', noEventsFound: 'No major events found for your selected dates.', bookTrip: 'Book This Trip', tripSummary: 'Trip Summary', totalPrice: 'Total Price:', startDate: 'Start Date', endDate: 'End Date', budgetError: 'Minimum budget is ₹2,000.', welcomeUser: 'Welcome',
    authTitle: 'Welcome', identifierLabel: 'Email or Phone Number', passwordLabel: 'Password', confirmPasswordLabel: 'Confirm Password', createAccount: 'Create Account', otpLabel: 'Enter OTP sent to', verifyAndSignUp: 'Verify & Sign Up', otpPlaceholder: '6-digit code', haveAccount: 'Already have an account?', noAccount: "Don't have an account?",
    mapTitle: 'Your Route Map', generatingMap: 'Generating Map...', viewMap: 'View Interactive Route Map'
  },
  hi: {
    signIn: 'साइन इन करें', signUp: 'साइन अप करें', signOut: 'साइन आउट करें', yourTripYourWay: 'आपकी यात्रा, आपका तरीका', planSubtitle: 'योजना बनाने का तरीका चुनें। हमारे सहज ज्ञान युक्त फ़ॉर्म का उपयोग करें या हमारे AI योजनाकार से बातचीत करें।', formPlanner: 'फ़ॉर्म प्लानर', aiChatPlanner: 'AI चैट प्लानर', whereToGo: 'आप कहाँ जाना चाहते हैं?', destinationPlaceholder: 'उदा., ऊटी, वाराणसी, शिलांग...', next: 'अगला', or: 'या', popularDestinations: 'एक लोकप्रिय गंतव्य चुनें', back: 'वापस', tellUsYourStyle: 'हमें अपनी यात्रा शैली बताएं', destinationLabel: 'गंतव्य', travelDatesLabel: 'यात्रा की तिथियां', datesPlaceholder: 'शुरू और खत्म की तारीखें चुनें', budgetLabel: 'बजट (प्रति व्यक्ति)', budgetPlaceholder: 'उदा., 25,000', travelersLabel: 'यात्रियों की संख्या', transportLabel: 'परिवहन का तरीका', flight: 'उड़ान', train: 'रेलगाड़ी', car: 'गाड़ी', bus: 'बस', hotelLabel: 'होटल वरीयता', hotelBudget: 'बुनियादी (1-2 सितारा)', hotelStandard: 'मानक (3 सितारा)', hotelLuxury: 'लक्जरी (5 सितारा)', dietaryLabel: 'आहार संबंधी प्राथमिकताएं', vegetarian: 'शाकाहारी', nonVegetarian: 'मांसाहारी', interestsLabel: 'आपकी रुचियां क्या हैं?', generateItinerary: '✨ मेरी यात्रा कार्यक्रम बनाएं', chatInitialMessage: 'नमस्ते! मैं आपकी कैसे मदद कर सकता हूँ? बात करने के लिए माइक पर क्लिक करें या अपनी योजनाएँ टाइप करें।', chatPlaceholder: 'मुझे अपनी यात्रा की योजना बताएं...', eventsTitle: 'आस-पास के त्यौहार और कार्यक्रम', noEventsFound: 'आपकी चुनी गई तारीखों के लिए कोई बड़ा कार्यक्रम नहीं मिला।', bookTrip: 'यह यात्रा बुक करें', tripSummary: 'यात्रा सारांश', totalPrice: 'कुल कीमत:', startDate: 'आरंभ तिथि', endDate: 'अंतिम तिथि', budgetError: 'न्यूनतम बजट ₹2,000 है।', welcomeUser: 'आपका स्वागत है', authTitle: 'आपका स्वागत है', identifierLabel: 'ईमेल या फ़ोन नंबर', passwordLabel: 'पासवर्ड', confirmPasswordLabel: 'पासवर्ड की पुष्टि कीजिये', createAccount: 'खाता बनाएं', otpLabel: 'भेजा गया OTP दर्ज करें', verifyAndSignUp: 'सत्यापित करें और साइन अप करें', otpPlaceholder: '6-अंकीय कोड', haveAccount: 'पहले से ही एक खाता है?', noAccount: 'खाता नहीं है?', mapTitle: 'आपका मार्ग मानचित्र', generatingMap: 'मानचित्र बनाया जा रहा है...', viewMap: 'इंटरैक्टिव रूट मानचित्र देखें'
  },
  bn: { // Bengali
    signIn: 'সাইন ইন করুন', signUp: 'সাইন আপ করুন', signOut: 'সাইন আউট', yourTripYourWay: 'আপনার ভ্রমণ, আপনার মতো', planSubtitle: 'আপনি কীভাবে পরিকল্পনা করতে চান তা চয়ন করুন। আমাদের স্বজ্ঞাত ফর্ম ব্যবহার করুন বা আমাদের এআই প্ল্যানারের সাথে কথা বলুন।', formPlanner: 'ফর্ম প্ল্যানার', aiChatPlanner: 'এআই চ্যাট প্ল্যানার', whereToGo: 'আপনি কোথায় যেতে চান?', destinationPlaceholder: 'যেমন, উটি, বারাণসী, শিলং...', next: 'পরবর্তী', or: 'অথবা', popularDestinations: 'একটি জনপ্রিয় গন্তব্য নির্বাচন করুন', back: 'ফিরে যান', tellUsYourStyle: 'আপনার ভ্রমণের ধরন আমাদের বলুন', destinationLabel: 'গন্তব্য', travelDatesLabel: 'ভ্রমণের তারিখ', datesPlaceholder: 'শুরু এবং শেষের তারিখ নির্বাচন করুন', budgetLabel: 'বাজেট (প্রতি ব্যক্তি)', budgetPlaceholder: 'যেমন, ২৫,০০০', travelersLabel: 'ভ্রমণকারীর সংখ্যা', transportLabel: 'পরিবহনের মাধ্যম', flight: 'ফ্লাইট', train: 'ট্রেন', car: 'গাড়ি', bus: 'বাস', hotelLabel: 'হোটেল পছন্দ', hotelBudget: 'বেসিক (১-২ স্টার)', hotelStandard: 'স্ট্যান্ডার্ড (৩ স্টার)', hotelLuxury: 'লাক্সারি (৫ স্টার)', dietaryLabel: 'খাদ্য পছন্দ', vegetarian: 'নিরামিষ', nonVegetarian: 'আমিষ', interestsLabel: 'আপনার আগ্রহ কী?', generateItinerary: 'আমার ভ্রমণসূচী তৈরি করুন', chatInitialMessage: 'নমস্কার! আমি কীভাবে সাহায্য করতে পারি? কথা বলতে মাইকে ক্লিক করুন বা আপনার পরিকল্পনা টাইপ করুন।', chatPlaceholder: 'আপনার ভ্রমণের পরিকল্পনা বলুন...', eventsTitle: 'কাছাকাছি উৎসব ও অনুষ্ঠান', noEventsFound: 'আপনার নির্বাচিত তারিখের জন্য কোনো বড় অনুষ্ঠান পাওয়া যায়নি।', bookTrip: 'এই ট্রিপ বুক করুন', tripSummary: 'ট্রিপের সারাংশ', totalPrice: 'মোট খরচ:', startDate: 'শুরুর তারিখ', endDate: 'শেষের তারিখ', budgetError: 'ন্যূনতম বাজেট ₹২,০০০।', welcomeUser: 'স্বাগতম',
    authTitle: 'স্বাগতম', identifierLabel: 'ইমেল বা ফোন নম্বর', passwordLabel: 'পাসওয়ার্ড', confirmPasswordLabel: 'পাসওয়ার্ড নিশ্চিত করুন', createAccount: 'অ্যাকাউন্ট তৈরি করুন', otpLabel: 'পাঠানো ওটিপি লিখুন', verifyAndSignUp: 'যাচাই করুন এবং সাইন আপ করুন', otpPlaceholder: '৬-সংখ্যার কোড', haveAccount: 'ইতিমধ্যে একটি অ্যাকাউন্ট আছে?', noAccount: 'কোনো অ্যাকাউন্ট নেই?', mapTitle: 'আপনার রুটের মানচিত্র', generatingMap: 'মানচিত্র তৈরি হচ্ছে...', viewMap: 'ইন্টারেক্টিভ রুটের মানচিত্র দেখুন'
  },
  te: { // Telugu
    signIn: 'సైన్ ఇన్ చేయండి', signUp: 'సైన్ అప్ చేయండి', signOut: 'సైన్ అవుట్', yourTripYourWay: 'మీ పర్యటన, మీ మార్గం', planSubtitle: 'మీరు ఎలా ప్లాన్ చేయాలనుకుంటున్నారో ఎంచుకోండి. మా సహజమైన ఫారమ్‌ను ఉపయోగించండి లేదా మా AI ప్లానర్‌తో సంభాషించండి.', formPlanner: 'ఫారం ప్లానర్', aiChatPlanner: 'AI చాట్ ప్లానర్', whereToGo: 'మీరు ఎక్కడికి వెళ్లాలనుకుంటున్నారు?', destinationPlaceholder: 'ఉదా., ఊటీ, వారణాసి, షిల్లాంగ్...', next: 'తదుపరి', or: 'లేదా', popularDestinations: 'ఒక ప్రసిద్ధ గమ్యాన్ని ఎంచుకోండి', back: 'వెనుకకు', tellUsYourStyle: 'మీ ప్రయాణ శైలిని మాకు చెప్పండి', destinationLabel: 'గమ్యం', travelDatesLabel: 'ప్రయాణ తేదీలు', datesPlaceholder: 'ప్రారంభ మరియు ముగింపు తేదీలను ఎంచుకోండి', budgetLabel: 'బడ్జెట్ (ఒక్కొక్కరికి)', budgetPlaceholder: 'ఉదా., 25,000', travelersLabel: 'ప్రయాణికుల సంఖ్య', transportLabel: 'రవాణా విధానం', flight: 'విమానం', train: 'రైలు', car: 'కారు', bus: 'బస్సు', hotelLabel: 'హోటల్ ప్రాధాన్యత', hotelBudget: 'ప్రాథమిక (1-2 నక్షత్రం)', hotelStandard: 'ప్రామాణిక (3 నక్షత్రం)', hotelLuxury: 'విలాసవంతమైన (5 నక్షత్రం)', dietaryLabel: 'ఆహార ప్రాధాన్యతలు', vegetarian: 'శాఖాహారం', nonVegetarian: 'మాంసాహారం', interestsLabel: 'మీ ఆసక్తులు ఏమిటి?', generateItinerary: 'నా ప్రయాణ ప్రణాళికను రూపొందించండి', chatInitialMessage: 'నమస్కారం! నేను ఎలా సహాయపడగలను? మాట్లాడటానికి మైక్‌పై క్లిక్ చేయండి లేదా మీ ప్రణాళికలను టైప్ చేయండి.', chatPlaceholder: 'మీ ప్రయాణ ప్రణాళికలను చెప్పండి...', eventsTitle: 'సమీపంలోని పండుగలు & ఈవెంట్‌లు', noEventsFound: 'మీరు ఎంచుకున్న తేదీలకు పెద్ద ఈవెంట్‌లు ఏవీ కనుగొనబడలేదు.', bookTrip: 'ఈ పర్యటనను బుక్ చేయండి', tripSummary: 'పర్యటన సారాంశం', totalPrice: 'మొత్తం ధర:', startDate: 'ప్రారంభ తేదీ', endDate: 'ముగింపు తేదీ', budgetError: 'కనీస బడ్జెట్ ₹2,000.', welcomeUser: 'స్వాగతం',
    authTitle: 'స్వాగతం', identifierLabel: 'ఇమెయిల్ లేదా ఫోన్ నంబర్', passwordLabel: 'పాస్‌వర్డ్', confirmPasswordLabel: 'పాస్‌వర్డ్‌ను నిర్ధారించండి', createAccount: 'ఖాతాను సృష్టించండి', otpLabel: 'పంపిన OTPని నమోదు చేయండి', verifyAndSignUp: 'ధృవీకరించి సైన్ అప్ చేయండి', otpPlaceholder: '6-అంకెల కోడ్', haveAccount: 'ఇప్పటికే ఖాతా ఉందా?', noAccount: 'ఖాతా లేదా?', mapTitle: 'మీ రూట్ మ్యాప్', generatingMap: 'మ్యాప్ రూపొందించబడుతోంది...', viewMap: 'ఇంటరాక్టివ్ రూట్ మ్యాప్‌ను వీక్షించండి'
  },
  ta: { // Tamil
    signIn: 'உள்நுழைக', signUp: 'பதிவு செய்க', signOut: 'வெளியேறு', yourTripYourWay: 'உங்கள் பயணம், உங்கள் வழி', planSubtitle: 'நீங்கள் எப்படி திட்டமிட விரும்புகிறீர்கள் என்பதைத் தேர்வுசெய்க. எங்கள் உள்ளுணர்வு படிவத்தைப் பயன்படுத்தவும் அல்லது எங்கள் AI திட்டமிடுபவருடன் உரையாடவும்.', formPlanner: 'படிவம் திட்டமிடுபவர்', aiChatPlanner: 'AI அரட்டை திட்டமிடுபவர்', whereToGo: 'நீங்கள் எங்கு செல்ல விரும்புகிறீர்கள்?', destinationPlaceholder: 'எ.கா., ஊட்டி, வாரணாசி, ஷில்லாங்...', next: 'அடுத்து', or: 'அல்லது', popularDestinations: 'ஒரு பிரபலமான இடத்தைத் தேர்ந்தெடுக்கவும்', back: 'பின்செல்', tellUsYourStyle: 'உங்கள் பயண பாணியை எங்களிடம் கூறுங்கள்', destinationLabel: 'இலக்கு', travelDatesLabel: 'பயண தேதிகள்', datesPlaceholder: 'தொடக்க மற்றும் இறுதி தேதிகளைத் தேர்ந்தெடுக்கவும்', budgetLabel: 'பட்ஜெட் (ஒரு நபருக்கு)', budgetPlaceholder: 'எ.கா., 25,000', travelersLabel: 'பயணிகளின் எண்ணிக்கை', transportLabel: 'போக்குவரத்து முறை', flight: 'விமானம்', train: 'ரயில்', car: 'கார்', bus: 'பேருந்து', hotelLabel: 'ஹோட்டல் விருப்பம்', hotelBudget: 'அடிப்படை (1-2 நட்சத்திரம்)', hotelStandard: 'நிலையான (3 நட்சத்திரம்)', hotelLuxury: 'சொகுசு (5 நட்சத்திரம்)', dietaryLabel: 'உணவு விருப்பத்தேர்வுகள்', vegetarian: 'சைவம்', nonVegetarian: 'அசைவம்', interestsLabel: 'உங்கள் ஆர்வங்கள் என்ன?', generateItinerary: 'எனது பயணத்திட்டத்தை உருவாக்கவும்', chatInitialMessage: 'வணக்கம்! நான் எப்படி உதவ முடியும்? பேச மைக்கைக் கிளிக் செய்யவும் அல்லது உங்கள் திட்டங்களைத் தட்டச்சு செய்யவும்.', chatPlaceholder: 'உங்கள் பயணத் திட்டங்களைச் சொல்லுங்கள்...', eventsTitle: 'அருகிலுள்ள திருவிழாக்கள் மற்றும் நிகழ்வுகள்', noEventsFound: 'நீங்கள் தேர்ந்தெடுத்த தேதிகளுக்கு பெரிய நிகழ்வுகள் எதுவும் இல்லை.', bookTrip: 'இந்த பயணத்தை முன்பதிவு செய்யுங்கள்', tripSummary: 'பயணச் சுருக்கம்', totalPrice: 'மொத்த விலை:', startDate: 'தொடக்க தேதி', endDate: 'இறுதி தேதி', budgetError: 'குறைந்தபட்ச பட்ஜெட் ₹2,000.', welcomeUser: 'வரவேற்பு',
    authTitle: 'வரவேற்பு', identifierLabel: 'மின்னஞ்சல் அல்லது தொலைபேசி எண்', passwordLabel: 'கடவுச்சொல்', confirmPasswordLabel: 'கடவுச்சொல்லை உறுதிப்படுத்தவும்', createAccount: 'கணக்கை உருவாக்கு', otpLabel: 'அனுப்பப்பட்ட OTP ஐ உள்ளிடவும்', verifyAndSignUp: 'சரிபார்த்து பதிவுபெறுக', otpPlaceholder: '6-இலக்க குறியீடு', haveAccount: 'ஏற்கனவே கணக்கு உள்ளதா?', noAccount: 'கணக்கு இல்லையா?', mapTitle: 'உங்கள் பாதை வரைபடம்', generatingMap: 'வரைபடம் உருவாக்கப்படுகிறது...', viewMap: 'ஊடாடும் பாதை வரைபடத்தைக் காண்க'
  },
  kn: { // Kannada
    signIn: 'ಸೈನ್ ಇನ್ ಮಾಡಿ', signUp: 'ಸೈನ್ ಅಪ್ ಮಾಡಿ', signOut: 'ಸೈನ್ ಔಟ್', yourTripYourWay: 'ನಿಮ್ಮ ಪ್ರವಾಸ, ನಿಮ್ಮ ದಾರಿ', planSubtitle: 'ನೀವು ಹೇಗೆ ಯೋಜಿಸಲು ಬಯಸುತ್ತೀರಿ ಎಂಬುದನ್ನು ಆರಿಸಿ. ನಮ್ಮ ಅರ್ಥಗರ್ಭಿತ ಫಾರ್ಮ್ ಬಳಸಿ ಅಥವಾ ನಮ್ಮ AI ಯೋಜಕರೊಂದಿಗೆ ಸಂವಾದ ನಡೆಸಿ.', formPlanner: 'ಫಾರ್ಮ್ ಪ್ಲಾನರ್', aiChatPlanner: 'AI ಚಾಟ್ ಪ್ಲಾನರ್', whereToGo: 'ನೀವು ಎಲ್ಲಿಗೆ ಹೋಗಲು ಬಯಸುತ್ತೀರಿ?', destinationPlaceholder: 'ಉದಾ., ಊಟಿ, ವಾರಣಾಸಿ, ಶಿಲ್ಲಾಂಗ್...', next: 'ಮುಂದೆ', or: 'ಅಥವಾ', popularDestinations: 'ಒಂದು ಜನಪ್ರಿಯ ಗಮ್ಯಸ್ಥಾನವನ್ನು ಆಯ್ಕೆಮಾಡಿ', back: 'ಹಿಂದೆ', tellUsYourStyle: 'ನಿಮ್ಮ ಪ್ರಯಾಣದ ಶೈಲಿಯನ್ನು ನಮಗೆ ತಿಳಿಸಿ', destinationLabel: 'ಗಮ್ಯಸ್ಥಾನ', travelDatesLabel: 'ಪ್ರಯಾಣದ ದಿನಾಂಕಗಳು', datesPlaceholder: 'ಪ್ರಾರಂಭ ಮತ್ತು ಅಂತಿಮ ದಿನಾಂಕಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ', budgetLabel: 'ಬಜೆಟ್ (ಪ್ರತಿ ವ್ಯಕ್ತಿಗೆ)', budgetPlaceholder: 'ಉದಾ., 25,000', travelersLabel: 'ಪ್ರಯಾಣಿಕರ ಸಂಖ್ಯೆ', transportLabel: 'ಸಾರಿಗೆ ವಿಧಾನ', flight: 'ವಿಮಾನ', train: 'ರೈಲು', car: 'ಕಾರು', bus: 'ಬಸ್', hotelLabel: 'ಹೋಟೆಲ್ ಆದ್ಯತೆ', hotelBudget: 'ಮೂಲ (1-2 ಸ್ಟಾರ್)', hotelStandard: 'ಪ್ರಮಾಣಿತ (3 ಸ್ಟಾರ್)', hotelLuxury: 'ಐಷಾರಾಮಿ (5 ಸ್ಟಾರ್)', dietaryLabel: 'ಆಹಾರದ ಆದ್ಯತೆಗಳು', vegetarian: 'ಸಸ್ಯಾಹಾರಿ', nonVegetarian: 'ಮಾಂಸಾಹಾರಿ', interestsLabel: 'ನಿಮ್ಮ ಆಸಕ್ತಿಗಳು ಯಾವುವು?', generateItinerary: 'ನನ್ನ ಪ್ರವಾಸವನ್ನು ರಚಿಸಿ', chatInitialMessage: 'ನಮಸ್ಕಾರ! ನಾನು ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು? ಮಾತನಾಡಲು ಮೈಕ್ ಕ್ಲಿಕ್ ಮಾಡಿ ಅಥವಾ ನಿಮ್ಮ ಯೋಜನೆಗಳನ್ನು ಟೈಪ್ ಮಾಡಿ.', chatPlaceholder: 'ನಿಮ್ಮ ಪ್ರಯಾಣದ ಯೋಜನೆಗಳನ್ನು ತಿಳಿಸಿ...', eventsTitle: 'ಹತ್ತಿರದ ಹಬ್ಬಗಳು ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳು', noEventsFound: 'ನೀವು ಆಯ್ಕೆ ಮಾಡಿದ ದಿನಾಂಕಗಳಿಗೆ ಯಾವುದೇ ಪ್ರಮುಖ ಕಾರ್ಯಕ್ರಮಗಳು ಕಂಡುಬಂದಿಲ್ಲ.', bookTrip: 'ಈ ಪ್ರವಾಸವನ್ನು ಬುಕ್ ಮಾಡಿ', tripSummary: 'ಪ್ರವಾಸದ ಸಾರಾಂಶ', totalPrice: 'ಒಟ್ಟು ಬೆಲೆ:', startDate: 'ಪ್ರಾರಂಭ ದಿನಾಂಕ', endDate: 'ಅಂತಿಮ ದಿನಾಂಕ', budgetError: 'ಕನಿಷ್ಠ ಬಜೆಟ್ ₹2,000.', welcomeUser: 'ಸ್ವಾಗತ',
    authTitle: 'ಸ್ವಾಗತ', identifierLabel: 'ಇಮೇಲ್ ಅಥವಾ ಫೋನ್ ಸಂಖ್ಯೆ', passwordLabel: 'ಪಾಸ್ವರ್ಡ್', confirmPasswordLabel: 'ಪಾಸ್ವರ್ಡ್ ಖಚಿತಪಡಿಸಿ', createAccount: 'ಖಾತೆ ತೆರೆಯಿರಿ', otpLabel: 'ಕಳುಹಿಸಲಾದ OTP ನಮೂದಿಸಿ', verifyAndSignUp: 'ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಸೈನ್ ಅಪ್ ಮಾಡಿ', otpPlaceholder: '6-ಅಂಕಿಯ ಕೋಡ್', haveAccount: 'ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?', noAccount: 'ಖಾತೆ ಇಲ್ಲವೇ?', mapTitle: 'ನಿಮ್ಮ ಮಾರ್ಗ ನಕ್ಷೆ', generatingMap: 'ನಕ್ಷೆಯನ್ನು ರಚಿಸಲಾಗುತ್ತಿದೆ...', viewMap: 'ಸಂವಾದಾತ್ಮಕ ಮಾರ್ಗ ನಕ್ಷೆಯನ್ನು ವೀಕ್ಷಿಸಿ'
  },
};

const languages = [ { code: 'en', name: 'English' }, { code: 'hi', name: 'हिन्दी' }, { code: 'bn', name: 'বাংলা' }, { code: 'te', name: 'తెలుగు' }, { code: 'ta', name: 'தமிழ்' }, { code: 'kn', name: 'ಕನ್ನಡ' }, ];
const formatDateForInput = (date) => date ? date.toISOString().split('T')[0] : '';

// --- AUTH MODAL COMPONENT ---
const AuthModal = ({ isOpen, onClose, onAuthSuccess, t }) => {
  const API_BASE_URL = 'http://127.0.0.1:8000';
  const [mode, setMode] = useState('signIn');
  const [authStep, setAuthStep] = useState('details');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const resetForm = () => { setIdentifier(''); setPassword(''); setConfirmPassword(''); setOtp(''); setError(''); };
  const closeModal = () => { resetForm(); setMode('signIn'); setAuthStep('details'); onClose(); };

  const handleSignUp = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) { setError('Passwords do not match.'); return; }
    setError(''); setLoading(true);
    try {
      const signupResponse = await fetch(`${API_BASE_URL}/signup`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ identifier, password }) });
      const signupData = await signupResponse.json();
      if (!signupResponse.ok) { throw new Error(signupData.detail || 'An error occurred during sign-up.'); }
      const otpResponse = await fetch(`${API_BASE_URL}/send_otp`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ identifier }) });
      const otpData = await otpResponse.json();
      if (!otpResponse.ok) { throw new Error(otpData.detail || 'Failed to send OTP.'); }
      setAuthStep('otp');
    } catch (err) { setError(err.message); } finally { setLoading(false); }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/verify_otp`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ identifier, otp }) });
      const data = await response.json();
      if (!response.ok) { throw new Error(data.detail || 'OTP verification failed.'); }
      onAuthSuccess(identifier); // Pass the validated identifier directly
      closeModal();
    } catch (err) { setError(err.message); } finally { setLoading(false); }
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ identifier, password }) });
      const data = await response.json();
      if (!response.ok) { throw new Error(data.detail || 'Invalid credentials.'); }
      onAuthSuccess(identifier); // Pass the validated identifier directly
      closeModal();
    } catch (err) { setError(err.message); } finally { setLoading(false); }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={closeModal}>
        <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="bg-white rounded-2xl shadow-2xl w-full max-w-md relative overflow-hidden" onClick={e => e.stopPropagation()}>
          <button onClick={closeModal} className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 z-10"><X /></button>
          <div className="p-8">
            <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">{t('authTitle')}</h2>
            {authStep === 'details' && ( <div className="flex justify-center border-b mb-6"> <button onClick={() => { setMode('signIn'); resetForm(); }} className={`px-6 py-2 font-semibold transition-colors ${mode === 'signIn' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}>{t('signIn')}</button> <button onClick={() => { setMode('signUp'); resetForm(); }} className={`px-6 py-2 font-semibold transition-colors ${mode === 'signUp' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}>{t('signUp')}</button> </div> )}
            <AnimatePresence mode="wait">
              {authStep === 'details' ? (
                <motion.form key="detailsForm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={mode === 'signIn' ? handleSignIn : handleSignUp}>
                  <div className="space-y-4"> <div><label className="block text-sm font-medium text-gray-700 mb-1">{t('identifierLabel')}</label><input type="text" value={identifier} onChange={e => setIdentifier(e.target.value)} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" /></div> <div><label className="block text-sm font-medium text-gray-700 mb-1">{t('passwordLabel')}</label><input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" /></div> {mode === 'signUp' && (<div><label className="block text-sm font-medium text-gray-700 mb-1">{t('confirmPasswordLabel')}</label><input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" /></div>)} </div>
                  {error && <p className="text-red-600 text-xs text-center mt-4">{error}</p>}
                  <motion.button type="submit" disabled={loading} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold disabled:opacity-50"> {loading ? <Loader2 className="w-5 h-5 animate-spin mx-auto"/> : (mode === 'signIn' ? t('signIn') : t('createAccount'))} </motion.button>
                  <p className="text-center text-sm text-gray-600 mt-4"> {mode === 'signIn' ? t('noAccount') : t('haveAccount')}{' '} <button type="button" onClick={() => setMode(m => m === 'signIn' ? 'signUp' : 'signIn')} className="font-semibold text-blue-600 hover:underline"> {mode === 'signIn' ? t('signUp') : t('signIn')} </button> </p>
                </motion.form>
              ) : (
                <motion.form key="otpForm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={handleVerifyOtp}>
                  <div className="text-center mb-4"> <h3 className="text-lg font-semibold text-gray-800">{t('otpLabel')}</h3> <p className="text-sm text-gray-600 font-medium">{identifier}</p> </div>
                  <div className="space-y-4"> <div> <label className="block text-sm font-medium text-gray-700 mb-1 sr-only">{t('otpLabel')}</label> <input type="text" value={otp} onChange={e => setOtp(e.target.value)} required maxLength="6" placeholder={t('otpPlaceholder')} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-center tracking-[0.5em]" /> </div> </div>
                  {error && <p className="text-red-600 text-xs text-center mt-4">{error}</p>}
                  <motion.button type="submit" disabled={loading} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full mt-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 rounded-lg font-semibold disabled:opacity-50"> {loading ? <Loader2 className="w-5 h-5 animate-spin mx-auto"/> : t('verifyAndSignUp')} </motion.button>
                  <p className="text-center text-sm text-gray-600 mt-4"> <button type="button" onClick={() => { setAuthStep('details'); resetForm(); }} className="font-semibold text-blue-600 hover:underline"> &larr; {t('back')} </button> </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// --- MAP MODAL COMPONENT ---
const MapModal = ({ isOpen, onClose, mapContent, t }) => {
  if (!isOpen) return null;
  return ( <AnimatePresence> <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}> <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl h-[80vh] relative overflow-hidden flex flex-col" onClick={e => e.stopPropagation()}> <header className="p-4 border-b flex justify-between items-center shrink-0"> <h2 className="text-xl font-bold text-gray-800">{t('mapTitle')}</h2> <button onClick={onClose} className="text-gray-400 hover:text-gray-700 z-10"><X /></button> </header> <div className="flex-grow p-1"> {mapContent ? ( <iframe srcDoc={mapContent} title="Route Map" className="w-full h-full border-0 rounded-b-xl" /> ) : ( <div className="w-full h-full flex items-center justify-center text-gray-600"> <p>Error loading map.</p> </div> )} </div> </motion.div> </motion.div> </AnimatePresence> );
};

// --- SUB-COMPONENTS ---
const ChatPlanner = ({ t, language }) => { const [messages, setMessages] = useState([{ id: 1, sender: 'ai', text: t('chatInitialMessage') }]); const [inputText, setInputText] = useState(''); const [isListening, setIsListening] = useState(false); const recognitionRef = useRef(null); const chatEndRef = useRef(null); useEffect(() => { setMessages([{ id: 1, sender: 'ai', text: t('chatInitialMessage') }]); }, [language, t]); useEffect(() => { if (!('webkitSpeechRecognition' in window)) { console.error("Speech recognition not supported."); return; } const recognition = new window.webkitSpeechRecognition(); recognition.continuous = false; recognition.interimResults = true; recognition.lang = 'en-IN'; recognition.onresult = (event) => { const transcript = Array.from(event.results).map(result => result[0]).map(result => result.transcript).join(''); setInputText(transcript); }; recognition.onerror = (event) => console.error("Speech recognition error:", event.error); recognition.onend = () => setIsListening(false); recognitionRef.current = recognition; }, []); useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]); const handleAudioInput = () => { const recognition = recognitionRef.current; if (!recognition) return; if (isListening) { recognition.stop(); } else { recognition.start(); setIsListening(true); } }; const handleSendMessage = () => { if (inputText.trim() === '') return; const newUserMessage = { id: Date.now(), sender: 'user', text: inputText }; setMessages(prev => [...prev, newUserMessage]); setInputText(''); setTimeout(() => { const aiResponse = { id: Date.now() + 1, sender: 'ai', text: `Got it! Planning a trip based on: "${inputText}". Let me find options...` }; setMessages(prev => [...prev, aiResponse]); }, 1000); }; const handleImageUploadInChat = (event) => { const file = event.target.files[0]; if (!file) return; const reader = new FileReader(); reader.onload = (e) => { const newUserMessage = { id: Date.now(), sender: 'user', image: e.target.result }; setMessages(prev => [...prev, newUserMessage]); }; reader.readAsDataURL(file); setTimeout(() => { const aiResponse = { id: Date.now() + 1, sender: 'ai', text: "Excellent image! I'm analyzing it..." }; setMessages(prev => [...prev, aiResponse]); }, 1000); }; return ( <motion.div key="chat" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl flex flex-col h-[70vh]"> <div className="flex-grow p-6 overflow-y-auto"><div className="flex flex-col gap-4"> {messages.map(msg => ( <div key={msg.id} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}> {msg.sender === 'ai' && <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full shrink-0 flex items-center justify-center text-white text-xs font-bold">AI</div>} <div className={`max-w-md p-3 rounded-2xl ${msg.sender === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-gray-200 text-gray-800 rounded-bl-none'}`}> {msg.text && <p>{msg.text}</p>} {msg.image && <img src={msg.image} alt="User upload" className="rounded-lg max-w-xs" />} </div> </div> ))} <div ref={chatEndRef} /> </div></div> <div className="p-4 border-t bg-gray-50 rounded-b-2xl"><div className="flex items-center gap-2 bg-white border border-gray-300 rounded-full p-2 shadow-inner"> <label htmlFor="chat-image-upload" className="p-2 text-gray-500 hover:text-blue-600 cursor-pointer"><ImageIcon className="w-6 h-6" /><input id="chat-image-upload" type="file" className="sr-only" accept="image/*" onChange={handleImageUploadInChat} /></label> <button onClick={handleAudioInput} className={`p-2 transition-colors ${isListening ? 'text-red-500 animate-pulse' : 'text-gray-500 hover:text-blue-600'}`}><Mic className="w-6 h-6" /></button> <input type="text" value={inputText} onChange={(e) => setInputText(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()} placeholder={t('chatPlaceholder')} className="grow bg-transparent focus:outline-none px-2 text-gray-800" /> <button onClick={handleSendMessage} className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"><Send className="w-5 h-5" /></button> </div></div> </motion.div> ); };
const ConventionalPlanner = ({ t, currentStep, setCurrentStep, preferences, setPreferences, generateItinerary, itinerary, selectedDay, setSelectedDay, relevantEvents, bookTrip, viewMap, toggleInterest, interests, destinations, isMapLoading, }) => { const [startDate, endDate] = preferences.dateRange; const [budgetError, setBudgetError] = useState(''); return ( <AnimatePresence mode="wait"> {currentStep === 1 && ( <motion.div key="step1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="text-center mb-16"> <div className="max-w-xl mx-auto mb-8"><label className="text-2xl font-bold text-gray-800 mb-4 block">{t('whereToGo')}</label><div className="relative flex items-center"><MapPin className="w-5 h-5 text-gray-400 absolute left-4" /><input type="text" placeholder={t('destinationPlaceholder')} value={preferences.destination} onChange={(e) => setPreferences(prev => ({...prev, destination: e.target.value}))} className="w-full pl-12 pr-28 py-4 border border-gray-300 rounded-full focus:ring-blue-500 focus:border-blue-500 text-lg"/><button onClick={() => setCurrentStep(2)} className="absolute right-2 bg-blue-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-blue-700 transition-colors">{t('next')}</button></div></div> <div className="flex items-center justify-center my-8"><hr className="w-full border-gray-300" /><span className="px-4 font-medium text-gray-500 bg-slate-50">{t('or')}</span><hr className="w-full border-gray-300" /></div> <h2 className="text-2xl font-bold text-gray-800 mb-6">{t('popularDestinations')}</h2> <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">{destinations.map((dest) => (<motion.div key={dest.id} whileHover={{ y: -5 }} className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer group" onClick={() => { setPreferences({...preferences, destination: dest.name}); setCurrentStep(2); }}><div className="h-48 bg-gray-200 relative"><img src={dest.image} alt={dest.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" /></div><div className="p-4"><h3 className="text-lg font-semibold text-gray-900">{dest.name}</h3><p className="text-gray-600">{dest.country}</p></div></motion.div>))}</div> </motion.div> )} {currentStep === 2 && ( <motion.div key="step2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}> <div className="text-center"><button onClick={() => setCurrentStep(1)} className="flex items-center gap-2 text-blue-600 font-medium mb-4 mx-auto"><ChevronLeft className="w-5 h-5" /> {t('back')}</button><h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t('tellUsYourStyle')}</h2> <div className="bg-white p-8 rounded-2xl shadow-xl max-w-4xl mx-auto"> <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8"> <div><label className="block text-sm font-medium text-gray-700 mb-2">{t('destinationLabel')}</label><div className="relative"><MapPin className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" /><input type="text" value={preferences.destination} onChange={(e) => setPreferences({...preferences, destination: e.target.value})} className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg" /></div></div> <div> <label className="block text-sm font-medium text-gray-700 mb-2">{t('travelDatesLabel')}</label> <div className="flex flex-col sm:flex-row gap-4"> <div className="relative flex-1"> <Calendar className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 z-10" /> <input type="date" aria-label={t('startDate')} value={formatDateForInput(startDate)} onChange={(e) => { const newStartDate = e.target.value ? new Date(e.target.value) : null; setPreferences(prev => ({ ...prev, dateRange: [newStartDate, prev.dateRange[1]] })); }} className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg" /> </div> <div className="relative flex-1"> <Calendar className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 z-10" /> <input type="date" aria-label={t('endDate')} value={formatDateForInput(endDate)} onChange={(e) => { const newEndDate = e.target.value ? new Date(e.target.value) : null; setPreferences(prev => ({ ...prev, dateRange: [prev.dateRange[0], newEndDate] })); }} min={formatDateForInput(startDate)} className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg" /> </div> </div> </div> <div className="md:col-span-2"> <label className="block text-sm font-medium text-gray-700 mb-2">{t('budgetLabel')}</label> <div className="relative"> <Wallet className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" /> <input type="number" min="2000" value={preferences.budget} onChange={e => { setPreferences(p => ({ ...p, budget: e.target.value })); if (budgetError) { setBudgetError(''); } }} onBlur={e => { const value = parseInt(e.target.value, 10); if (e.target.value && !isNaN(value)) { if (value < 2000) { setPreferences(p => ({ ...p, budget: '2000' })); setBudgetError(t('budgetError')); } else { setBudgetError(''); } } else if (!e.target.value) { setBudgetError(''); } }} className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg" placeholder={t('budgetPlaceholder')} /> </div> {budgetError && <p className="text-red-600 text-xs text-left mt-1">{budgetError}</p>} </div> <div><label className="block text-sm font-medium text-gray-700 mb-2">{t('travelersLabel')}</label><div className="relative flex items-center"><Users className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" /><input type="number" value={preferences.travelers} readOnly className="w-full text-center pl-10 pr-4 py-3 border border-gray-300 rounded-lg" /></div></div> <div><label className="block text-sm font-medium text-gray-700 mb-2">{t('transportLabel')}</label><div className="relative"><Plane className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" /><select value={preferences.transportMode} onChange={e => setPreferences(p => ({...p, transportMode: e.target.value}))} className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg appearance-none"><option value="flight">{t('flight')}</option><option value="train">{t('train')}</option><option value="car">{t('car')}</option><option value="bus">{t('bus')}</option></select></div></div> <div className="md:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-2">{t('hotelLabel')}</label><div className="relative"><Hotel className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" /><select value={preferences.hotelPreference} onChange={e => setPreferences(p => ({...p, hotelPreference: e.target.value}))} className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg appearance-none"><option value="budget">{t('hotelBudget')}</option><option value="standard">{t('hotelStandard')}</option><option value="luxury">{t('hotelLuxury')}</option></select></div></div> </div> <div className="mb-8"><h3 className="text-lg font-medium text-gray-900 mb-4">{t('dietaryLabel')}</h3><div className="flex gap-4"><button onClick={() => setPreferences(p => ({...p, dietaryPreference: 'veg'}))} className={`flex-1 p-4 rounded-lg border-2 flex items-center justify-center gap-2 transition-colors ${preferences.dietaryPreference === 'veg' ? 'bg-green-600 border-green-600 text-white' : 'bg-white'}`}><Leaf /> {t('vegetarian')}</button><button onClick={() => setPreferences(p => ({...p, dietaryPreference: 'non-veg'}))} className={`flex-1 p-4 rounded-lg border-2 flex items-center justify-center gap-2 transition-colors ${preferences.dietaryPreference === 'non-veg' ? 'bg-red-600 border-red-600 text-white' : 'bg-white'}`}><Drumstick /> {t('nonVegetarian')}</button></div></div> <div className="mb-8"><h3 className="text-lg font-medium text-gray-900 mb-4">{t('interestsLabel')}</h3><div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">{interests.map((interest) => (<motion.div key={interest.id} onClick={() => toggleInterest(interest.id)} whileTap={{ scale: 0.95 }} className={`p-4 rounded-lg border-2 cursor-pointer transition-all text-center ${preferences.interests.includes(interest.id) ? 'bg-blue-600 border-blue-600 text-white shadow-lg' : 'bg-white border-gray-200 hover:border-blue-400'}`}><interest.icon className={`w-8 h-8 mx-auto mb-2`} /><span className="font-medium text-sm">{interest.label}</span></motion.div>))}</div></div> <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={generateItinerary} className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-lg text-lg font-semibold shadow-xl">{t('generateItinerary')}</motion.button> </div> </div> </motion.div> )} {currentStep === 3 && itinerary && ( <motion.div key="step3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}> <div className="grid grid-cols-1 lg:grid-cols-3 gap-8"><div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-xl"><div className="flex justify-between items-center mb-6"><div><button onClick={() => setCurrentStep(2)} className="flex items-center gap-1 text-blue-600 font-medium mb-2"><ChevronLeft className="w-5 h-5" /> {t('back')}</button><h2 className="text-3xl font-bold text-gray-900">{itinerary.destination}</h2><p className="text-gray-600">{itinerary.duration}-Day Trip</p></div></div><div className="flex overflow-x-auto space-x-2 border-b mb-6 pb-2">{Object.keys(itinerary.days).map(day => (<button key={day} onClick={() => setSelectedDay(parseInt(day))} className={`px-4 py-2 font-medium transition-colors whitespace-nowrap ${selectedDay == day ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-800'}`}>Day {day}</button>))}</div><div className="space-y-6">{itinerary.days[selectedDay].map(activity => (<motion.div key={activity.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }} className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50">
              <div className="flex-shrink-0 w-20 h-20 bg-blue-100 rounded-lg flex items-center justify-center">
                <MapPin className="w-8 h-8 text-blue-600" />
              </div>
              <div className="grow">
                <h4 className="font-bold text-lg text-gray-900">{activity.title}</h4>
                <div className="flex items-center gap-4 text-sm text-gray-500 my-1"><span>{activity.time}</span></div>
                <p className="text-gray-600 text-sm">{activity.description}</p>
              </div>
            </motion.div>))}</div></div>
            <div className="space-y-8">
              <div className="bg-white p-6 rounded-2xl shadow-xl">
                <h3 className="text-xl font-bold mb-4">{t('tripSummary')}</h3>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">{t('totalPrice')}</span>
                    <span className="text-2xl font-bold text-gray-900">₹{itinerary.totalCost.toLocaleString('en-IN')}</span>
                  </div>
                </div>
                <motion.button onClick={viewMap} disabled={isMapLoading} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full mb-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white py-3 rounded-lg text-lg font-semibold shadow-xl flex items-center justify-center gap-2 disabled:opacity-70">
                  <MapPin className="w-5 h-5"/> {isMapLoading ? t('generatingMap') : t('viewMap')}
                </motion.button>
                <motion.button onClick={bookTrip} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg text-lg font-semibold shadow-xl flex items-center justify-center gap-2">
                  {t('bookTrip')}
                </motion.button>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-xl">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><PartyPopper className="text-blue-600"/> {t('eventsTitle')}</h3>
                <div className="space-y-3"> {relevantEvents.length > 0 ? ( relevantEvents.map(event => ( <motion.button key={event.id} onClick={() => alert(`${event.name}\n\n${event.description}`)} whileHover={{ backgroundColor: '#f9fafb' }} className="w-full text-left p-3 rounded-lg transition-colors" > <p className="font-semibold text-gray-800">{event.name}</p> <p className="text-sm text-gray-500">{event.date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p> </motion.button> )) ) : ( <p className="text-sm text-gray-500 p-3">{t('noEventsFound')}</p> )} </div>
              </div>
            </div>
          </div> </motion.div> )} </AnimatePresence> ) };

// --- MAIN APP COMPONENT ---
const App = () => {
  // --- STATE MANAGEMENT ---
  const [viewMode, setViewMode] = useState('conventional');
  const [currentStep, setCurrentStep] = useState(1);
  const [language, setLanguage] = useState('en');
  const [preferences, setPreferences] = useState({ destination: '', dateRange: [null, null], budget: '', travelers: 2, interests: [], transportMode: 'flight', hotelPreference: 'standard', dietaryPreference: 'any' });
  const [itinerary, setItinerary] = useState(null);
  const [selectedDay, setSelectedDay] = useState(1);
  const [relevantEvents, setRelevantEvents] = useState([]);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);

  // --- AUTHENTICATION STATE ---
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // --- MAP STATE ---
  const [mapHtml, setMapHtml] = useState(null);
  const [isMapLoading, setIsMapLoading] = useState(false);
  const [isMapViewOpen, setIsMapViewOpen] = useState(false);

  const API_BASE_URL = 'http://127.0.0.1:8000';

  useEffect(() => {
    const userIdentifier = localStorage.getItem('userIdentifier');
    if (userIdentifier) {
      setCurrentUser({ identifier: userIdentifier });
    }
  }, []);

  // --- MOCK DATA & HANDLERS ---
  const mockEvents = [ { id: 1, name: 'Sunburn Festival', destination: 'Goa', date: new Date('2025-12-28'), description: 'Asia\'s largest electronic music festival.' }, { id: 2, name: 'Pushkar Camel Fair', destination: 'Rajasthan', date: new Date('2025-11-01'), description: 'A vibrant annual fair featuring camel races.' }, { id: 3, name: 'Onam Festival', destination: 'Kerala', date: new Date('2025-09-05'), description: 'A grand harvest festival with snake boat races.' }, { id: 4, name: 'Rann Utsav', destination: 'Gujarat', date: new Date('2025-11-15'), description: 'A cultural extravaganza on the white salt desert.' }, { id: 5, name: 'Diwali at Varanasi', destination: 'V Varanasi', date: new Date('2025-10-21'), description: 'Experience the festival of lights on the ghats.' }, ];
  const t = (key) => (translations[language] && translations[language][key]) || translations['en'][key];
  const interests = [ { id: 'beach', label: 'Beach', icon: MapPin }, { id: 'heritage', label: 'Heritage', icon: Landmark }, { id: 'nightlife', label: 'Nightlife', icon: Music }, { id: 'adventure', label: 'Adventure', icon: Mountain }, { id: 'food', label: 'Food', icon: Utensils }, { id: 'culture', label: 'Culture', icon: Camera } ];

  const destinations = [ { id: 1, name: 'Goa', country: 'India', image: '/images/goa.jpeg' }, { id: 2, name: 'Kerala', country: 'India', image: '/images/kerala.jpeg' }, { id: 3, name: 'Rajasthan', country: 'India', image: '/images/rajasthan.jpeg' }, { id: 4, name: 'Himachal Pradesh', country: 'India', image: '/images/himachal.jpeg' } ];

  const toggleInterest = (interestId) => { setPreferences(prev => ({ ...prev, interests: prev.interests.includes(interestId) ? prev.interests.filter(id => id !== interestId) : [...prev.interests, interestId] })); };

  const generateItinerary = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/generate_itinerary`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(preferences)
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to generate itinerary');
      }
      const generatedItinerary = await response.json();
      setItinerary(generatedItinerary);

      const [startDate, endDate] = preferences.dateRange;
      if (startDate && endDate && preferences.destination) {
        const foundEvents = mockEvents.filter(event =>
          event.destination.toLowerCase() === preferences.destination.toLowerCase() &&
          event.date >= new Date(startDate) && event.date <= new Date(endDate)
        );
        setRelevantEvents(foundEvents);
      } else { setRelevantEvents([]); }

      setViewMode('conventional');
      setCurrentStep(3);
    } catch (error) {
      console.error("Itinerary Generation Error:", error);
      alert(`Sorry, we couldn't generate an itinerary: ${error.message}`);
    }
  };

  const handleViewMap = async () => {
    if (!itinerary) {
      alert("Please generate an itinerary first.");
      return;
    }

    setIsMapLoading(true);
    setMapHtml(null);
    try {
      const response = await fetch(`${API_BASE_URL}/itinerary_map`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itinerary: itinerary })
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to fetch map data.');
      }
      const mapDataAsHtml = await response.text();
      setMapHtml(mapDataAsHtml);
      setIsMapViewOpen(true);
    } catch (error) {
      console.error("Map API Error:", error);
      alert(`Sorry, we couldn't generate the route map: ${error.message}`);
    } finally {
      setIsMapLoading(false);
    }
  };

  const handleBookTrip = () => {
    if (currentUser) {
      alert("This is where the final booking process would begin!");
    } else {
      setIsAuthModalOpen(true);
    }
  };

  const handleAuthSuccess = (userIdentifier) => {
    if (userIdentifier) {
      localStorage.setItem('userIdentifier', userIdentifier);
      setCurrentUser({ identifier: userIdentifier });
      setIsAuthModalOpen(false);
    }
  };

  const handleSignOut = () => {
    localStorage.removeItem('userIdentifier');
    setCurrentUser(null);
  };

  // --- MAIN RENDER ---
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 font-sans">
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} onAuthSuccess={handleAuthSuccess} t={t} />
      <MapModal isOpen={isMapViewOpen} onClose={() => setIsMapViewOpen(false)} mapContent={mapHtml} t={t} />
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4"><div className="flex justify-between items-center"><div className="flex items-center gap-3"><div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center"><Plane className="w-6 h-6 text-white" /></div><h1 className="text-2xl font-bold text-gray-900">GoRomeo<span className="text-blue-600">AI</span></h1></div><div className="flex items-center gap-4">
          <div className="relative"> <button onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)} className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors border px-3 py-2 rounded-lg"> <Globe className="w-5 h-5" /> <span>{languages.find(l => l.code === language)?.name}</span> </button> <AnimatePresence> {isLangDropdownOpen && ( <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl z-20" onMouseLeave={() => setIsLangDropdownOpen(false)}> {languages.map(lang => ( <button key={lang.code} onClick={() => { setLanguage(lang.code); setIsLangDropdownOpen(false); }} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">{lang.name}</button> ))} </motion.div> )} </AnimatePresence> </div>
          {currentUser ? (
            <div className="flex items-center gap-4">
              <span className="text-gray-700 font-medium hidden sm:block">{t('welcomeUser')}, {currentUser.identifier}</span>
              <button onClick={handleSignOut} className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-600 transition-colors">
                <LogOut className="w-4 h-4" /> {t('signOut')}
              </button>
            </div>
          ) : (
            <button onClick={() => setIsAuthModalOpen(true)} className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg font-medium">
              <User className="w-4 h-4" /> {t('signIn')}
            </button>
          )}
        </div></div></div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-16"><h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">{t('yourTripYourWay')}</h1><p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">{t('planSubtitle')}</p>
          <div className="inline-flex rounded-full bg-gray-200 p-1"> <button onClick={() => setViewMode('conventional')} className={`px-6 py-2 rounded-full font-semibold transition-colors ${viewMode === 'conventional' ? 'bg-white text-blue-600 shadow' : 'text-gray-600'}`}>{t('formPlanner')}</button> <button onClick={() => setViewMode('chat')} className={`px-6 py-2 rounded-full font-semibold transition-colors ${viewMode === 'chat' ? 'bg-white text-blue-600 shadow' : 'text-gray-600'}`}>{t('aiChatPlanner')}</button> </div>
        </div>
        <div hidden={viewMode !== 'conventional'}>
          <ConventionalPlanner t={t} currentStep={currentStep} setCurrentStep={setCurrentStep} preferences={preferences} setPreferences={setPreferences} generateItinerary={generateItinerary} itinerary={itinerary} selectedDay={selectedDay} setSelectedDay={setSelectedDay} relevantEvents={relevantEvents} bookTrip={handleBookTrip} viewMap={handleViewMap} toggleInterest={toggleInterest} interests={interests} destinations={destinations} isMapLoading={isMapLoading} />
        </div>
        <div hidden={viewMode !== 'chat'}> <ChatPlanner t={t} language={language} /> </div>
      </main>
    </div>
  );
};

export default App;