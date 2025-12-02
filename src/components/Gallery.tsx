
import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const images = [
  {
    url: "/villa_corretta.png",
    title: "Vista Principale Villa"
  },
  {
    url: "/villa_rosa_night.jpg",
    title: "Villa di Notte"
  },
  {
    url: "/giardino_con_modelle.jpg",
    title: "Giardino Panoramico"
  },
  {
    url: "/cancello_luminoso_lampioni.jpg",
    title: "Ingresso Illuminato"
  },
  {
    url: "/vista_camera_barca_piccola.jpg",
    title: "Vista Camera sul Lago"
  },
  {
    url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200",
    title: "Piscina Infinity"
  },
  {
    url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
    title: "Cucina Gourmet"
  },
  {
    url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200",
    title: "Soggiorno Elegante"
  },
  {
    url: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=1200",
    title: "Terrazza Vista Lago"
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
            <img 
              src={image.url} 
              alt={image.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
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
            <img 
              src={images[selectedIndex].url}
              alt={images[selectedIndex].title}
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
            />
            <p className="text-white text-center mt-4 text-lg">
              {images[selectedIndex].title} ({selectedIndex + 1} / {images.length})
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
