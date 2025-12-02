
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface Testimonial {
  name: string;
  location: string;
  rating: number;
  text: string;
  date: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Marco & Sofia R.",
    location: "Milano, Italia",
    rating: 5,
    text: "Un'esperienza indimenticabile! La villa supera ogni aspettativa. La vista sul lago è mozzafiato e ogni dettaglio è curato alla perfezione. Torneremo sicuramente!",
    date: "Novembre 2025"
  },
  {
    name: "James & Emily W.",
    location: "London, UK",
    rating: 5,
    text: "Absolutely stunning property! The perfect blend of luxury and comfort. The infinity pool with lake views is simply breathtaking. Best vacation ever!",
    date: "Ottobre 2025"
  },
  {
    name: "Pierre & Marie D.",
    location: "Paris, France",
    rating: 5,
    text: "Une villa exceptionnelle dans un cadre idyllique. L'accueil était parfait et la propriété encore plus belle qu'en photos. Une adresse que nous recommandons vivement!",
    date: "Settembre 2025"
  }
];

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Cosa Dicono i Nostri Ospiti
          </h3>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Esperienze autentiche da chi ha vissuto la magia di Villa Serenità
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <p className="text-slate-700 mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <div className="border-t pt-4">
                  <p className="font-bold text-slate-900">{testimonial.name}</p>
                  <p className="text-sm text-slate-600">{testimonial.location}</p>
                  <p className="text-xs text-slate-500 mt-1">{testimonial.date}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 bg-white rounded-full px-6 py-3 shadow-md">
            <Star className="w-6 h-6 fill-amber-500 text-amber-500" />
            <span className="font-bold text-2xl text-slate-900">5.0</span>
            <span className="text-slate-600">· 127 recensioni</span>
          </div>
        </div>
      </div>
    </section>
  );
}
