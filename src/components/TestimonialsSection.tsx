import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface Testimonial {
  name: string;
  location: string;
  rating: number;
  text: string;
  date: string;
}

const testimonials = [
  {
    name: "Laura",
    location: "Milano, Italia",
    rating: 5,
    date: "Novembre 2024",
    text: "Una posizione bellissima sul lago, con una vista mozzafiato. La villa è esattamente come nelle foto, pulita e confortevole. Il giardino è curatissimo e la piscina è perfetta per rilassarsi. Consigliato per chi cerca tranquillità e comfort in un contesto da sogno."
  },
  {
    name: "Benedikt",
    location: "Germania",
    rating: 5,
    date: "Agosto 2024",
    text: "The location is absolutely spectacular with stunning views of Lake Como. The villa exceeded our expectations - spacious, clean, and beautifully decorated. The hosts were incredibly welcoming and provided excellent recommendations for restaurants and activities. We can't wait to return!"
  },
  {
    name: "Matteo",
    location: "Roma, Italia",
    rating: 5,
    date: "Luglio 2024",
    text: "Esperienza perfetta! La villa è un piccolo paradiso con una location privilegiata. Abbiamo apprezzato molto la privacy, gli spazi esterni e l'attenzione ai dettagli. I proprietari sono stati disponibilissimi e ci hanno fatto sentire come a casa. Assolutamente da ripetere!"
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
