
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar, Users, Euro, ExternalLink } from "lucide-react";

const AIRBNB_URL = "https://www.airbnb.it/rooms/23968154";

export function BookingCard() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);

  const pricePerNight = 350;
  const nights = checkIn && checkOut ? Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)) : 0;
  const totalPrice = nights > 0 ? nights * pricePerNight : 0;

  const handleBooking = () => {
    window.open(AIRBNB_URL, "_blank");
  };

  return (
    <Card className="sticky top-24 shadow-2xl border-0">
      <CardHeader className="bg-gradient-to-br from-amber-50 to-slate-50 border-b">
        <CardTitle className="flex items-center justify-between">
          <span className="text-2xl font-bold text-slate-900">Prenotazione</span>
          <div className="flex items-center gap-1 text-amber-700">
            <Euro className="w-5 h-5" />
            <span className="text-3xl font-bold">{pricePerNight}</span>
            <span className="text-sm text-slate-600">/notte</span>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div className="space-y-4">
          <div>
            <Label htmlFor="checkin" className="flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4 text-amber-700" />
              Check-in
            </Label>
            <Input 
              id="checkin"
              type="date" 
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="border-slate-300"
            />
          </div>

          <div>
            <Label htmlFor="checkout" className="flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4 text-amber-700" />
              Check-out
            </Label>
            <Input 
              id="checkout"
              type="date" 
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              min={checkIn}
              className="border-slate-300"
            />
          </div>

          <div>
            <Label htmlFor="guests" className="flex items-center gap-2 mb-2">
              <Users className="w-4 h-4 text-amber-700" />
              Ospiti
            </Label>
            <Input 
              id="guests"
              type="number" 
              min="1" 
              max="6" 
              value={guests}
              onChange={(e) => setGuests(parseInt(e.target.value))}
              className="border-slate-300"
            />
          </div>
        </div>

        {totalPrice > 0 && (
          <div className="border-t pt-4 space-y-2">
            <div className="flex justify-between text-slate-700">
              <span>€{pricePerNight} x {nights} notti</span>
              <span>€{totalPrice}</span>
            </div>
            <div className="flex justify-between font-bold text-lg text-slate-900 pt-2 border-t">
              <span>Totale</span>
              <span>€{totalPrice}</span>
            </div>
          </div>
        )}

        <Button 
          className="w-full bg-amber-700 hover:bg-amber-800 text-white text-lg py-6"
          onClick={handleBooking}
        >
          Prenota su Airbnb
          <ExternalLink className="ml-2 w-5 h-5" />
        </Button>

        <Button 
          variant="outline"
          className="w-full border-2 border-amber-700 text-amber-700 hover:bg-amber-50 text-lg py-6"
          onClick={handleBooking}
        >
          Maggiori Informazioni
          <ExternalLink className="ml-2 w-5 h-5" />
        </Button>

        <p className="text-xs text-center text-slate-500 pt-2">
          Sarai reindirizzato su Airbnb per completare la prenotazione
        </p>
      </CardContent>
    </Card>
  );
}
