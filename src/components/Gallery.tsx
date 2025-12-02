
import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function Gallery() {
  const { t } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const images = [
    {
      url: "/villa_corretta.png",
      titleKey: "image.mainView"
    },
    {
      url: "/villa_rosa_night.jpg",
      titleKey: "image.nightView"
    },
    {
      url: "/giardino_con_modelle.jpg",
      titleKey: "image.garden"
    },
    {
      url: "/cancello_luminoso_lampioni.jpg",
      titleKey: "image.entrance"
    },
    {
      url: "/vista_camera_barca_piccola.jpg",
      titleKey: "image.roomView"
    },
    {
      url: "/camera_letto_5stelle.jpg",
      titleKey: "image.bedroom"
    },
    {
      url: "/pranzo_famiglia_italiana.jpg",
      titleKey: "image.familyDining"
    },
    {
      url: "/entrance_with_people.jpg",
      titleKey: "image.entranceWithPeople"
    },
    {
      url: "/ingresso-piano-terreno2.jpg",
      titleKey: "image.groundFloor"
    },
    {
      url: "/stanza_con_bambini_tata1.jpg",
      titleKey: "image.kidsRoom"
    }
  ];

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
  };

  const closeLightbox = () => {
    setSelectedIndex(null);
  };

  const goToPrevious = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + images.length) % images.length);
    }
  };

  const goToNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % images.length);
    }
  };

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {images.map((image, index) => (
          <div
            key={index}
            className="aspect-[4/3] rounded-lg md:rounded-xl overflow-hidden cursor-pointer group relative"
            onClick={() => openLightbox(index)}
          >
            <img 
              src={image.url} 
              alt={t(image.titleKey)}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
              <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-base md:text-lg font-medium">
                {t("gallery.view")}
              </span>
            </div>
          </div>
        ))}
      </div>

      {selectedIndex !== null && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center">
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white hover:text-amber-400 transition-colors"
          >
            <X className="w-6 h-6 md:w-8 md:h-8" />
          </button>

          <button
            onClick={goToPrevious}
            className="absolute left-2 md:left-4 text-white hover:text-amber-400 transition-colors"
          >
            <ChevronLeft className="w-10 h-10 md:w-12 md:h-12" />
          </button>

          <div className="max-w-6xl max-h-[90vh] mx-auto px-4">
            <img 
              src={images[selectedIndex].url}
              alt={t(images[selectedIndex].titleKey)}
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
            />
            <p className="text-white text-center mt-3 md:mt-4 text-base md:text-lg">
              {t(images[selectedIndex].titleKey)} ({selectedIndex + 1} / {images.length})
            </p>
          </div>

          <button
            onClick={goToNext}
            className="absolute right-2 md:right-4 text-white hover:text-amber-400 transition-colors"
          >
            <ChevronRight className="w-10 h-10 md:w-12 md:h-12" />
          </button>
        </div>
      )}
    </>
  );
}
