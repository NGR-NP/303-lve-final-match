import CountdownTimer from "@/components/CountdownTimer";
const VenueCarousel = dynamic(() => import("@/components/VenueCarousel"), {
  loading: () => <SSRVenueCarousel />,
});
import {
  CardsVenueCarousel,
  MainVenueCarousel,
} from "@/components/venueCarouselComp";
import IMGS from "@/data/img";

import {
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  Beer,
  Calendar,
  // @ts-ignore
  Facebook,
  // @ts-ignore
  Instagram,
  Map,
  MapPin,
  Phone,
  Pizza,
  Shirt,
  Ticket,
  Trophy,
  Utensils,
  Zap,
} from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Suspense } from "react";

export default function Page() {
  return (
    <>
      {/* Ambient Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-gradient-arsenal opacity-60 blur-[120px] rounded-full mix-blend-screen bg-primary-container"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[70vw] h-[70vw] bg-gradient-arsenal opacity-40 blur-[150px] rounded-full mix-blend-screen bg-primary-container"></div>
      </div>

      {/* TopAppBar (Floating Pill) */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-container-max z-50 glass-panel rounded-full shadow-2xl shadow-primary/20">
        <div className="flex justify-between items-center px-6 py-3">
          <div className="flex items-center gap-2 cursor-pointer hover:bg-white/10 transition-all duration-300 rounded-full p-2">
            <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-on-primary overflow-hidden border border-primary/20">
              <img
                src={IMGS.logo}
                alt="303 LVE"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-display-lg text-headline-md tracking-tighter text-on-surface uppercase hidden sm:block">
              303 LVE
            </span>
          </div>
          <div className="hidden md:flex items-center gap-2 bg-surface-container-highest/50 rounded-full p-1">
            <a
              className="text-on-surface-variant hover:text-primary transition-colors hover:bg-white/5 px-6 py-2 rounded-full font-bold"
              href="#contact"
            >
              Contact
            </a>
            <a
              className="bg-primary text-on-primary font-black px-6 py-2 rounded-full shadow-lg"
              href="#booking"
            >
              Live Screening
            </a>
            <a
              className="text-on-surface-variant hover:text-primary transition-colors hover:bg-white/5 px-6 py-2 rounded-full font-bold"
              href="#offers"
            >
              Offers
            </a>
          </div>
          <a
            href="tel:+9779824391303"
            className="bg-linear-to-r from-primary-container to-inverse-primary text-white font-label-sm font-black uppercase px-6 py-3 rounded-full hover:shadow-[0_0_30px_#db0007] transition-all duration-300 active:scale-95 flex items-center gap-2"
          >
            <span>BOOK NOW</span>
            <ArrowRight size={16} />
          </a>
        </div>
      </nav>

      <main className="grow z-10 relative">
        {/* Hero Section */}
        <section className="relative flex flex-col items-center justify-center min-h-[100vh] w-full overflow-hidden pt-32 pb-20">
          {/* Dynamic Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              alt="Venue Vibe Background"
              className="w-full h-full object-cover opacity-60 scale-105 object-top"
              src={IMGS.banner}
              fill
              unoptimized
              priority
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-dark"></div>
            <div className="absolute inset-0 bg-primary-container/20 mix-blend-multiply"></div>
          </div>
          <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-container-max px-margin-mobile md:px-margin-desktop mt-auto mb-auto">
            {/* Main Heading */}
            <h1 className="font-display-lg text-[50px] sm:text-[80px] md:text-[140px] text-center uppercase my-6 text-transparent bg-clip-text bg-gradient-to-br from-white via-primary to-primary-container leading-[0.8] drop-shadow-[0_10px_30px_rgba(219,0,7,0.5)] transform -skew-x-6 z-20">
              303 LVE
              <br />
              ULTIMATE
              <br />
              <span className="text-gradient">SHOWDOWN</span>
            </h1>
            <p className="font-body-lg text-primary-fixed text-center mb-16 max-w-2xl text-base sm:text-xl md:text-2xl font-bold bg-black/40 px-8 py-4 rounded-full backdrop-blur-md border border-white/10 transform rotate-1">
              The biggest screen. The loudest cheers. Total madness. Be there.
            </p>
            {/* Floating Info Pills */}
            <div className="flex flex-wrap  justify-center gap-4 sm:gap-8 relative z-30">
              <div className="bg-linear-to-br from-surface-container-high to-surface text-on-surface px-8 py-6 rounded-full border-2 border-outline-variant/50 shadow-xl flex items-center gap-4 transform hover:-translate-y-2 transition-transform">
                <div className="bg-primary/20 p-3 rounded-full text-primary">
                  <Calendar size={32} />
                </div>
                <div>
                  <div className="font-label-sm text-primary uppercase mb-1">
                    When?
                  </div>
                  <div className="font-headline-md text-white font-black">
                    30TH MAY, 2026
                  </div>
                </div>
              </div>
              <div className="bg-linear-to-br from-primary-container to-inverse-primary text-white px-8 py-6 rounded-full shadow-[0_0_50px_rgba(219,0,7,0.6)] flex items-center gap-4 transform scale-110 z-10 hover:scale-115 transition-transform cursor-pointer">
                <div className="bg-white/20 p-3 rounded-full text-white backdrop-blur-sm">
                  <Trophy size={32} />
                </div>
                <div>
                  <div className="font-label-sm text-primary-fixed uppercase mb-1">
                    Kickoff
                  </div>
                  <div className="font-display-lg text-4xl text-white font-black leading-none">
                    09:45 PM
                  </div>
                </div>
              </div>
              <a
                href="tel:+9779824391303"
                className="bg-white text-primary-container hover:bg-primary-fixed px-10 py-6 rounded-full border-4 border-primary-container shadow-xl flex items-center gap-4 transform hover:-translate-y-2 transition-all font-black text-xl uppercase tracking-wider"
              >
                <span>LOCK IT IN</span>
                <Zap size={24} />
              </a>
            </div>
          </div>
        </section>

        <CountdownTimer />

        <Suspense fallback={<SSRVenueCarousel />}>
          <VenueCarousel />
        </Suspense>

        {/* Offers Section (Organic Staggered Layout) */}
        <section
          id="offers"
          className="px-margin-mobile md:px-margin-desktop py-24 max-w-container-max mx-auto relative z-20"
        >
          <div className="flex flex-col items-center mb-16 relative">
            <div className="w-32 h-32 bg-primary-container rounded-full blur-[60px] absolute -top-10 -z-10"></div>
            <span className="bg-primary text-on-primary px-6 py-2 rounded-full font-label-sm text-sm uppercase tracking-widest font-black mb-4 inline-block transform rotate-2">
              Perks of the House
            </span>
            <h2 className="font-display-lg text-6xl md:text-7xl text-on-surface uppercase text-center font-black">
              Match-Day <span className="text-primary italic">Madness</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 auto-rows-min">
            {/* Offer 1 (Large Bubble) */}
            <div className="md:col-span-7 md:mb-16 bg-linear-to-br from-surface-container-high via-surface-container to-surface p-10 rounded-[3rem] border-2 border-white/5 relative overflow-hidden group hover:border-primary/50 transition-all shadow-2xl flex flex-col justify-center min-h-[300px]">
              <div className="absolute -right-10 -top-10 opacity-5 group-hover:opacity-20 transition-all duration-500 transform group-hover:rotate-12 group-hover:scale-110">
                <Beer size={200} className="text-primary" />
              </div>
              <div className="bg-primary-container w-20 h-20 rounded-full flex items-center justify-center mb-6 shadow-lg">
                <Beer size={40} className="text-white fill-current" />
              </div>
              <h3 className="font-display-lg text-4xl text-white mb-4 font-black">
                Buy 3, Get 1 FREE
              </h3>
              <p className="font-body-lg text-primary-fixed/80 text-xl max-w-md">
                Cold beers to keep the energy high. Buy any 3 premium beers and
                the 4th is strictly on us. No questions asked.
              </p>
            </div>
            {/* Offer 2 (Vertical Pill) */}
            <div className="md:col-span-5 bg-linear-to-bl from-primary-container/40 to-surface-container p-10 rounded-[3rem] border-2 border-primary/20 relative overflow-hidden group hover:bg-primary-container/60 transition-all shadow-2xl glow-red flex flex-col justify-center min-h-[300px] transform md:-translate-y-12">
              <div className="absolute -right-5 bottom-0 opacity-10 group-hover:opacity-30 transition-all duration-500 transform group-hover:-translate-y-5">
                <Shirt size={180} className="text-primary-fixed" />
              </div>
              <div className="bg-white/10 backdrop-blur-md w-20 h-20 rounded-full flex items-center justify-center mb-6 shadow-lg border border-white/20">
                <Shirt size={40} className="text-primary-fixed fill-current" />
              </div>
              <h3 className="font-display-lg text-5xl text-white mb-4 font-black">
                10% OFF
              </h3>
              <p className="font-body-lg text-primary-fixed text-xl">
                Rep your team. Get 10% off your total bill when you show up
                wearing an Arsenal or PSG jersey. Wear it proud.
              </p>
            </div>
            {/* Offer 3 (Wide Pill) */}
            <div className="md:col-span-12 bg-gradient-to-r from-surface-container-high to-primary-container/20 p-8 md:p-12 rounded-[4rem] border-2 border-white/5 relative overflow-hidden group hover:border-primary/40 transition-all shadow-2xl flex flex-col md:flex-row items-center gap-8 md:gap-12 mt-4 md:-mt-8">
              <div className="bg-surface-container-highest w-32 h-32 rounded-full flex items-center justify-center flex-shrink-0 shadow-inner border-4 border-surface z-10 relative">
                <Utensils size={60} className="text-primary fill-current" />
              </div>
              <div className="text-center md:text-left z-10 w-full relative">
                <h3 className="font-display-lg text-4xl text-white mb-3 font-black">
                  Epic Food Deals
                </h3>
                <p className="font-body-lg text-on-surface-variant text-xl max-w-2xl">
                  Massive match-day platters designed for sharing. Nachos,
                  wings, sliders—everything you need while the action unfolds on
                  the big screen.
                </p>
              </div>
              <div className="ml-auto hidden md:block opacity-10 absolute right-12 z-0">
                <Pizza size={150} className="text-white" />
              </div>
            </div>
          </div>
        </section>

        {/* Vibes Section (Massive Bubble) */}
        <section className="px-margin-mobile md:px-margin-desktop py-10 relative z-20">
          <div className="max-w-container-max mx-auto bg-linear-to-br from-primary-container to-surface-container-lowest p-12 md:p-24 rounded-[4rem] md:rounded-[6rem] relative overflow-hidden shadow-[0_20px_60px_rgba(219,0,7,0.3)] border-4 border-primary/20">
            {/* Decorative elements */}
            <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-white/5 blob-shape pointer-events-none"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-[400px] h-[400px] bg-black/20 blob-shape pointer-events-none animation-delay-200"></div>
            <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
              <div className="w-24 h-24 bg-white text-primary-container rounded-full flex items-center justify-center mb-8 shadow-2xl transform -rotate-12">
                <AudioLines size={48} className="font-bold" />
              </div>
              <h2 className="font-display-lg text-4xl text-balance sm:text-5xl md:text-7xl text-white uppercase mb-10 leading-[1.1] font-black drop-shadow-lg">
                Good food, drinks, <br />{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffdad5] to-white italic">
                  loud cheers
                </span>{" "}
                <br /> & football vibes all night.
              </h2>
              <a
                href="tel:+9779824391303"
                className="bg-background text-primary font-headline-md uppercase px-12 py-6 rounded-full border-4 border-background hover:bg-transparent hover:text-white hover:border-white transition-all active:scale-95 inline-flex items-center gap-4 text-sm sm:text-2xl  font-black shadow-2xl"
              >
                <span>Claim Your Table</span>
                <Ticket size={20} className="hidden sm:block" />
              </a>
            </div>
          </div>
        </section>

        {/* Location & Contact (Bubbly Layout) */}
        <section
          id="contact"
          className="px-margin-mobile md:px-margin-desktop py-24 max-w-container-max mx-auto relative z-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Contact Pill */}
            <div className="bg-surface-container-high p-10 md:p-14 rounded-[3rem] md:rounded-[4rem] border-2 border-white/5 flex flex-col justify-center relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container/10 rounded-full blur-[40px] -translate-y-1/2 translate-x-1/2"></div>
              <h2 className="font-display-lg text-4xl text-on-surface uppercase mb-12 flex items-center gap-4 font-black">
                <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center text-on-primary">
                  <MapPin size={24} />
                </div>
                Where At?
              </h2>
              <div className="space-y-8 relative z-10">
                <a
                  href="https://maps.app.goo.gl/Y6ZtfRvRLokHHhxk6"
                  target="_blank"
                  className="flex flex-wrap items-center gap-6 bg-surface p-6 rounded-[2rem] border border-white/5 hover:border-primary/30 transition-colors"
                >
                  <div className="bg-primary/20 w-16 h-16 rounded-full text-primary flex items-center justify-center flex-shrink-0">
                    <Map size={32} className="fill-current bg-transparent" />
                  </div>
                  <div>
                    <div className="font-label-sm text-primary uppercase mb-1 tracking-widest font-bold">
                      Address
                    </div>
                    <div className="font-headline-md text-white font-black text-2xl">
                      Itahari-6, Diamond Marg
                    </div>
                    <div className="text-on-surface-variant font-body-md mt-1">
                      <span className="text-primary-fixed text-sm mt-2 hover:text-white inline-flex items-center gap-1 font-bold bg-primary-container/30 px-4 py-1 rounded-full transition-colors">
                        View Map <ArrowUpRight size={16} />
                      </span>
                    </div>
                  </div>
                </a>
                <div className="flex flex-wrap items-center gap-6 bg-surface p-6 rounded-[2rem] border border-white/5 hover:border-primary/30 transition-colors">
                  <div className="bg-primary/20 w-16 h-16 rounded-full text-primary flex items-center justify-center flex-shrink-0">
                    <Phone size={32} className="fill-current" />
                  </div>
                  <div>
                    <div className="font-label-sm text-primary uppercase mb-1 tracking-widest font-bold">
                      Holla At Us
                    </div>
                    <div className="font-headline-md text-white font-black text-2xl">
                      9824391303
                    </div>
                    <a
                      className="text-primary-fixed text-sm mt-2 hover:text-white inline-flex items-center gap-1 font-bold bg-primary-container/30 px-4 py-1 rounded-full transition-colors"
                      href="tel:+9779824391303"
                    >
                      Tap to Call <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            {/* Map Image Pill */}
            <a
              href="https://maps.app.goo.gl/Y6ZtfRvRLokHHhxk6"
              target="_blank"
              className="h-full min-h-[400px] rounded-[3rem] md:rounded-[4rem] overflow-hidden border-4 border-surface-container-highest relative group shadow-2xl"
            >
              <div className="absolute inset-0 bg-linear-to-t from-background via-black/40 to-transparent z-10 group-hover:bg-black/20 transition-colors duration-500"></div>
              <Image
                alt="Map Location"
                className="w-full h-full object-cover grayscale mix-blend-luminosity opacity-60 group-hover:opacity-80 transition-opacity duration-700 transform group-hover:scale-105"
                src={IMGS.map}
                unoptimized
                fill
                referrerPolicy="no-referrer"
              />
              {/* Massive Custom Map Marker */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
                <div className="w-20 h-20 bg-linear-to-br from-primary-container to-inverse-primary rounded-4xl transform rotate-45 flex items-center justify-center shadow-[0_0_40px_#db0007] mb-6 animate-bounce border-4 border-white/20">
                  <MapPin
                    size={40}
                    className="text-white -rotate-45 fill-current"
                  />
                </div>
                <div className="bg-background/80 backdrop-blur-xl px-6 py-3 rounded-full font-headline-md text-white shadow-2xl border-2 border-white/10 font-black whitespace-nowrap">
                  303 LIFESTYLE
                </div>
              </div>
            </a>
          </div>
        </section>
      </main>

      {/* Footer (Pill Design) */}
      <footer className="w-full py-8 px-margin-mobile md:px-margin-desktop relative z-20 pb-12">
        <div className="max-w-container-max mx-auto flex-wrap bg-surface-container p-8 rounded-[3rem] border border-white/5 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-primary overflow-hidden border border-primary/20">
              <img
                src={IMGS.logo}
                alt="303 LVE"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="font-display-lg text-2xl text-on-surface font-black tracking-tighter">
              303 LVE
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              className="text-on-surface-variant bg-surface w-12 h-12 flex items-center justify-center rounded-full hover:bg-primary-container hover:text-white transition-all shadow-lg border border-white/5"
              href="https://www.instagram.com/303lve/"
              aria-label="Instagram"
              target="_blank"
            >
              <Instagram size={20} />
            </a>
            <a
              className="text-on-surface-variant bg-surface w-12 h-12 flex items-center justify-center rounded-full hover:bg-primary-container hover:text-white transition-all shadow-lg border border-white/5"
              href="https://www.tiktok.com/@303lifestylevenueseast"
              aria-label="TikTok"
              target="_blank"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                height="20"
                width="20"
              >
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.12-3.44-3.17-3.64-5.46-.22-2.39.81-4.78 2.68-6.19 1.63-1.2 3.8-1.52 5.76-1.02V13.8a4.938 4.938 0 0 0-4.02 1.34 4.887 4.887 0 0 0-1.42 3.65c.1 1.78 1.35 3.39 3.06 3.94 2.1 1.05 4.67-.18 4.96-2.58.07-.63.03-1.28.03-1.92V.02h4v.0z" />
              </svg>
            </a>
            <a
              className="text-on-surface-variant bg-surface w-12 h-12 flex items-center justify-center rounded-full hover:bg-primary-container hover:text-white transition-all shadow-lg border border-white/5"
              href="https://www.facebook.com/people/303-Lifestyle-Venues-East/61583804532796/"
              aria-label="Facebook"
              target="_blank"
            >
              <Facebook size={20} />
            </a>
            <a
              className="text-on-surface-variant bg-surface w-12 h-12 flex items-center justify-center rounded-full hover:bg-primary-container hover:text-white transition-all shadow-lg border border-white/5"
              href="https://maps.app.goo.gl/Y6ZtfRvRLokHHhxk6"
              aria-label="Google Maps"
              target="_blank"
            >
              <MapPin size={20} />
            </a>
          </div>
          <div className="font-body-md text-on-surface-variant text-center md:text-right font-bold text-sm bg-surface-container-high px-6 py-3 rounded-full">
            303 Lifestyle Venue East - Itahari
          </div>
        </div>
      </footer>
    </>
  );
}

function SSRVenueCarousel() {
  return (
    <MainVenueCarousel>
      <CardsVenueCarousel currentIndex={0} />
    </MainVenueCarousel>
  );
}
