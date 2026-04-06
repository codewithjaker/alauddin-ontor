import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-24 border-t border-white/5 bg-[#030303] overflow-hidden">
      <div className="container mx-auto px-6 flex flex-col items-center">
        <div className="flex flex-col items-center text-center group">
          <div className="mb-8 transform transition-transform duration-700 group-hover:scale-110">
            {/* <div className="flex items-center gap-5 group cursor-pointer h-16 w-16">
              <div className="relative h-full aspect-square flex items-center justify-center overflow-visible">
                <svg
                  viewBox="0 0 100 100"
                  className="w-full h-full text-white fill-current transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-110 drop-shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                >
                  <path
                    d="M20 25 L85 25 L85 45 L65 45 L65 37 L38 37 L38 48 L20 48 Z"
                    className="transition-all duration-500 group-hover:text-purple-400"
                  />
                  <path
                    d="M15 52 L15 75 L80 75 L80 52 L62 52 L62 63 L35 63 L35 52 Z"
                    className="transition-all duration-500 group-hover:text-purple-500"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="2"
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-1000 fill-purple-400"
                  />
                </svg>
              </div>
            </div> */}

            <Link
              href="#home"
              className="flex items-center gap-5 group h-8 md:h-11"
            >
              <Image
                src="logo.png"
                alt="Alauddin Ontor"
                width={250}
                height={100}
              />
            </Link>
          </div>
          {/* <h2 className="font-brand text-4xl md:text-5xl font-black text-white tracking-[0.2em] uppercase leading-none mb-3 transition-all duration-700 group-hover:tracking-[0.25em]">
            SHISHIR
          </h2> */}

          <div className="flex flex-col items-center gap-4 mb-16">
            <p className="text-gray-400 text-[10px] md:text-[11px] font-mono-tech font-black uppercase tracking-[0.5em] mb-2 opacity-80 group-hover:opacity-100 transition-opacity">
              © 2026 Alauddin Ontor. CRAFTING VISUAL EXCELLENCE.
            </p>
            <div className="flex items-center gap-6">
              <div className="h-[1px] w-8 bg-white/10" />
              <span className="text-gray-600 text-[9px] font-mono-tech font-black uppercase tracking-[0.8em]">
                STUDIO & PRODUCTION
              </span>
              <div className="h-[1px] w-8 bg-white/10" />
            </div>
          </div>
        </div>

        <div className="flex justify-center items-center gap-10 md:gap-16 pt-10 border-t border-white/5 w-full max-w-2xl">
          <Link
            href="#"
            className="text-gray-500 hover:text-white transition-all duration-500 text-[9px] font-mono-tech font-black uppercase tracking-[0.4em] relative group"
          >
            Privacy
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-purple-500 transition-all duration-500 group-hover:w-full" />
          </Link>
          <Link
            href="#"
            className="text-gray-500 hover:text-white transition-all duration-500 text-[9px] font-mono-tech font-black uppercase tracking-[0.4em] relative group"
          >
            Terms
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-purple-500 transition-all duration-500 group-hover:w-full" />
          </Link>
          <Link
            href="#"
            className="text-gray-500 hover:text-white transition-all duration-500 text-[9px] font-mono-tech font-black uppercase tracking-[0.4em] relative group"
          >
            Cookies
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-purple-500 transition-all duration-500 group-hover:w-full" />
          </Link>
        </div>

        <div className="mt-16 w-32 h-[1px] bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
      </div>
    </footer>
  );
}
