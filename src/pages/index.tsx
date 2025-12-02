
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, MapPin, Users, Waves, Mountain, Sparkles, Ship, Camera, Home, Wine, ExternalLink } from "lucide-react";
import Link from "next/link";
import { BookingCard } from "@/components/BookingCard";
import { Gallery } from "@/components/Gallery";
import { LocationMap } from "@/components/LocationMap";
import { AmenitiesSection } from "@/components/AmenitiesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/contexts/LanguageContext";

const AIRBNB_URLS = {
  it: "https://www.airbnb.it/rooms/23968154",
  en: "https://www.airbnb.com/rooms/23968154"
};

export default function HomePage() {
  const { language, t } = useLanguage();
  const AIRBNB_URL = AIRBNB_URLS[language];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Home className="w-5 h-5 md:w-6 md:h-6 text-amber-700" />
            <h1 className="text-lg md:text-2xl font-bold text-slate-900">{t("hero.title")}</h1>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href="#villa" className="text-slate-700 hover:text-amber-700 transition-colors">{t("nav.villa")}</a>
            <a href="#experiences" className="text-slate-700 hover:text-amber-700 transition-colors">{t("nav.experiences")}</a>
            <a href="#gallery" className="text-slate-700 hover:text-amber-700 transition-colors">{t("nav.gallery")}</a>
            <a href={AIRBNB_URL} target="_blank" rel="noopener noreferrer" className="text-slate-700 hover:text-amber-700 transition-colors flex items-center gap-1">
              {t("nav.contact")} <ExternalLink className="w-4 h-4" />
            </a>
            <LanguageSwitcher />
          </div>
          <Button 
            className="bg-amber-700 hover:bg-amber-800 text-white text-sm md:text-base px-3 md:px-4"
            onClick={() => window.open(AIRBNB_URL, "_blank")}
          >
            {t("nav.book")}
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/60 via-slate-800/50 to-amber-900/60">
          <img 
            src="/villa_corretta.png" 
            alt={t("hero.title")}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 md:px-6">
          <MapPin className="w-10 h-10 md:w-12 md:h-12 mx-auto mb-4 text-amber-400" />
          <h2 className="text-4xl md:text-7xl font-bold mb-4 md:mb-6 tracking-tight">
            {t("hero.title")}
          </h2>
          <p className="text-xl md:text-3xl mb-3 md:mb-4 text-slate-200 font-light">
            {t("hero.subtitle")}
          </p>
          <p className="text-base md:text-xl mb-8 md:mb-12 text-slate-300 max-w-2xl mx-auto">
            {t("hero.description")}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-amber-600 hover:bg-amber-700 text-white text-base md:text-lg px-6 md:px-8 py-5 md:py-6"
              onClick={() => window.open(AIRBNB_URL, "_blank")}
            >
              <Calendar className="mr-2 w-4 h-4 md:w-5 md:h-5" />
              {t("hero.checkAvailability")}
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-white text-white hover:bg-white/10 text-base md:text-lg px-6 md:px-8 py-5 md:py-6"
              onClick={() => window.open(AIRBNB_URL, "_blank")}
            >
              <ExternalLink className="mr-2 w-4 h-4 md:w-5 md:h-5" />
              {t("hero.moreInfo")}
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
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-amber-700 mb-2">3</div>
              <div className="text-sm md:text-base text-slate-600">{t("info.bedrooms")}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-amber-700 mb-2">6</div>
              <div className="text-sm md:text-base text-slate-600">{t("info.guests")}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-amber-700 mb-2">3.5</div>
              <div className="text-sm md:text-base text-slate-600">{t("info.bathrooms")}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-amber-700 mb-2">200m²</div>
              <div className="text-sm md:text-base text-slate-600">{t("info.space")}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Villa Features */}
      <section id="villa" className="py-12 md:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-3 md:mb-4">
              {t("villa.title")}
            </h3>
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto px-2">
              {t("villa.subtitle")}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center mb-12 md:mb-16">
            <div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="/giardino_con_modelle.jpg" 
                  alt={t("image.garden")}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div>
              <h4 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4 md:mb-6">
                {t("villa.privacy.title")}
              </h4>
              <p className="text-base md:text-lg text-slate-700 mb-4 md:mb-6 leading-relaxed">
                {t("villa.privacy.description")}
              </p>
              <ul className="space-y-3 md:space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-amber-700" />
                  </div>
                  <span className="text-sm md:text-base text-slate-700">{t("villa.privacy.feature1")}</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-amber-700" />
                  </div>
                  <span className="text-sm md:text-base text-slate-700">{t("villa.privacy.feature2")}</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-amber-700" />
                  </div>
                  <span className="text-sm md:text-base text-slate-700">{t("villa.privacy.feature3")}</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-amber-700" />
                  </div>
                  <span className="text-sm md:text-base text-slate-700">{t("villa.privacy.feature4")}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Second Feature Block */}
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="order-2 md:order-1">
              <h4 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4 md:mb-6">
                {t("villa.night.title")}
              </h4>
              <p className="text-base md:text-lg text-slate-700 mb-4 md:mb-6 leading-relaxed">
                {t("villa.night.description")}
              </p>
              <ul className="space-y-3 md:space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-amber-700" />
                  </div>
                  <span className="text-sm md:text-base text-slate-700">{t("villa.night.feature1")}</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-amber-700" />
                  </div>
                  <span className="text-sm md:text-base text-slate-700">{t("villa.night.feature2")}</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-amber-700" />
                  </div>
                  <span className="text-sm md:text-base text-slate-700">{t("villa.night.feature3")}</span>
                </li>
              </ul>
            </div>
            <div className="order-1 md:order-2">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="/villa_rosa_night.jpg" 
                  alt={t("image.nightView")}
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
      <section id="experiences" className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-3 md:mb-4">
              {t("experiences.title")}
            </h3>
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto px-2">
              {t("experiences.subtitle")}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <Card className="group hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden">
              <div className="relative h-48 md:h-64 overflow-hidden">
                <img 
                  src="/Lead-Riva-boat.jpg" 
                  alt={t("experiences.boat.title")}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent" />
                <Ship className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 text-white/90" />
              </div>
              <CardContent className="p-4 md:p-6">
                <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-2 md:mb-3">
                  {t("experiences.boat.title")}
                </h4>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                  {t("experiences.boat.desc")}
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden">
              <div className="relative h-48 md:h-64 overflow-hidden">
                <img 
                  src="/Fuochi-San-Giovanni-150627-121_1_.webp" 
                  alt={t("experiences.events.title")}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/60 to-transparent" />
                <Sparkles className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 text-white/90" />
              </div>
              <CardContent className="p-4 md:p-6">
                <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-2 md:mb-3">
                  {t("experiences.events.title")}
                </h4>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                  {t("experiences.events.desc")}
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden">
              <div className="relative h-48 md:h-64 overflow-hidden">
                <img 
                  src="/greenway-lago-como-kaAH--trecking.jpg" 
                  alt={t("experiences.greenway.title")}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-900/60 to-transparent" />
                <Mountain className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 text-white/90" />
              </div>
              <CardContent className="p-4 md:p-6">
                <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-2 md:mb-3">
                  {t("experiences.greenway.title")}
                </h4>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                  {t("experiences.greenway.desc")}
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden">
              <div className="relative h-48 md:h-64 overflow-hidden">
                <img 
                  src="/wakesurf_modella_gif.png" 
                  alt={t("experiences.sports.title")}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/60 to-transparent" />
                <Waves className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 text-white/90" />
              </div>
              <CardContent className="p-4 md:p-6">
                <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-2 md:mb-3">
                  {t("experiences.sports.title")}
                </h4>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                  {t("experiences.sports.desc")}
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden">
              <div className="relative h-48 md:h-64 overflow-hidden">
                <img 
                  src="/la-breva-cibo.jpg" 
                  alt={t("experiences.food.title")}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rose-900/60 to-transparent" />
                <Wine className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 text-white/90" />
              </div>
              <CardContent className="p-4 md:p-6">
                <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-2 md:mb-3">
                  {t("experiences.food.title")}
                </h4>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                  {t("experiences.food.desc")}
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden">
              <div className="relative h-48 md:h-64 overflow-hidden">
                <img 
                  src="/villa-storica.jpg" 
                  alt={t("experiences.villas.title")}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-amber-900/60 to-transparent" />
                <Home className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 text-white/90" />
              </div>
              <CardContent className="p-4 md:p-6">
                <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-2 md:mb-3">
                  {t("experiences.villas.title")}
                </h4>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                  {t("experiences.villas.desc")}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* Gallery Section */}
      <section id="gallery" className="py-12 md:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-3 md:mb-4">
              {t("gallery.title")}
            </h3>
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto px-2">
              {t("gallery.subtitle")}
            </p>
          </div>
          <Gallery />
        </div>
      </section>

      {/* Booking & Location Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-3 gap-8 md:gap-12">
            <div className="lg:col-span-2">
              <div className="mb-8 md:mb-12">
                <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-3 md:mb-4">
                  {t("location.title")}
                </h3>
                <p className="text-lg md:text-xl text-slate-600">
                  {t("location.subtitle")}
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
      <section className="py-16 md:py-20 bg-gradient-to-br from-slate-900/80 via-amber-900/80 to-slate-900/80 text-white relative overflow-hidden">
        <img 
          src="/cancello_luminoso_lampioni.jpg" 
          alt={t("image.entrance")}
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center relative z-10">
          <h3 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6">
            {t("cta.title")}
          </h3>
          <p className="text-lg md:text-xl mb-8 md:mb-10 text-slate-200">
            {t("cta.description")}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-amber-600 hover:bg-amber-700 text-white text-base md:text-lg px-6 md:px-8 py-5 md:py-6"
              onClick={() => window.open(AIRBNB_URL, "_blank")}
            >
              <Calendar className="mr-2 w-4 h-4 md:w-5 md:h-5" />
              {t("cta.bookAirbnb")}
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-white text-white hover:bg-white/10 text-base md:text-lg px-6 md:px-8 py-5 md:py-6"
              onClick={() => window.open(AIRBNB_URL, "_blank")}
            >
              <ExternalLink className="mr-2 w-4 h-4 md:w-5 md:h-5" />
              {t("hero.moreInfo")}
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-3 gap-6 md:gap-8 mb-6 md:mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3 md:mb-4">
                <Home className="w-5 h-5 md:w-6 md:h-6 text-amber-400" />
                <h5 className="text-lg md:text-xl font-bold">{t("hero.title")}</h5>
              </div>
              <p className="text-sm md:text-base text-slate-400">
                {t("footer.description")}
              </p>
            </div>
            <div>
              <h6 className="font-bold mb-3 md:mb-4 text-base md:text-lg">{t("footer.bookingInfo")}</h6>
              <a 
                href={AIRBNB_URL} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm md:text-base text-slate-400 hover:text-amber-400 transition-colors flex items-center gap-2"
              >
                {t("footer.visitAirbnb")} <ExternalLink className="w-4 h-4" />
              </a>
            </div>
            <div>
              <h6 className="font-bold mb-3 md:mb-4 text-base md:text-lg">{t("footer.usefulInfo")}</h6>
              <p className="text-slate-400 text-xs md:text-sm mb-2">{t("footer.parking")}</p>
              <p className="text-slate-400 text-xs md:text-sm">{t("footer.location")}</p>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-6 md:pt-8 text-center text-slate-400 text-sm">
            <p>© 2025 {t("hero.title")}. {t("footer.rights")}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
