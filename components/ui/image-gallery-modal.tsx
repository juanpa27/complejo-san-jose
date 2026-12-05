"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const SWIPE_THRESHOLD = 50;

interface ImageGalleryModalProps {
  images: string[];
  isOpen: boolean;
  onClose: () => void;
  serviceTitle: string;
}

export function ImageGalleryModal({
  images,
  isOpen,
  onClose,
  serviceTitle,
}: ImageGalleryModalProps) {
  // El diálogo se abre sin Dialog.Trigger: hay que recordar a dónde devolver el foco
  const openerRef = useRef<HTMLElement | null>(null);

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm" />
        <Dialog.Content
          className="fixed inset-0 z-[100] flex flex-col outline-none"
          aria-describedby={undefined}
          onOpenAutoFocus={() => {
            openerRef.current = document.activeElement as HTMLElement | null;
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            openerRef.current?.focus();
          }}
        >
          <Dialog.Title className="sr-only">Galería de fotos de {serviceTitle}</Dialog.Title>
          {/* Se desmonta al cerrar, así cada apertura empieza en la primera foto */}
          <GalleryViewer images={images} serviceTitle={serviceTitle} />
          <Dialog.Close
            className="absolute top-4 right-4 z-10 p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
            aria-label="Cerrar galería"
          >
            <X className="w-6 h-6 text-white" />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function GalleryViewer({ images, serviceTitle }: { images: string[]; serviceTitle: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const hasMany = images.length > 1;

  const step = (delta: number) =>
    setCurrentIndex((prev) => (prev + delta + images.length) % images.length);

  // En window: al tocar la foto el foco pasa al diálogo, fuera de este componente
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const delta = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
      if (delta) setCurrentIndex((prev) => (prev + delta + images.length) % images.length);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [images.length]);

  const handlePointerUp = (event: React.PointerEvent) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start || !hasMany) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) < Math.abs(dy)) return;
    step(dx < 0 ? 1 : -1);
  };

  return (
    <div className="flex flex-1 min-h-0 flex-col">
      <div
        aria-live="polite"
        className="self-start m-4 px-4 py-2 bg-white/10 rounded-full text-white text-sm"
      >
        {currentIndex + 1} / {images.length}
      </div>

      {/* touch-pan-y: el gesto horizontal queda para el swipe */}
      <div
        className="relative flex-1 min-h-0 mx-4 my-2 select-none touch-pan-y"
        onPointerDown={(event) => {
          swipeStart.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          swipeStart.current = null;
        }}
      >
        <Image
          src={images[currentIndex]}
          alt={`${serviceTitle} - Foto ${currentIndex + 1}`}
          fill
          sizes="100vw"
          className="object-contain pointer-events-none"
          draggable={false}
        />
      </div>

      {hasMany && (
        <>
          <button
            onClick={() => step(-1)}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-black/70 rounded-full transition-colors"
            aria-label="Imagen anterior"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <button
            onClick={() => step(1)}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-black/70 rounded-full transition-colors"
            aria-label="Siguiente imagen"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          <div className="flex gap-2 overflow-x-auto self-center max-w-full px-4 py-3">
            {images.map((image, index) => (
              <button
                key={image}
                onClick={() => setCurrentIndex(index)}
                className={`relative w-16 h-16 shrink-0 rounded-lg overflow-hidden transition-opacity ${
                  index === currentIndex
                    ? "border-2 border-cyan-400"
                    : "opacity-50 hover:opacity-100"
                }`}
                aria-label={`Ver imagen ${index + 1}`}
                aria-current={index === currentIndex}
              >
                <Image src={image} alt="" fill sizes="64px" className="object-cover" />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
