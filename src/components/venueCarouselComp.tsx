import { VENUE_IMAGES } from "@/data/venue-images";
import { cn } from "@/lib/utils";
import Image from "next/image";

export function MainVenueCarousel({ children }: { children: React.ReactNode }) {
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

        <div className="relative aspect-4/5 md:aspect-3/2 rounded-[4rem] md:rounded-[6rem] overflow-hidden border-4 border-primary/20 shadow-[0_0_60px_rgba(219,0,7,0.3)]">
          {children}
        </div>
      </div>
    </section>
  );
}

export function CardsVenueCarousel({ currentIndex = 0 }) {
  return (
    <>
      {VENUE_IMAGES.map((src, index) => (
        <div
          key={src}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000",
            index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0",
          )}
        >
          <Image
            alt={`303 Lifestyle Venue view ${index + 1}`}
            className="w-full h-full object-cover transform scale-105"
            src={src}
            fill
            unoptimized
            priority={index === 0}
            referrerPolicy="no-referrer"
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent opacity-60 z-20 pointer-events-none"></div>

      <div className="absolute bottom-12 left-12 right-12 text-center md:text-left z-30 pointer-events-none">
        <p className="font-display-lg text-3xl text-white uppercase font-black drop-shadow-2xl">
          Your Seat is Waiting
        </p>
        <p className="font-body-lg text-primary-fixed text-lg max-w-xl md:mt-2">
          Experience the match in the most electric atmosphere in the city.
        </p>
      </div>
    </>
  );
}
