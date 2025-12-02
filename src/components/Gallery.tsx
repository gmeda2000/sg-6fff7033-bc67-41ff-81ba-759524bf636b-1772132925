
import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const images = [
  {
    url: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1200",
    title: "Vista Panoramica"
  },
  {
    url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200",
    title: "Piscina Infinity"
  },
  {
    url: "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=1200",
    title: "Camera Padronale"
  },
  {
    url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
    title: "Cucina Gourmet"
  },
  {
    url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200",
    title: "Soggiorno"
  },
  {
    url: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=1200",
    title: "Terrazza"
  }
];

export function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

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
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((image, index) => (
          <div
            key={index}
            className="aspect-[4/3] rounded-xl overflow-hidden cursor-pointer group relative"
            onClick={() => openLightbox(index)}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-slate-300 to-slate-400 flex items-center justify-center">
              <div className="text-slate-600 text-lg font-medium">{image.title}</div>
            </div>
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
              <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-lg font-medium">
                Visualizza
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
            <X className="w-8 h-8" />
          </button>

          <button
            onClick={goToPrevious}
            className="absolute left-4 text-white hover:text-amber-400 transition-colors"
          >
            <ChevronLeft className="w-12 h-12" />
          </button>

          <div className="max-w-6xl max-h-[90vh] mx-auto px-4">
            <div className="aspect-[16/10] bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg flex items-center justify-center">
              <div className="text-white text-2xl font-medium">{images[selectedIndex].title}</div>
            </div>
            <p className="text-white text-center mt-4 text-lg">
              {selectedIndex + 1} / {images.length}
            </p>
          </div>

          <button
            onClick={goToNext}
            className="absolute right-4 text-white hover:text-amber-400 transition-colors"
          >
            <ChevronRight className="w-12 h-12" />
          </button>
        </div>
      )}
    </>
  );
}
