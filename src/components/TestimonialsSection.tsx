
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";

interface Testimonial {
  name: string;
  location: string;
  rating: number;
  text: string;
  date: string;
}

const testimonialsData = {
  it: [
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
      text: "La posizione è assolutamente spettacolare con viste mozzafiato sul Lago di Como. La villa ha superato le nostre aspettative - spaziosa, pulita e splendidamente decorata. I proprietari sono stati incredibilmente accoglienti e hanno fornito ottimi consigli per ristoranti e attività. Non vediamo l'ora di tornare!"
    },
    {
      name: "Matteo",
      location: "Roma, Italia",
      rating: 5,
      date: "Luglio 2024",
      text: "Esperienza perfetta! La villa è un piccolo paradiso con una location privilegiata. Abbiamo apprezzato molto la privacy, gli spazi esterni e l'attenzione ai dettagli. I proprietari sono stati disponibilissimi e ci hanno fatto sentire come a casa. Assolutamente da ripetere!"
    }
  ],
  en: [
    {
      name: "Laura",
      location: "Milan, Italy",
      rating: 5,
      date: "November 2024",
      text: "A beautiful location on the lake, with breathtaking views. The villa is exactly as in the photos, clean and comfortable. The garden is beautifully maintained and the pool is perfect for relaxation. Recommended for those seeking tranquility and comfort in a dream setting."
    },
    {
      name: "Benedikt",
      location: "Germany",
      rating: 5,
      date: "August 2024",
      text: "The location is absolutely spectacular with stunning views of Lake Como. The villa exceeded our expectations - spacious, clean, and beautifully decorated. The hosts were incredibly welcoming and provided excellent recommendations for restaurants and activities. We can't wait to return!"
    },
    {
      name: "Matteo",
      location: "Rome, Italy",
      rating: 5,
      date: "July 2024",
      text: "Perfect experience! The villa is a small paradise with a privileged location. We really appreciated the privacy, outdoor spaces and attention to detail. The owners were extremely helpful and made us feel at home. Absolutely worth repeating!"
    }
  ]
};

export function TestimonialsSection() {
  const { language, t } = useLanguage();
  const testimonials = testimonialsData[language];

  return (
    <section className="py-12 md:py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-3 md:mb-4">
            {t("testimonials.title")}
          </h3>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto px-2">
            {t("testimonials.subtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <CardContent className="p-5 md:p-6">
                <div className="flex gap-1 mb-3 md:mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 md:w-5 md:h-5 fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <p className="text-sm md:text-base text-slate-700 mb-4 md:mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <div className="border-t pt-3 md:pt-4">
                  <p className="font-bold text-sm md:text-base text-slate-900">{testimonial.name}</p>
                  <p className="text-xs md:text-sm text-slate-600">{testimonial.location}</p>
                  <p className="text-xs text-slate-500 mt-1">{testimonial.date}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-10 md:mt-12 text-center">
          <div className="inline-flex items-center gap-2 bg-white rounded-full px-5 md:px-6 py-2 md:py-3 shadow-md">
            <Star className="w-5 h-5 md:w-6 md:h-6 fill-amber-500 text-amber-500" />
            <span className="font-bold text-xl md:text-2xl text-slate-900">5.0</span>
            <span className="text-sm md:text-base text-slate-600">· 127 {t("testimonials.reviews")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
