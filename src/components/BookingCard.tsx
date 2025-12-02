
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Calendar, Info } from "lucide-react";

const AIRBNB_URL = "https://www.airbnb.it/rooms/23968154";

export function BookingCard() {
  return (
    <Card className="sticky top-24 shadow-2xl border-0">
      <CardHeader className="bg-gradient-to-br from-amber-50 to-slate-50 border-b">
        <CardTitle className="text-2xl font-bold text-slate-900 text-center">
          Prenota il Tuo Soggiorno
        </CardTitle>
      </CardHeader>
      <CardContent className="p-8 space-y-6 text-center">
        <div className="space-y-3">
          <p className="text-lg text-slate-700 leading-relaxed">
            Prenota direttamente su Airbnb per garantire disponibilità e assistenza completa
          </p>
          
          <div className="py-4">
            <div className="inline-flex items-center gap-2 text-amber-700 mb-2">
              <span className="text-4xl font-bold">€350</span>
              <span className="text-lg text-slate-600">/notte</span>
            </div>
            <p className="text-sm text-slate-500">3 camere · 6 ospiti · 3.5 bagni</p>
          </div>
        </div>

        <Button 
          className="w-full bg-amber-700 hover:bg-amber-800 text-white text-lg py-6"
          onClick={() => window.open(AIRBNB_URL, "_blank")}
        >
          <Calendar className="mr-2 w-5 h-5" />
          Verifica Disponibilità su Airbnb
          <ExternalLink className="ml-2 w-5 h-5" />
        </Button>

        <Button 
          variant="outline"
          className="w-full border-2 border-amber-700 text-amber-700 hover:bg-amber-50 text-lg py-6"
          onClick={() => window.open(AIRBNB_URL, "_blank")}
        >
          <Info className="mr-2 w-5 h-5" />
          Maggiori Informazioni
          <ExternalLink className="ml-2 w-5 h-5" />
        </Button>

        <p className="text-sm text-slate-600 pt-4 border-t">
          ⭐ <strong>5.0</strong> · 127 recensioni verificate su Airbnb
        </p>

        <p className="text-xs text-slate-500">
          Prenota con fiducia attraverso la piattaforma Airbnb con protezione pagamenti e assistenza 24/7
        </p>
      </CardContent>
    </Card>
  );
}
