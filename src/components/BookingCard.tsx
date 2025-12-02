
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Users, Euro } from "lucide-react";
import { useState } from "react";

export function BookingCard() {
  const [guests, setGuests] = useState(2);

  return (
    <Card className="sticky top-24 shadow-2xl border-0">
      <CardHeader className="bg-gradient-to-br from-amber-50 to-amber-100 border-b">
        <CardTitle className="flex items-center justify-between">
          <span className="text-2xl font-bold text-slate-900">Prenota Ora</span>
          <div className="text-right">
            <div className="text-3xl font-bold text-amber-700">€850</div>
            <div className="text-sm text-slate-600">per notte</div>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        <div>
          <label className="text-sm font-medium text-slate-700 mb-2 block">
            Check-in / Check-out
          </label>
          <div className="border-2 border-slate-200 rounded-lg p-3 hover:border-amber-600 transition-colors cursor-pointer">
            <Calendar className="w-5 h-5 text-slate-600 inline mr-2" />
            <span className="text-slate-700">Seleziona date</span>
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700 mb-2 block">
            Ospiti
          </label>
          <div className="border-2 border-slate-200 rounded-lg p-3 flex items-center justify-between">
            <Users className="w-5 h-5 text-slate-600" />
            <div className="flex items-center gap-3">
              <button
                onClick={() => setGuests(Math.max(1, guests - 1))}
                className="w-8 h-8 rounded-full border-2 border-slate-300 hover:border-amber-600 transition-colors"
              >
                -
              </button>
              <span className="font-medium text-slate-900 w-8 text-center">{guests}</span>
              <button
                onClick={() => setGuests(Math.min(6, guests + 1))}
                className="w-8 h-8 rounded-full border-2 border-slate-300 hover:border-amber-600 transition-colors"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white text-lg py-6">
          Richiedi Prenotazione
        </Button>

        <div className="border-t pt-4 space-y-2">
          <div className="flex justify-between text-slate-600">
            <span>€850 x 5 notti</span>
            <span>€4,250</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Pulizie</span>
            <span>€150</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Tassa di soggiorno</span>
            <span>€75</span>
          </div>
          <div className="border-t pt-2 flex justify-between font-bold text-slate-900 text-lg">
            <span>Totale</span>
            <span>€4,475</span>
          </div>
        </div>

        <p className="text-xs text-slate-500 text-center">
          Non ti verrà addebitato nulla in questa fase
        </p>
      </CardContent>
    </Card>
  );
}
