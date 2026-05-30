"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const VENUE_IMAGES = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDRsy0Tax9g-FkTBUz12DbHMnvdhs3hUu7gMZb5gDWWxxuddjNOzzJtPtlFUKisJnmbJsWpE0Cp2fa96-oEpQ2HnBWSz3Yh4441KFtxxPK3a8lYXchYsqjw1mOZP4z6AdakmruxCWm0Kguh-RFpAp9gfU2P6PUB0UMLYzIrnJU1_FqibkCM-vQn4BGdv8YBxR46Jj4NP95rRBbkwIQbUmTCjpv9xpMrKs0kVmTtc7EKT8NQ61HKkI11qK4VA5Ws2sev9mNEzgmMdtc",
  "https://picsum.photos/seed/venue1/1920/1080",
  "https://picsum.photos/seed/venue2/1920/1080",
];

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
    setCurrentIndex((prev) => (prev - 1 + VENUE_IMAGES.length) % VENUE_IMAGES.length);
  };

  return (
    <section className="px-margin-mobile md:px-margin-desktop py-12 relative z-20">
      <div className="max-w-container-max mx-auto group">
        <div className="flex flex-col items-center mb-10">
          <span className="bg-primary-container text-white px-6 py-2 rounded-full font-label-sm text-sm uppercase tracking-widest font-black mb-4 inline-block transform -rotate-1 shadow-lg">
            The Venue
          </span>
          <h2 className="font-display-lg text-5xl md:text-6xl text-on-surface uppercase text-center font-black">
            Feel the <span className="text-primary">Vibe</span>
          </h2>
        </div>
        
        <div className="relative aspect-[4/5] md:aspect-[21/9] rounded-[4rem] md:rounded-[6rem] overflow-hidden border-4 border-primary/20 shadow-[0_0_60px_rgba(219,0,7,0.3)]">
          {VENUE_IMAGES.map((src, index) => (
            <div
              key={src}
              className={cn(
                "absolute inset-0 transition-opacity duration-1000",
                index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
              )}
            >
              <Image
                alt={`303 Lifestyle Venue view ${index + 1}`}
                className="w-full h-full object-cover transform scale-105"
                src={src}
                fill
                priority={index === 0}
                referrerPolicy="no-referrer"
              />
            </div>
          ))}

          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60 z-20 pointer-events-none"></div>
          
          <div className="absolute bottom-12 left-12 right-12 text-center md:text-left z-30 pointer-events-none">
            <p className="font-display-lg text-3xl text-white uppercase font-black drop-shadow-2xl">
              Your Seat is Waiting
            </p>
            <p className="font-body-lg text-primary-fixed text-lg max-w-xl md:mt-2">
              Experience the match in the most electric atmosphere in the city.
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 flex justify-between z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <button
              onClick={(e) => { e.stopPropagation(); goToPrev(); }}
              className="w-14 h-14 rounded-full bg-black/50 text-white flex items-center justify-center border border-white/20 backdrop-blur-md hover:bg-primary hover:border-primary transition-all pointer-events-auto"
              aria-label="Previous Vibe"
            >
              <ChevronLeft size={28} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); goToNext(); }}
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
                  index === currentIndex ? "bg-primary scale-125 shadow-[0_0_10px_#db0007]" : "bg-white/50 hover:bg-white/80"
                )}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
