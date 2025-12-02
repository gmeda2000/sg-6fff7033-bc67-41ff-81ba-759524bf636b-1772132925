
import { Wifi, Utensils, Wind, ShieldCheck, Tv, Coffee, Bath, Bed, ParkingCircle } from "lucide-react";

const amenities = [
  {
    icon: Wifi,
    title: "Wi-Fi Veloce",
    description: "Connessione internet ad alta velocità in tutta la villa"
  },
  {
    icon: Utensils,
    title: "Cucina Attrezzata",
    description: "Cucina completa con tutto il necessario per cucinare"
  },
  {
    icon: Coffee,
    title: "Macchina del Caffè",
    description: "Caffettiera italiana ed espresso per le tue mattine"
  },
  {
    icon: Bed,
    title: "Biancheria Premium",
    description: "Lenzuola e asciugamani di alta qualità"
  },
  {
    icon: Bath,
    title: "Bagni Moderni",
    description: "3.5 bagni completamente ristrutturati"
  },
  {
    icon: Tv,
    title: "Smart TV",
    description: "Intrattenimento con Netflix e streaming"
  },
  {
    icon: ParkingCircle,
    title: "Parcheggio a 300m",
    description: "Parcheggio coperto a pagamento a 300 metri"
  },
  {
    icon: ShieldCheck,
    title: "Privacy Totale",
    description: "Esperienza molto privata e riservata"
  }
];

export function AmenitiesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Servizi e Comfort
          </h3>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Tutto ciò di cui hai bisogno per un soggiorno perfetto
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {amenities.map((amenity, index) => {
            const Icon = amenity.icon;
            return (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-100 text-amber-700 mb-4 group-hover:bg-amber-700 group-hover:text-white transition-all duration-300">
                  <Icon className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-2">
                  {amenity.title}
                </h4>
                <p className="text-slate-600 text-sm">
                  {amenity.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
