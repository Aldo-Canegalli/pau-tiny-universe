// src/components/UI/ImageLightbox.jsx
import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useHistoryBackClose } from "../../hooks/useHistoryBackClose";

export default function ImageLightbox({
  isOpen,
  onClose,
  images = [],
  initialIndex = 0,
  alt = "",
}) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const scrollRef = useRef(null);

  const hasImages = images.length > 0;
  const isActuallyOpen = isOpen && hasImages;

  useHistoryBackClose(isActuallyOpen, onClose, "image-lightbox");

  // Resetear índice y posición al abrir
  useEffect(() => {
    if (!isActuallyOpen) return;
    setCurrentIndex(initialIndex);
    const timer = setTimeout(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollLeft =
          initialIndex * scrollRef.current.clientWidth;
      }
    }, 50);
    return () => clearTimeout(timer);
  }, [isActuallyOpen, initialIndex]);

  // Cerrar con Escape
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape" && isActuallyOpen) onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isActuallyOpen, onClose]);

  // Bloquear scroll del body
  useEffect(() => {
    if (isActuallyOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isActuallyOpen]);

  if (!isActuallyOpen) return null;

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const scrollLeft = scrollRef.current.scrollLeft;
    const width = scrollRef.current.clientWidth;
    const newIndex = Math.round(scrollLeft / width);
    if (
      newIndex !== currentIndex &&
      newIndex >= 0 &&
      newIndex < images.length
    ) {
      setCurrentIndex(newIndex);
    }
  };

  const goToImage = (index) => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        left: index * scrollRef.current.clientWidth,
        behavior: "smooth",
      });
    }
  };

  const prevImage = () => {
    const newIndex = (currentIndex - 1 + images.length) % images.length;
    goToImage(newIndex);
  };

  const nextImage = () => {
    const newIndex = (currentIndex + 1) % images.length;
    goToImage(newIndex);
  };

  return createPortal(
    // 🖱️ Clic en CUALQUIER parte del fondo (incluida la imagen) cierra
    <div
      className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-sm flex flex-col cursor-zoom-out"
      onClick={onClose}
    >
      {/* Header — el clic aquí también cierra (excepto el botón X que ya llama a onClose) */}
      <div className="flex justify-between items-center p-4 flex-shrink-0">
        <span className="text-sm font-bold bg-white/10 text-white px-3 py-1.5 rounded-full pointer-events-none">
          {currentIndex + 1} / {images.length}
        </span>
        <button
          onClick={onClose}
          className="bg-white/10 hover:bg-white/20 text-white rounded-full p-2 transition-colors"
          aria-label="Cerrar"
        >
          <X size={24} />
        </button>
      </div>

      {/* Imagen con swipe — SIN stopPropagation para que el clic cierre */}
      <div className="flex-1 relative min-h-0">
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="w-full h-full flex overflow-x-auto overflow-y-hidden snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {images.map((url, index) => (
            <div
              key={url + index}
              className="w-full h-full flex-shrink-0 snap-center flex items-center justify-center p-4"
            >
              <img
                src={url}
                alt={`${alt} - ${index + 1}`}
                className="max-w-full max-h-full object-contain select-none pointer-events-none rounded-lg"
                draggable={false}
              />
            </div>
          ))}
        </div>

        {images.length > 1 && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white rounded-full p-3 transition-all hover:scale-110"
              aria-label="Anterior"
            >
              <ChevronLeft size={28} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white rounded-full p-3 transition-all hover:scale-110"
              aria-label="Siguiente"
            >
              <ChevronRight size={28} />
            </button>
          </>
        )}
      </div>

      {/* Indicador de bolitas — mantiene stopPropagation para que no se cierre al cambiar de imagen */}
      {images.length > 1 && (
        <div
          className="flex justify-center items-center gap-2 p-6 flex-shrink-0"
          onClick={(e) => e.stopPropagation()}
        >
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => goToImage(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                currentIndex === index
                  ? "w-8 bg-pink-400"
                  : "w-2.5 bg-white/40 hover:bg-white/70"
              }`}
              aria-label={`Ir a la imagen ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>,
    document.body,
  );
}
