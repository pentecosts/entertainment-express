"use client";

import { useMemo, useState } from "react";
import {
  Train,
  Home,
  Utensils,
  Sparkles,
  Smile,
  Wand2,
  MapPin,
  PartyPopper,
} from "lucide-react";

type Category = "Venues" | "Entertainers" | "Catering" | "Party Extras";

const CATEGORIES: { name: Category; icon: any }[] = [
  { name: "Venues", icon: Home },
  { name: "Entertainers", icon: Wand2 },
  { name: "Catering", icon: Utensils },
  { name: "Party Extras", icon: Smile },
];

const SERVICES = [
  { id: 1, title: "Indoor Play Depot", category: "Venues" as Category, meta: "2 hrs - from $250", icon: MapPin },
  { id: 2, title: "Backyard Party Station Setup", category: "Venues" as Category, meta: "3 hrs - from $180", icon: PartyPopper },

  { id: 3, title: "Birthday Magician (45 min)", category: "Entertainers" as Category, meta: "45 min - from $175", icon: Sparkles },
  { id: 4, title: "Dancers and Games Host", category: "Entertainers" as Category, meta: "60 min - from $200", icon: Sparkles },
  { id: 5, title: "Classic Clown Comedy Set", category: "Entertainers" as Category, meta: "45 min - from $150", icon: Sparkles },

  { id: 6, title: "Kids Pizza and Drinks Package", category: "Catering" as Category, meta: "10 kids - from $120", icon: Utensils },
  { id: 7, title: "Cupcake and Treat Bar", category: "Catering" as Category, meta: "12 kids - from $95", icon: Utensils },

  { id: 8, title: "Professional Face Painter", category: "Party Extras" as Category, meta: "60 min - from $160", icon: Smile },
  { id: 9, title: "Balloon Artist", category: "Party Extras" as Category, meta: "60 min - from $140", icon: Smile },
];

