
import { Wifi, Tv, Car, Coffee, Wind, Flame, Snowflake, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface Amenity {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const amenities: Amenity[] = [
  {
    icon: <Wifi className="w-8 h-8" />,
    title: "Wi-Fi Ultra Veloce",
    description: "Fibra ottica 1 Gbps in tutta la proprietà"
  },
  {
    icon: <Tv className="w-8 h-8" />,
    title: "Entertainment",
    description: "Smart TV 4K, Netflix, Prime Video"
  },
  {
    icon: <Car className="w-8 h-8" />,
    title: "Parcheggio Privato",
    description: "Garage coperto per 2 auto"
  },
  {
    icon: <Coffee className="w-8 h-8" />,
    title: "Cucina Professionale",
    description: "Elettrodomestici Miele e Gaggenau"
  },
  {
    icon: <Wind className="w-8 h-8" />,
    title: "Climatizzazione",
    description: "Sistema centralizzato in ogni stanza"
  },
  {
    icon: <Flame className="w-8 h-8" />,
    title: "Riscaldamento",
    description: "Pavimenti radianti e camino"
  },
  {
    icon: <Snowflake className="w-8 h-8" />,
    title: "Frigobar Premium",
    description: "Bevande e snack di benvenuto"
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Sicurezza 24/7",
    description: "Sistema di allarme e videosorveglianza"
  }
];

export function AmenitiesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Comfort & Servizi
          </h3>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Ogni dettaglio pensato per il tuo benessere
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {amenities.map((amenity, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-xl transition-all duration-300 border-0 hover:-translate-y-1"
            >
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 group-hover:bg-amber-600 group-hover:text-white transition-colors duration-300">
                  {amenity.icon}
                </div>
                <h4 className="font-bold text-slate-900 mb-2">{amenity.title}</h4>
                <p className="text-sm text-slate-600">{amenity.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
