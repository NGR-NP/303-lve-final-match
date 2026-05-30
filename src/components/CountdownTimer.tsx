"use client";

import { useEffect, useState } from "react";
import { Timer } from "lucide-react";

const TARGET_DATE = new Date("2026-05-30T21:45:00").getTime();

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date().getTime();
      const distance = TARGET_DATE - now;

      if (distance < 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
          ),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    };

    updateTime(); // Initial update
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  if (!timeLeft) return null; // Avoid hydration mismatch

  return (
    <section className="px-margin-mobile md:px-margin-desktop py-8 relative z-30 -mt-12 md:-mt-16 max-w-container-max mx-auto">
      <div className="bg-linear-to-b from-surface-container-high/10 to-primary-container/10 backdrop-blur-xl border border-white/20 rounded-[3rem] p-8 md:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-4 text-primary">
          <div className="bg-primary/20 p-4 rounded-full">
            <Timer size={32} />
          </div>
          <div>
            <h3 className="font-display-lg text-2xl md:text-3xl text-white font-black uppercase tracking-wide">
              Countdown limit
            </h3>
            <p className="text-on-surface-variant font-label-sm uppercase tracking-widest mt-1">
              Don't be late for the kickoff.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4 text-center">
          {[
            { label: "Hours", value: timeLeft.hours },
            { label: "Mins", value: timeLeft.minutes },
            { label: "Secs", value: timeLeft.seconds },
          ].map((unit) => (
            <div
              key={unit.label}
              className="bg-background/50 border border-white/5 rounded-2xl p-4 w-20 md:w-24 shadow-inner relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors"></div>
              <span className="block font-display-lg text-3xl md:text-4xl text-white font-black mb-1 relative z-10">
                {String(unit.value).padStart(2, "0")}
              </span>
              <span className="block font-label-sm text-primary uppercase text-[10px] md:text-xs relative z-10 w-full overflow-hidden text-ellipsis">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
