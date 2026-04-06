import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { heroData } from "@/data/heroData";

export default function HomeSection() {
  const { name, title, tagline, buttons, software, efficiencyRating, status } = heroData;

  return (
    <section id="home" className="relative min-h-[85vh] flex items-start justify-center pt-10 md:pt-16 lg:pt-20 overflow-hidden">
      {/* Background blurs with new green accents */}
      <div className="absolute top-1/4 left-1/4 w-[300px] md:w-[400px] h-[300px] md:h-[400px] bg-[#b1ff8f]/20 blur-[100px] md:blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] md:w-[400px] h-[300px] md:h-[400px] bg-[#01a603]/20 blur-[100px] md:blur-[120px] rounded-full [animation-delay:2s] animate-pulse" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center">
          <h2 className="text-gray-400 font-brand text-base sm:text-xl md:text-3xl tracking-[0.4em] sm:tracking-[0.6em] mb-1 font-light uppercase opacity-80">
            {name}
          </h2>
          <h1 className="font-brand text-5xl sm:text-7xl md:text-8xl lg:text-[11rem] font-black leading-[0.85] tracking-tight mb-4 md:mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-gray-500 drop-shadow-2xl">
            {title}
          </h1>

          {/* Tagline */}
          <div className="max-w-xl bg-white/[0.02] backdrop-blur-sm border border-white/5 p-0.5 rounded-2xl mb-6 md:mb-8 shadow-inner">
            <div className="px-5 md:px-8 py-3 md:py-4 rounded-xl bg-gradient-to-r from-transparent via-white/[0.01] to-transparent">
              <p className="text-gray-400 font-medium text-[9px] sm:text-xs md:text-base tracking-wide flex flex-wrap justify-center items-center gap-2 md:gap-3 leading-relaxed">
                {tagline.split("|").map((part, i, arr) => (
                  <span key={i}>
                    {part.trim()}
                    {i < arr.length - 1 && <span className="text-white/20 mx-1">|</span>}
                  </span>
                ))}
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 items-center mb-10 lg:mb-14">
            {buttons.map((btn, idx) => (
              <Link
                key={idx}
                href={btn.href}
                className={cn(
                  "w-full sm:w-auto px-10 py-5 font-brand font-black text-base md:text-lg uppercase tracking-wider rounded-xl transition-all active:scale-95 flex items-center justify-center",
                  btn.primary
                    ? "bg-white text-black hover:bg-[#01a603] hover:text-white hover:scale-105 shadow-2xl shadow-white/5"
                    : "bg-transparent border border-white/20 text-white hover:border-[#b1ff8f] hover:bg-white/5"
                )}
              >
                {btn.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom marquee and status */}
      <div className="absolute bottom-0 left-0 w-full pb-6 md:pb-10 pt-2 bg-gradient-to-t from-black via-black/90 to-transparent">
        <div className="mb-4 md:mb-6 overflow-hidden border-y border-white/5 py-4">
          <div className="animate-marquee whitespace-nowrap">
            {[...software, ...software].map((item, idx) => (
              <div key={idx} className="inline-flex items-center gap-3 md:gap-4 mx-8 md:mx-12 group">
                <div
                  className={cn(
                    "w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl flex items-center justify-center shadow-xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 overflow-hidden border border-white/10",
                    item.rainbow && "rainbow-border bg-transparent"
                  )}
                  style={{ backgroundColor: item.rainbow ? "transparent" : item.bg }}
                >
                  <div
                    className={cn(
                      "w-full h-full flex items-center justify-center",
                      item.rainbow && "bg-[#0e1217] rounded-[7px] md:rounded-[11px]"
                    )}
                  >
                    <Image
                      src={item.icon}
                      alt={item.name}
                      width={28}
                      height={28}
                      className="h-5 w-5 md:h-7 md:w-7 object-contain"
                    />
                  </div>
                </div>
                <span className="text-[8px] md:text-[10px] font-mono-tech uppercase tracking-[0.2em] md:tracking-[0.3em] text-gray-500 group-hover:text-white transition-colors font-bold opacity-60 group-hover:opacity-100">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="container mx-auto px-6 md:px-12 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0">
          <div className="flex flex-col gap-1.5 items-center sm:items-start w-full sm:w-auto">
            <span className="text-[7px] md:text-[8px] text-gray-600 font-mono-tech font-bold uppercase tracking-[0.4em]">
              Efficiency Rating
            </span>
            <div className="flex gap-1.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    "w-8 md:w-10 h-0.5 md:h-1 rounded-full transition-all duration-1000",
                    i < efficiencyRating
                      ? "bg-[#01a603] shadow-[0_0_10px_rgba(1,166,3,0.4)]"
                      : "bg-white/5"
                  )}
                  style={{ transitionDelay: `${100 + i * 100}ms` }}
                />
              ))}
            </div>
          </div>
          <div className="flex flex-col items-center sm:items-end w-full sm:w-auto">
            <span className="text-[7px] text-gray-700 font-bold uppercase tracking-[0.3em] mb-0.5">Status</span>
            <span className="text-[8px] md:text-[9px] text-[#b1ff8f] font-mono-tech font-bold uppercase tracking-widest flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#b1ff8f] animate-pulse" />
              {status}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}