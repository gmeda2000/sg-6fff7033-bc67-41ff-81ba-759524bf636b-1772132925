
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "it" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  it: {
    // Navigation
    "nav.villa": "La Villa",
    "nav.experiences": "Esperienze",
    "nav.gallery": "Galleria",
    "nav.contact": "Contatti",
    "nav.book": "Prenota Ora",

    // Hero Section
    "hero.title": "Piccola villa sul lago",
    "hero.subtitle": "Un'Esperienza Privata ed Esclusiva sul Lago di Como",
    "hero.description": "Una dimora intima con vista mozzafiato e accesso diretto al lago. Il rifugio perfetto per chi cerca privacy e autenticità.",
    "hero.checkAvailability": "Verifica Disponibilità",
    "hero.moreInfo": "Maggiori Informazioni",

    // Quick Info
    "info.bedrooms": "Camere da Letto",
    "info.guests": "Ospiti",
    "info.bathrooms": "Bagni",
    "info.space": "Spazio Interno",

    // Villa Features
    "villa.title": "La Tua Casa sul Lago",
    "villa.subtitle": "Un rifugio privato dove ogni dettaglio è pensato per il tuo benessere",
    "villa.privacy.title": "Privacy ed Eleganza",
    "villa.privacy.description": "Una proprietà intima e riservata, perfetta per chi cerca un'esperienza autentica sul Lago di Como. La vista panoramica sul lago e sulle montagne circostanti ti lascerà senza fiato in totale privacy.",
    "villa.privacy.feature1": "Terrazza panoramica con vista lago",
    "villa.privacy.feature2": "Cucina completamente attrezzata",
    "villa.privacy.feature3": "Accesso privato al lago",
    "villa.privacy.feature4": "Esperienza molto privata e riservata",
    "villa.night.title": "Atmosfera Magica di Sera",
    "villa.night.description": "La villa si trasforma al calar del sole, con un'illuminazione studiata che esalta l'architettura e crea un'atmosfera romantica e suggestiva. Il giardino illuminato rende le serate indimenticabili.",
    "villa.night.feature1": "Illuminazione architettonica personalizzata",
    "villa.night.feature2": "Area lounge esterna per momenti di relax",
    "villa.night.feature3": "Vista notturna mozzafiato sul lago",

    // Amenities
    "amenities.title": "Servizi e Comfort",
    "amenities.subtitle": "Tutto ciò di cui hai bisogno per un soggiorno perfetto",
    "amenities.wifi": "Wi-Fi Veloce",
    "amenities.wifi.desc": "Connessione internet ad alta velocità in tutta la villa",
    "amenities.kitchen": "Cucina Attrezzata",
    "amenities.kitchen.desc": "Cucina completa con tutto il necessario per cucinare",
    "amenities.coffee": "Macchina del Caffè",
    "amenities.coffee.desc": "Caffettiera italiana ed espresso per le tue mattine",
    "amenities.bed": "Biancheria Premium",
    "amenities.bed.desc": "Lenzuola e asciugamani di alta qualità",
    "amenities.bath": "Bagni Moderni",
    "amenities.bath.desc": "3.5 bagni completamente ristrutturati",
    "amenities.parking": "Parcheggio a 300m",
    "amenities.parking.desc": "Parcheggio coperto a pagamento a 300 metri",
    "amenities.privacy": "Privacy Totale",
    "amenities.privacy.desc": "Esperienza molto privata e riservata",

    // Experiences
    "experiences.title": "Esperienze Indimenticabili",
    "experiences.subtitle": "Scopri le meraviglie del Lago di Como e dei suoi dintorni",
    "experiences.boat.title": "Giro in Barca Privato",
    "experiences.boat.desc": "Esplora il lago con una barca privata. Visita le ville storiche e i pittoreschi borghi di Bellagio, Varenna e Menaggio.",
    "experiences.events.title": "Eventi Culturali e Feste Locali",
    "experiences.events.desc": "Vivi le tradizioni locali con sagre, concerti e i famosi fuochi d'artificio di San Giovanni. Eventi unici durante tutto l'anno.",
    "experiences.greenway.title": "Greenway del Lago a 20mt",
    "experiences.greenway.desc": "A soli 20 metri dalla villa, la famosa Greenway del Lago ti aspetta per passeggiate panoramiche mozzafiato lungo il litorale del Lago di Como.",
    "experiences.sports.title": "Sport Acquatici",
    "experiences.sports.desc": "Windsurf, kayak, paddleboard e sci d'acqua. Attrezzatura disponibile e istruttori certificati su richiesta.",
    "experiences.food.title": "Degustazioni Enogastronomiche",
    "experiences.food.desc": "Tour nelle cantine locali e ristoranti stellati Michelin. Chef privato disponibile per cene esclusive in villa.",
    "experiences.villas.title": "Ville Storiche da Visitare",
    "experiences.villas.desc": "Scopri Villa Balbianello, Villa Carlotta e Villa Melzi. Tesori architettonici immersi in giardini botanici straordinari.",

    // Testimonials
    "testimonials.title": "Cosa Dicono i Nostri Ospiti",
    "testimonials.subtitle": "Esperienze autentiche da chi ha vissuto la magia della villa",
    "testimonials.reviews": "recensioni",

    // Gallery
    "gallery.title": "Galleria Fotografica",
    "gallery.subtitle": "Scopri ogni angolo di questa meravigliosa proprietà",
    "gallery.view": "Visualizza",

    // Location
    "location.title": "Posizione Strategica",
    "location.subtitle": "Nel cuore del Lago di Como, vicino alle principali attrazioni",

    // Booking Card
    "booking.title": "Prenota il Tuo Soggiorno",
    "booking.description": "Prenota direttamente su Airbnb per garantire disponibilità e assistenza completa",
    "booking.checkAvailability": "Verifica Disponibilità su Airbnb",
    "booking.moreInfo": "Maggiori Informazioni",
    "booking.trust": "Prenota con fiducia attraverso la piattaforma Airbnb con protezione pagamenti e assistenza 24/7",

    // CTA Section
    "cta.title": "Pronto per la Tua Esperienza Privata?",
    "cta.description": "Contattaci per prenotare il tuo soggiorno esclusivo sul Lago di Como",
    "cta.bookAirbnb": "Prenota su Airbnb",

    // Footer
    "footer.description": "Un'esperienza privata ed esclusiva sul Lago di Como",
    "footer.bookingInfo": "Prenota e Informazioni",
    "footer.visitAirbnb": "Visita su Airbnb",
    "footer.usefulInfo": "Informazioni Utili",
    "footer.parking": "Parcheggio a pagamento coperto a 300m dalla villa",
    "footer.location": "Lago di Como, Italia",
    "footer.rights": "Tutti i diritti riservati.",

    // Image Titles
    "image.mainView": "Vista Principale Villa",
    "image.nightView": "Villa di Notte",
    "image.garden": "Giardino Panoramico",
    "image.entrance": "Ingresso Illuminato",
    "image.roomView": "Vista Camera sul Lago",
    "image.bedroom": "Camera da Letto Luxury",
    "image.familyDining": "Pranzo in Famiglia",
    "image.entranceWithPeople": "Ingresso Villa",
    "image.groundFloor": "Piano Terra",
    "image.kidsRoom": "Stanza con Bambini",
    "image.kitchenChef": "Cucina con Chef"
  },
  en: {
    // Navigation
    "nav.villa": "The Villa",
    "nav.experiences": "Experiences",
    "nav.gallery": "Gallery",
    "nav.contact": "Contact",
    "nav.book": "Book Now",

    // Hero Section
    "hero.title": "Small villa on the lake",
    "hero.subtitle": "A Private and Exclusive Experience on Lake Como",
    "hero.description": "An intimate residence with breathtaking views and direct lake access. The perfect retreat for those seeking privacy and authenticity.",
    "hero.checkAvailability": "Check Availability",
    "hero.moreInfo": "More Information",

    // Quick Info
    "info.bedrooms": "Bedrooms",
    "info.guests": "Guests",
    "info.bathrooms": "Bathrooms",
    "info.space": "Indoor Space",

    // Villa Features
    "villa.title": "Your Home on the Lake",
    "villa.subtitle": "A private retreat where every detail is designed for your wellbeing",
    "villa.privacy.title": "Privacy and Elegance",
    "villa.privacy.description": "An intimate and secluded property, perfect for those seeking an authentic Lake Como experience. The panoramic lake and mountain views will take your breath away in complete privacy.",
    "villa.privacy.feature1": "Panoramic terrace with lake view",
    "villa.privacy.feature2": "Fully equipped kitchen",
    "villa.privacy.feature3": "Private lake access",
    "villa.privacy.feature4": "Very private and secluded experience",
    "villa.night.title": "Magical Evening Atmosphere",
    "villa.night.description": "The villa transforms at sunset, with carefully designed lighting that enhances the architecture and creates a romantic and evocative atmosphere. The illuminated garden makes evenings unforgettable.",
    "villa.night.feature1": "Custom architectural lighting",
    "villa.night.feature2": "Outdoor lounge area for relaxation",
    "villa.night.feature3": "Breathtaking nighttime lake view",

    // Amenities
    "amenities.title": "Services and Comfort",
    "amenities.subtitle": "Everything you need for a perfect stay",
    "amenities.wifi": "Fast Wi-Fi",
    "amenities.wifi.desc": "High-speed internet connection throughout the villa",
    "amenities.kitchen": "Equipped Kitchen",
    "amenities.kitchen.desc": "Complete kitchen with everything needed for cooking",
    "amenities.coffee": "Coffee Machine",
    "amenities.coffee.desc": "Italian moka pot and espresso for your mornings",
    "amenities.bed": "Premium Linens",
    "amenities.bed.desc": "High-quality sheets and towels",
    "amenities.bath": "Modern Bathrooms",
    "amenities.bath.desc": "3.5 completely renovated bathrooms",
    "amenities.parking": "Parking at 300m",
    "amenities.parking.desc": "Covered paid parking at 300 meters",
    "amenities.privacy": "Total Privacy",
    "amenities.privacy.desc": "Very private and secluded experience",

    // Experiences
    "experiences.title": "Unforgettable Experiences",
    "experiences.subtitle": "Discover the wonders of Lake Como and its surroundings",
    "experiences.boat.title": "Private Boat Tour",
    "experiences.boat.desc": "Explore the lake with a private boat. Visit historic villas and picturesque villages of Bellagio, Varenna and Menaggio.",
    "experiences.events.title": "Cultural Events and Local Festivals",
    "experiences.events.desc": "Experience local traditions with festivals, concerts and the famous San Giovanni fireworks. Unique events throughout the year.",
    "experiences.greenway.title": "Lake Greenway at 20m",
    "experiences.greenway.desc": "Just 20 meters from the villa, the famous Lake Greenway awaits you for breathtaking panoramic walks along the Lake Como shoreline.",
    "experiences.sports.title": "Water Sports",
    "experiences.sports.desc": "Windsurfing, kayaking, paddleboarding and water skiing. Equipment available and certified instructors upon request.",
    "experiences.food.title": "Wine and Food Tastings",
    "experiences.food.desc": "Tours in local wineries and Michelin-starred restaurants. Private chef available for exclusive dinners at the villa.",
    "experiences.villas.title": "Historic Villas to Visit",
    "experiences.villas.desc": "Discover Villa Balbianello, Villa Carlotta and Villa Melzi. Architectural treasures surrounded by extraordinary botanical gardens.",

    // Testimonials
    "testimonials.title": "What Our Guests Say",
    "testimonials.subtitle": "Authentic experiences from those who lived the magic of the villa",
    "testimonials.reviews": "reviews",

    // Gallery
    "gallery.title": "Photo Gallery",
    "gallery.subtitle": "Discover every corner of this wonderful property",
    "gallery.view": "View",

    // Location
    "location.title": "Strategic Location",
    "location.subtitle": "In the heart of Lake Como, close to main attractions",

    // Booking Card
    "booking.title": "Book Your Stay",
    "booking.description": "Book directly on Airbnb to guarantee availability and complete assistance",
    "booking.checkAvailability": "Check Availability on Airbnb",
    "booking.moreInfo": "More Information",
    "booking.trust": "Book with confidence through Airbnb platform with payment protection and 24/7 assistance",

    // CTA Section
    "cta.title": "Ready for Your Private Experience?",
    "cta.description": "Contact us to book your exclusive stay on Lake Como",
    "cta.bookAirbnb": "Book on Airbnb",

    // Footer
    "footer.description": "A private and exclusive experience on Lake Como",
    "footer.bookingInfo": "Booking and Information",
    "footer.visitAirbnb": "Visit on Airbnb",
    "footer.usefulInfo": "Useful Information",
    "footer.parking": "Covered paid parking 300m from the villa",
    "footer.location": "Lake Como, Italy",
    "footer.rights": "All rights reserved.",

    // Image Titles
    "image.mainView": "Main Villa View",
    "image.nightView": "Villa at Night",
    "image.garden": "Panoramic Garden",
    "image.entrance": "Illuminated Entrance",
    "image.roomView": "Room View on the Lake",
    "image.bedroom": "Luxury Bedroom",
    "image.familyDining": "Family Dining",
    "image.entranceWithPeople": "Villa Entrance",
    "image.groundFloor": "Ground Floor",
    "image.kidsRoom": "Kids Room",
    "image.kitchenChef": "Kitchen with Chef"
  }
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("it");

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") as Language;
    if (savedLanguage && (savedLanguage === "it" || savedLanguage === "en")) {
      setLanguageState(savedLanguage);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("language", lang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.it] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
