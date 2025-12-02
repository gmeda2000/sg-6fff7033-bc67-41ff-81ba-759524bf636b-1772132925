
import { MapPin, Navigation } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface Attraction {
  name: string;
  distance: string;
  type: string;
  icon: string;
}

const attractions: Attraction[] = [
  { name: "Villa del Balbianello", distance: "5 km", type: "Villa Storica", icon: "🏛️" },
  { name: "Villa Carlotta", distance: "8 km", type: "Villa & Giardini", icon: "🌺" },
  { name: "Bellagio", distance: "12 km", type: "Centro Storico", icon: "🏘️" },
  { name: "Como Centro", distance: "15 km", type: "Città", icon: "🏙️" },
  { name: "Menaggio", distance: "6 km", type: "Borgo", icon: "⛵" },
  { name: "Sentiero del Viandante", distance: "2 km", type: "Trekking", icon: "🥾" },
  { name: "Campo da Golf", distance: "10 km", type: "Sport", icon: "⛳" },
  { name: "Centro Vela", distance: "3 km", type: "Sport Acquatici", icon: "🏄" }
];

export function LocationMap() {
  return (
    <div className="space-y-8">
      <div className="aspect-[16/9] bg-gradient-to-br from-blue-100 via-green-50 to-blue-100 rounded-2xl flex items-center justify-center relative overflow-hidden shadow-xl">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200')] bg-cover bg-center opacity-20" />
        <div className="relative z-10 text-center">
          <MapPin className="w-16 h-16 text-amber-600 mx-auto mb-4" />
          <h4 className="text-2xl font-bold text-slate-900">Lago di Como, Italia</h4>
          <p className="text-slate-600 mt-2">Posizione centrale tra le principali attrazioni</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {attractions.map((attraction, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow border-0">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="text-4xl">{attraction.icon}</div>
              <div className="flex-1">
                <h5 className="font-bold text-slate-900">{attraction.name}</h5>
                <p className="text-sm text-slate-600">{attraction.type}</p>
              </div>
              <div className="flex items-center gap-2 text-amber-700">
                <Navigation className="w-4 h-4" />
                <span className="font-medium">{attraction.distance}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
