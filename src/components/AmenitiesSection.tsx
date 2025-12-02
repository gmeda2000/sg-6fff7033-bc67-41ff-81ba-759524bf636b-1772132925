
import { Wifi, Utensils, Wind, ShieldCheck, Tv, Coffee, Bath, Bed, ParkingCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function AmenitiesSection() {
  const { t } = useLanguage();

  const amenities = [
    {
      icon: Wifi,
      title: t("amenities.wifi"),
      description: t("amenities.wifi.desc")
    },
    {
      icon: Utensils,
      title: t("amenities.kitchen"),
      description: t("amenities.kitchen.desc")
    },
    {
      icon: Coffee,
      title: t("amenities.coffee"),
      description: t("amenities.coffee.desc")
    },
    {
      icon: Bed,
      title: t("amenities.bed"),
      description: t("amenities.bed.desc")
    },
    {
      icon: Bath,
      title: t("amenities.bath"),
      description: t("amenities.bath.desc")
    },
    {
      icon: ParkingCircle,
      title: t("amenities.parking"),
      description: t("amenities.parking.desc")
    },
    {
      icon: ShieldCheck,
      title: t("amenities.privacy"),
      description: t("amenities.privacy.desc")
    }
  ];

  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-3 md:mb-4">
            {t("amenities.title")}
          </h3>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto px-2">
            {t("amenities.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {amenities.map((amenity, index) => {
            const Icon = amenity.icon;
            return (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-full bg-amber-100 text-amber-700 mb-3 md:mb-4 group-hover:bg-amber-700 group-hover:text-white transition-all duration-300">
                  <Icon className="w-6 h-6 md:w-8 md:h-8" />
                </div>
                <h4 className="text-base md:text-lg font-bold text-slate-900 mb-1 md:mb-2">
                  {amenity.title}
                </h4>
                <p className="text-slate-600 text-xs md:text-sm px-1">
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
