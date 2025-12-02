
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, MapPin, Users, Waves, Mountain, Sparkles, Ship, Camera, Home, Wine, ExternalLink } from "lucide-react";
import Link from "next/link";
import { BookingCard } from "@/components/BookingCard";
import { Gallery } from "@/components/Gallery";
import { LocationMap } from "@/components/LocationMap";
import { AmenitiesSection } from "@/components/AmenitiesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";

const AIRBNB_URL = "https://www.airbnb.it/rooms/23968154";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Home className="w-6 h-6 text-amber-700" />
            <h1 className="text-2xl font-bold text-slate-900">Piccola villa sul lago</h1>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#villa" className="text-slate-700 hover:text-amber-700 transition-colors">La Villa</a>
            <a href="#experiences" className="text-slate-700 hover:text-amber-700 transition-colors">Esperienze</a>
            <a href="#gallery" className="text-slate-700 hover:text-amber-700 transition-colors">Galleria</a>
            <a href={AIRBNB_URL} target="_blank" rel="noopener noreferrer" className="text-slate-700 hover:text-amber-700 transition-colors flex items-center gap-1">
              Contatti <ExternalLink className="w-4 h-4" />
            </a>
          </div>
          <Button 
            className="bg-amber-700 hover:bg-amber-800 text-white"
            onClick={() => window.open(AIRBNB_URL, "_blank")}
          >
            Prenota Ora
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/60 via-slate-800/50 to-amber-900/60">
          <img 
            src="/villa_corretta.png" 
            alt="Piccola villa sul lago" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
          <MapPin className="w-12 h-12 mx-auto mb-4 text-amber-400" />
          <h2 className="text-6xl md:text-7xl font-bold mb-6 tracking-tight">
            Piccola villa sul lago
          </h2>
          <p className="text-2xl md:text-3xl mb-4 text-slate-200 font-light">
            Un'Esperienza Privata ed Esclusiva sul Lago di Como
          </p>
          <p className="text-lg md:text-xl mb-12 text-slate-300 max-w-2xl mx-auto">
            Una dimora intima con vista mozzafiato e accesso diretto al lago. 
            Il rifugio perfetto per chi cerca privacy e autenticità.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-amber-600 hover:bg-amber-700 text-white text-lg px-8 py-6"
              onClick={() => window.open(AIRBNB_URL, "_blank")}
            >
              <Calendar className="mr-2 w-5 h-5" />
              Verifica Disponibilità
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-6"
              onClick={() => window.open(AIRBNB_URL, "_blank")}
            >
              <ExternalLink className="mr-2 w-5 h-5" />
              Maggiori Informazioni
            </Button>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Quick Info */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-amber-700 mb-2">3</div>
              <div className="text-slate-600">Camere da Letto</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-amber-700 mb-2">6</div>
              <div className="text-slate-600">Ospiti</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-amber-700 mb-2">3.5</div>
              <div className="text-slate-600">Bagni</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-amber-700 mb-2">200m²</div>
              <div className="text-slate-600">Spazio Interno</div>
            </div>
          </div>
        </div>
      </section>

      {/* Villa Features */}
      <section id="villa" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              La Tua Casa sul Lago
            </h3>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Un rifugio privato dove ogni dettaglio è pensato per il tuo benessere
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="/giardino_con_modelle.jpg" 
                  alt="Giardino Piccola villa sul lago" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div>
              <h4 className="text-3xl font-bold text-slate-900 mb-6">
                Privacy ed Eleganza
              </h4>
              <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                Una proprietà intima e riservata, perfetta per chi cerca un'esperienza autentica 
                sul Lago di Como. La vista panoramica sul lago e sulle montagne circostanti 
                ti lascerà senza fiato in totale privacy.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-amber-700" />
                  </div>
                  <span className="text-slate-700">Terrazza panoramica con vista lago</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-amber-700" />
                  </div>
                  <span className="text-slate-700">Cucina completamente attrezzata</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-amber-700" />
                  </div>
                  <span className="text-slate-700">Accesso privato al lago</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-amber-700" />
                  </div>
                  <span className="text-slate-700">Esperienza molto privata e riservata</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Second Feature Block */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h4 className="text-3xl font-bold text-slate-900 mb-6">
                Atmosfera Magica di Sera
              </h4>
              <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                La villa si trasforma al calar del sole, con un'illuminazione studiata che 
                esalta l'architettura e crea un'atmosfera romantica e suggestiva. Il giardino 
                illuminato rende le serate indimenticabili.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-amber-700" />
                  </div>
                  <span className="text-slate-700">Illuminazione architettonica personalizzata</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-amber-700" />
                  </div>
                  <span className="text-slate-700">Area lounge esterna per momenti di relax</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-amber-700" />
                  </div>
                  <span className="text-slate-700">Vista notturna mozzafiato sul lago</span>
                </li>
              </ul>
            </div>
            <div className="order-1 md:order-2">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="/villa_rosa_night.jpg" 
                  alt="Villa di notte" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <AmenitiesSection />

      {/* Experiences Section */}
      <section id="experiences" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Esperienze Indimenticabili
            </h3>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Scopri le meraviglie del Lago di Como e dei suoi dintorni
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="group hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src="/Lead-Riva-boat.jpg" 
                  alt="Giro in barca privato Riva" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent" />
                <Ship className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 text-white/90" />
              </div>
              <CardContent className="p-6">
                <h4 className="text-2xl font-bold text-slate-900 mb-3">
                  Giro in Barca Privato
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  Esplora il lago con una barca privata. Visita le ville storiche e i pittoreschi 
                  borghi di Bellagio, Varenna e Menaggio.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src="/Fuochi-San-Giovanni-150627-121_1_.webp" 
                  alt="Fuochi d'artificio San Giovanni" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/60 to-transparent" />
                <Sparkles className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 text-white/90" />
              </div>
              <CardContent className="p-6">
                <h4 className="text-2xl font-bold text-slate-900 mb-3">
                  Eventi Culturali e Feste Locali
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  Vivi le tradizioni locali con sagre, concerti e i famosi fuochi d'artificio 
                  di San Giovanni. Eventi unici durante tutto l'anno.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src="/greenway-lago-como-kaAH--trecking.jpg" 
                  alt="Greenway del Lago di Como" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-900/60 to-transparent" />
                <Mountain className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 text-white/90" />
              </div>
              <CardContent className="p-6">
                <h4 className="text-2xl font-bold text-slate-900 mb-3">
                  Greenway del Lago a 20mt
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  A soli 20 metri dalla villa, la famosa Greenway del Lago ti aspetta per passeggiate 
                  panoramiche mozzafiato lungo il litorale del Lago di Como.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src="/wakesurf_modella_gif.png" 
                  alt="Sport acquatici wakesurf" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/60 to-transparent" />
                <Waves className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 text-white/90" />
              </div>
              <CardContent className="p-6">
                <h4 className="text-2xl font-bold text-slate-900 mb-3">
                  Sport Acquatici
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  Windsurf, kayak, paddleboard e sci d'acqua. Attrezzatura disponibile 
                  e istruttori certificati su richiesta.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src="/la-breva-cibo.jpg" 
                  alt="Degustazioni enogastronomiche La Breva" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rose-900/60 to-transparent" />
                <Wine className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 text-white/90" />
              </div>
              <CardContent className="p-6">
                <h4 className="text-2xl font-bold text-slate-900 mb-3">
                  Degustazioni Enogastronomiche
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  Tour nelle cantine locali e ristoranti stellati Michelin. Chef privato 
                  disponibile per cene esclusive in villa.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src="/villa-storica.jpg" 
                  alt="Ville storiche Lago di Como" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-amber-900/60 to-transparent" />
                <Home className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 text-white/90" />
              </div>
              <CardContent className="p-6">
                <h4 className="text-2xl font-bold text-slate-900 mb-3">
                  Ville Storiche da Visitare
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  Scopri Villa Balbianello, Villa Carlotta e Villa Melzi. Tesori architettonici 
                  immersi in giardini botanici straordinari.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Galleria Fotografica
            </h3>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Scopri ogni angolo di questa meravigliosa proprietà
            </p>
          </div>
          <Gallery />
        </div>
      </section>

      {/* Booking & Location Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="mb-12">
                <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                  Posizione Strategica
                </h3>
                <p className="text-xl text-slate-600">
                  Nel cuore del Lago di Como, vicino alle principali attrazioni
                </p>
              </div>
              <LocationMap />
            </div>
            <div>
              <BookingCard />
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-slate-900/80 via-amber-900/80 to-slate-900/80 text-white relative overflow-hidden">
        <img 
          src="/cancello_luminoso_lampioni.jpg" 
          alt="Ingresso villa" 
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h3 className="text-4xl md:text-5xl font-bold mb-6">
            Pronto per la Tua Esperienza Privata?
          </h3>
          <p className="text-xl mb-10 text-slate-200">
            Contattaci per prenotare il tuo soggiorno esclusivo sul Lago di Como
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-amber-600 hover:bg-amber-700 text-white text-lg px-8 py-6"
              onClick={() => window.open(AIRBNB_URL, "_blank")}
            >
              <Calendar className="mr-2 w-5 h-5" />
              Prenota su Airbnb
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-6"
              onClick={() => window.open(AIRBNB_URL, "_blank")}
            >
              <ExternalLink className="mr-2 w-5 h-5" />
              Maggiori Informazioni
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Home className="w-6 h-6 text-amber-400" />
                <h5 className="text-xl font-bold">Piccola villa sul lago</h5>
              </div>
              <p className="text-slate-400">
                Un'esperienza privata ed esclusiva sul Lago di Como
              </p>
            </div>
            <div>
              <h6 className="font-bold mb-4">Prenota e Informazioni</h6>
              <a 
                href={AIRBNB_URL} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-amber-400 transition-colors flex items-center gap-2"
              >
                Visita su Airbnb <ExternalLink className="w-4 h-4" />
              </a>
            </div>
            <div>
              <h6 className="font-bold mb-4">Informazioni Utili</h6>
              <p className="text-slate-400 text-sm mb-2">Parcheggio a pagamento coperto a 300m dalla villa</p>
              <p className="text-slate-400 text-sm">Lago di Como, Italia</p>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
            <p>© 2025 Piccola villa sul lago. Tutti i diritti riservati.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
