"use client";

import { useState } from "react";
import Image from "next/image";
import { Camera, Play, X } from "lucide-react";

const VIDEOS = [
  {
    id: "4fyzY0fIcLw",
    title: "Vibe Vol. 1",
    subtitle: "Electric Atmosphere",
  },
  {
    id: "EgZgbabBGpg",
    title: "Vibe Vol. 2",
    subtitle: "Loud Cheers",
  },
  {
    id: "Ofo_V8QjZEc",
    title: "Vibe Vol. 3",
    subtitle: "Total Madness",
  },
  {
    id: "jurm5RJ7O6Q",
    title: "Vibe Vol. 4",
    subtitle: "Unforgettable Moments",
  }
];

export default function VibeCarousel() {
  const [selectedVideoIndex, setSelectedVideoIndex] = useState<number | null>(null);

  const closeModal = () => setSelectedVideoIndex(null);

  return (
    <section className="py-24 relative z-20 w-full overflow-hidden bg-surface-container-low/50 border-y border-white/5 flex flex-col">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-12 flex items-center justify-between w-full">
        <div>
          <span className="bg-primary/20 text-primary px-4 py-1.5 rounded-full font-label-sm text-xs uppercase tracking-widest font-black mb-3 inline-block shadow-inner border border-primary/20">
            Gallery
          </span>
          <h2 className="font-display-lg text-4xl md:text-5xl text-white uppercase font-black flex items-center gap-4">
            Match Highlights
          </h2>
        </div>
        <div className="hidden md:flex bg-surface-container-highest p-4 rounded-full border border-white/10 text-on-surface-variant shadow-lg">
          <Camera size={28} />
        </div>
      </div>

      <div className="relative w-full">
        {/* Left/Right Gradients for smooth fade effect */}
        <div className="absolute top-0 bottom-0 left-0 w-16 md:w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 bottom-0 right-0 w-16 md:w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>

        {/* Scrolling Container */}
        <div className="flex gap-4 md:gap-6 px-margin-mobile md:px-margin-desktop overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar">
          {VIDEOS.map((video, index) => (
            <div
              key={video.id}
              onClick={() => setSelectedVideoIndex(index)}
              className="relative flex-none w-[280px] md:w-[400px] aspect-[9/16] md:aspect-[4/3] rounded-[2rem] md:rounded-3xl overflow-hidden snap-center group border-2 border-white/5 shadow-xl hover:border-primary/40 transition-all cursor-pointer"
            >
              <Image
                src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                alt={video.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 280px, 400px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
              
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-75 group-hover:scale-100">
                <div className="w-16 h-16 bg-primary/90 text-on-primary rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(219,0,7,0.8)] pl-1">
                  <Play size={32} className="fill-current" />
                </div>
              </div>

              <div className="absolute bottom-6 left-6 right-6 translate-y-2 opacity-80 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                 <div className="font-label-sm text-primary uppercase font-bold tracking-wider mb-1">{video.title}</div>
                 <div className="font-headline-md text-white text-xl">{video.subtitle}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Hide scrollbar styles inline for convenience */}
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />

      {/* Video Modal - Reels Style */}
      {selectedVideoIndex !== null && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex justify-center">
          <button 
            onClick={closeModal}
            className="absolute top-6 right-6 z-[110] w-12 h-12 bg-white/10 hover:bg-white/20 hover:scale-110 border border-white/20 rounded-full flex items-center justify-center text-white transition-all backdrop-blur-md"
            aria-label="Close"
          >
            <X size={24} />
          </button>

          {/* Reel Container */}
          <div className="w-full h-full max-w-[500px] overflow-y-auto snap-y snap-mandatory hide-scrollbar relative">
            <div className="fixed top-1/2 left-4 z-[110] flex hidden md:flex flex-col gap-4 -translate-y-1/2 opacity-50 pointer-events-none">
                <span className="text-white text-xs uppercase font-label-sm tracking-widest [writing-mode:vertical-lr] rotate-180">Scroll to explore</span>
            </div>
            
            {VIDEOS.map((video, idx) => (
              <div key={video.id} className="w-full h-full snap-start flex flex-col items-center justify-center relative p-4">
                <div className="w-full aspect-[9/16] rounded-3xl overflow-hidden bg-surface-container-lowest border border-white/10 shadow-2xl relative group">
                  {Math.abs(selectedVideoIndex - idx) <= 1 ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${video.id}?autoplay=${idx === selectedVideoIndex ? 1 : 0}&loop=1&playsinline=1&modestbranding=1&rel=0`}
                      title={video.title}
                      className="w-full h-full border-none absolute inset-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  ) : (
                    <Image
                       src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                       alt={video.title}
                       fill
                       className="object-cover"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
