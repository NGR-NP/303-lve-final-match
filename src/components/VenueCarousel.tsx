"use client";

import { VENUE_IMAGES } from "@/data/venue-images";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { CardsVenueCarousel, MainVenueCarousel } from "./venueCarouselComp";

export default function VenueCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % VENUE_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % VENUE_IMAGES.length);
  };

  const goToPrev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + VENUE_IMAGES.length) % VENUE_IMAGES.length,
    );
  };

  return (
    <MainVenueCarousel>
      <CardsVenueCarousel currentIndex={currentIndex} />

      {/* Navigation Controls */}
      <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 flex justify-between z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <button
          onClick={(e) => {
            e.stopPropagation();
            goToPrev();
          }}
          className="w-14 h-14 rounded-full bg-black/50 text-white flex items-center justify-center border border-white/20 backdrop-blur-md hover:bg-primary hover:border-primary transition-all pointer-events-auto"
          aria-label="Previous Vibe"
        >
          <ChevronLeft size={28} />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            goToNext();
          }}
          className="w-14 h-14 rounded-full bg-black/50 text-white flex items-center justify-center border border-white/20 backdrop-blur-md hover:bg-primary hover:border-primary transition-all pointer-events-auto"
          aria-label="Next Vibe"
        >
          <ChevronRight size={28} />
        </button>
      </div>

      {/* Pagination Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-30 pointer-events-auto">
        {VENUE_IMAGES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={cn(
              "w-3 h-3 rounded-full transition-all duration-300",
              index === currentIndex
                ? "bg-primary scale-125 shadow-[0_0_10px_#db0007]"
                : "bg-white/50 hover:bg-white/80",
            )}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </MainVenueCarousel>
  );
}