export default function Page() {
  const [active, setActive] = useState<Category>("Venues");
  const [query, setQuery] = useState("");
  const [planCount, setPlanCount] = useState(0);

  const results = useMemo(() => {
    return SERVICES.filter((s) => s.category === active).filter((s) =>
      s.title.toLowerCase().includes(query.toLowerCase())
    );
  }, [active, query]);

  return (
    <main className="min-h-screen text-white relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#070A1C] via-[#2B0E5A] to-[#A10A5E]" />
      <div className="absolute inset-0 -z-10 opacity-70 starfield" />
      <div className="absolute inset-0 -z-10 opacity-40 starfield2" />
      <div className="absolute -top-24 -left-24 h-[560px] w-[560px] rounded-full blur-3xl -z-10 nebula1" />
      <div className="absolute -bottom-24 -right-24 h-[560px] w-[560px] rounded-full blur-3xl -z-10 nebula2" />

      {/* Floating sparkles */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        {Array.from({ length: 16 }).map((_, i) => (
          <span
            key={i}
            className="sparkle absolute block"
            style={{
              left: `${(i * 7 + 9) % 96}%`,
              top: `${(i * 11 + 12) % 88}%`,
              animationDelay: `${(i * 0.35) % 3}s`,
              transform: `scale(${0.6 + (i % 5) * 0.12})`,
            }}
          />
        ))}
      </div>

      {/* Top bar */}
      <div className="sticky top-0 z-20 bg-black/25 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 font-extrabold tracking-wide">
            <Train className="text-[#FFD77A]" />
            <span>Entertainment Express</span>
          </div>

          <button
            className="rounded-2xl px-4 py-2 font-bold text-black bg-[#FFD77A] hover:bg-[#FFE39C] transition shadow-[0_10px_30px_rgba(255,215,122,0.25)]"
            onClick={() => setPlanCount((c) => c + 1)}
            title="Demo button"
          >
            My Plan ({planCount})
          </button>
        </div>
      </div>

      {/* Poster Hero */}
      <section className="max-w-6xl mx-auto px-4 pt-10 pb-8 relative">
        {/* Animated mystical train across the top of the poster */}
        <div className="pointer-events-none absolute left-0 right-0 top-4 h-24 overflow-hidden">
          <div className="mysticTrain">
            <span className="mysticSmoke s1" />
            <span className="mysticSmoke s2" />
            <span className="mysticSmoke s3" />
            <span className="mysticHeadlight" />
            <Train className="mysticIcon" />
            <span className="mysticGlow" />
            <span className="mysticTrail" />
          </div>
        </div>

        <div className="posterFrame rounded-[34px] p-[2px]">
          <div className="posterInner rounded-[32px] px-5 sm:px-10 py-12 text-center relative overflow-hidden">
            {/* Poster interior twinkle layer */}
            <div className="absolute inset-0 opacity-25 posterTwinkle pointer-events-none" />

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.35)]">
              <span className="badgeDot" />
              <span className="text-sm text-purple-100">
                Magical party planning marketplace for parents
              </span>
            </div>

            <h1 className="mt-6 text-4xl sm:text-6xl font-extrabold leading-tight drop-shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
              All Aboard the Party Train
            </h1>

            <p className="mt-4 text-base sm:text-lg text-purple-100 max-w-3xl mx-auto">
              Book venues, entertainers, catering, and party extras - all in one place.
            </p>

            {/* Search */}
            <div className="mt-7 max-w-2xl mx-auto">
              <div className="relative">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search: face painters, magicians, pizza, venues"
                  className="w-full rounded-3xl px-5 py-4 bg-black/55 text-white placeholder:text-white/80 outline-none ring-2 ring-white/20 focus:ring-[#FFD77A] shadow-[0_18px_60px_rgba(0,0,0,0.45)]"
                />
                <div className="absolute inset-0 rounded-3xl pointer-events-none glowBorder" />
              </div>
              <p className="mt-2 text-xs text-purple-100/80">
                Tip: try "magician", "face", "pizza", or "play".
              </p>
            </div>

            {/* Category buttons */}
            <div className="mt-8 relative max-w-3xl mx-auto">
              <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-[6px] rounded-full trackLine opacity-80" />
              <div className="relative flex flex-wrap justify-center gap-3">
                {CATEGORIES.map((c) => {
                  const Icon = c.icon;
                  const selected = active === c.name;
                  return (
                    <button
                      key={c.name}
                      onClick={() => setActive(c.name)}
                      className={[
                        "rounded-2xl px-4 py-2 flex items-center gap-2 font-extrabold transition",
                        "shadow-[0_16px_50px_rgba(0,0,0,0.25)]",
                        selected
                          ? "bg-[#FFD77A] text-black"
                          : "bg-white/10 text-white hover:bg-white/15 border border-white/10",
                      ].join(" ")}
                    >
                      <Icon size={18} className={selected ? "text-black" : "text-[#FFD77A]"} />
                      {c.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cards Section */}
      <section className="max-w-6xl mx-auto px-4 pb-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {results.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.id} className="trainCar rounded-[28px] p-[2px]">
                <div className="rounded-[26px] bg-white text-black p-5 shadow-[0_30px_90px_rgba(0,0,0,0.35)]">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs font-bold text-gray-500">{s.category}</div>
                      <div className="text-lg font-extrabold">{s.title}</div>
                      <div className="text-sm text-gray-600 mt-1">{s.meta}</div>
                    </div>
                    <div className="rounded-2xl bg-[#FFF0C7] p-2">
                      <Icon className="text-[#B26B00]" />
                    </div>
                  </div>

                  <button
                    onClick={() => setPlanCount((c) => c + 1)}
                    className="mt-5 w-full rounded-2xl py-3 font-extrabold text-white bg-gradient-to-r from-[#6D28D9] to-[#B10B67] hover:opacity-95 transition shadow-[0_20px_60px_rgba(109,40,217,0.25)]"
                  >
                    Add Stop to My Plan
                  </button>

                  <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
                    <span className="inline-flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#FFD77A]" />
                      Verified vendor (demo)
                    </span>
                    <span>Instant request</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {results.length === 0 && (
          <div className="text-center text-purple-100 mt-10">
            No matches. Try a different search term.
          </div>
        )}
      </section>

      {/* Bundle promo like a marquee plaque */}
      <section className="max-w-6xl mx-auto px-4 pb-14">
        <div className="marqueeBorder rounded-[34px] p-[2px]">
          <div className="rounded-[32px] bg-[#FFD77A] text-black p-7 shadow-[0_30px_100px_rgba(255,215,122,0.28)]">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h2 className="text-3xl font-extrabold">20% Off Bundles</h2>
                <p className="mt-2 font-semibold">
                  Book a venue + entertainer + catering together and save instantly.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => alert("Next step: bundles page (we can build this next).")}
                  className="rounded-2xl px-6 py-3 font-extrabold bg-black text-white hover:bg-gray-800 transition"
                >
                  View Packages
                </button>
                <button
                  onClick={() => alert("Next step: booking flow (we can build this next).")}
                  className="rounded-2xl px-6 py-3 font-extrabold bg-white/70 hover:bg-white transition"
                >
                  Talk to a Party Planner
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="pb-10 text-center text-xs text-purple-100/70">
        Copyright {new Date().getFullYear()} Entertainment Express - BUS 592 MVP demo
      </footer>

      <style jsx global>{`
        .nebula1 { background: radial-gradient(circle at 30% 30%, rgba(255,215,122,.35), transparent 60%); }
        .nebula2 { background: radial-gradient(circle at 70% 70%, rgba(255,77,216,.25), transparent 60%); }

        .starfield {
          background-image:
            radial-gradient(2px 2px at 12% 18%, rgba(255,255,255,.9) 40%, transparent 41%),
            radial-gradient(1px 1px at 30% 70%, rgba(255,255,255,.7) 40%, transparent 41%),
            radial-gradient(2px 2px at 55% 35%, rgba(255,255,255,.8) 40%, transparent 41%),
            radial-gradient(1px 1px at 78% 22%, rgba(255,255,255,.7) 40%, transparent 41%),
            radial-gradient(2px 2px at 88% 78%, rgba(255,255,255,.85) 40%, transparent 41%);
          animation: drift 18s linear infinite;
        }

        .starfield2 {
          background-image:
            radial-gradient(1px 1px at 10% 55%, rgba(255,255,255,.7) 40%, transparent 41%),
            radial-gradient(2px 2px at 25% 25%, rgba(255,255,255,.6) 40%, transparent 41%),
            radial-gradient(1px 1px at 60% 62%, rgba(255,255,255,.55) 40%, transparent 41%);
          animation: drift2 28s linear infinite;
        }

        @keyframes drift { 0% {transform: translateY(0)} 100% {transform: translateY(35px)} }
        @keyframes drift2 { 0% {transform: translateY(0)} 100% {transform: translateY(55px)} }

        .sparkle {
          width: 10px; height: 10px;
          background: radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,215,122,.9) 35%, rgba(255,255,255,0) 70%);
          filter: drop-shadow(0 0 10px rgba(255,215,122,.6));
          border-radius: 999px;
          animation: twinkle 3s ease-in-out infinite;
        }

        @keyframes twinkle {
          0%,100% { opacity: .25; transform: translateY(0) scale(.85); }
          50% { opacity: 1; transform: translateY(-10px) scale(1.15); }
        }

        .posterFrame {
          background: linear-gradient(135deg,
            rgba(255,215,122,.95),
            rgba(255,255,255,.25),
            rgba(255,77,216,.25),
            rgba(255,215,122,.95)
          );
          box-shadow: 0 35px 120px rgba(0,0,0,.45);
        }

        .posterInner {
          background: linear-gradient(180deg, rgba(255,255,255,0.08), rgba(0,0,0,0.20));
          border: 1px solid rgba(255,255,255,0.10);
        }

        .posterTwinkle {
          background-image:
            radial-gradient(2px 2px at 20% 30%, rgba(255,255,255,.8) 40%, transparent 41%),
            radial-gradient(1px 1px at 70% 45%, rgba(255,255,255,.7) 40%, transparent 41%),
            radial-gradient(2px 2px at 55% 70%, rgba(255,255,255,.75) 40%, transparent 41%),
            radial-gradient(1px 1px at 35% 60%, rgba(255,215,122,.65) 40%, transparent 41%);
          animation: twinklePoster 6s ease-in-out infinite;
        }

        @keyframes twinklePoster {
          0%,100% { opacity: 0.20; }
          50% { opacity: 0.38; }
        }

        .badgeDot {
          width: 10px; height: 10px;
          border-radius: 999px;
          background: #ffd77a;
          box-shadow: 0 0 22px rgba(255,215,122,0.6);
          animation: pulseDot 1.6s ease-in-out infinite;
        }

        @keyframes pulseDot {
          0%,100% { transform: scale(1); opacity: .75; }
          50% { transform: scale(1.6); opacity: 1; }
        }

        .trackLine {
          background: linear-gradient(90deg, rgba(255,215,122,.2), rgba(255,215,122,.9), rgba(255,215,122,.2));
          box-shadow: 0 0 25px rgba(255,215,122,.35);
        }

        .glowBorder {
          box-shadow:
            0 0 0 1px rgba(255,215,122,.25) inset,
            0 0 35px rgba(255,215,122,.18);
        }

        .trainCar {
          background: linear-gradient(135deg,
            rgba(255,215,122,.95),
            rgba(255,255,255,.35),
            rgba(255,77,216,.35),
            rgba(255,215,122,.95)
          );
        }

        .marqueeBorder {
          background: linear-gradient(135deg,
            rgba(255,215,122,.95),
            rgba(255,255,255,.35),
            rgba(255,77,216,.35),
            rgba(255,215,122,.95)
          );
          box-shadow: 0 30px 120px rgba(255,215,122,.22);
        }

        /* Mystical train */
        .mysticTrain {
          position: absolute;
          left: -260px;
          top: 10px;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          animation: trainMove 7.5s linear infinite;
          filter: drop-shadow(0 12px 30px rgba(0,0,0,0.35));
        }

        @keyframes trainMove {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(100vw + 520px)); }
        }

        .mysticIcon {
          width: 70px;
          height: 70px;
          color: #ffd77a;
          filter: drop-shadow(0 0 18px rgba(255,215,122,0.75));
        }

        .mysticGlow {
          position: absolute;
          inset: -34px -46px;
          border-radius: 999px;
          background: radial-gradient(circle, rgba(255,215,122,0.28), rgba(255,77,216,0.16), transparent 62%);
          z-index: -1;
        }

        .mysticTrail {
          position: absolute;
          left: -170px;
          top: 38px;
          width: 170px;
          height: 10px;
          border-radius: 999px;
          background: linear-gradient(90deg, transparent, rgba(255,215,122,0.55), rgba(255,77,216,0.28), transparent);
          opacity: 0.95;
        }

        .mysticHeadlight {
          position: absolute;
          right: -10px;
          top: 30px;
          width: 18px;
          height: 18px;
          border-radius: 999px;
          background: radial-gradient(circle, rgba(255,255,255,0.95), rgba(255,215,122,0.65), transparent 70%);
          box-shadow: 0 0 28px rgba(255,215,122,0.55);
        }

        .mysticSmoke {
          position: absolute;
          left: 10px;
          top: 12px;
          width: 16px;
          height: 16px;
          border-radius: 999px;
          background: radial-gradient(circle, rgba(255,255,255,0.9), rgba(255,255,255,0.15), transparent 70%);
          opacity: 0.85;
          animation: puff 1.2s ease-out infinite;
        }

        .mysticSmoke.s1 { animation-delay: 0s; }
        .mysticSmoke.s2 { animation-delay: 0.35s; top: 24px; opacity: 0.65; }
        .mysticSmoke.s3 { animation-delay: 0.7s; top: 16px; opacity: 0.55; }

        @keyframes puff {
          0% { transform: translateX(0) scale(0.85); opacity: 0.7; }
          100% { transform: translateX(-42px) translateY(-18px) scale(1.8); opacity: 0; }
        }
      `}</style>
    </main>
  );
}