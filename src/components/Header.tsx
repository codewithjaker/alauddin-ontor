"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

const navItems = ["About", "Work", "Services", "Contact"];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-xl py-4 border-b border-white/5 shadow-2xl">
      <div className="container mx-auto px-6 md:px-10 flex justify-between items-center">
        {/* Logo */}
        {/* <Link href="#home" className="flex items-center gap-5 group h-8 md:h-11">
          <div className="relative h-full aspect-square">
            <svg viewBox="0 0 100 100" className="w-full h-full text-white fill-current transition-all duration-700 group-hover:scale-110">
              <path d="M20 25 L85 25 L85 45 L65 45 L65 37 L38 37 L38 48 L20 48 Z" className="transition-colors group-hover:text-purple-400" />
              <path d="M15 52 L15 75 L80 75 L80 52 L62 52 L62 63 L35 63 L35 52 Z" className="transition-colors group-hover:text-purple-500" />
              <circle cx="50" cy="50" r="2" className="opacity-0 group-hover:opacity-100 fill-purple-400" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-brand text-2xl md:text-3xl tracking-[0.1em] leading-none text-white font-black uppercase group-hover:tracking-[0.15em] transition-all">
              SHISHIR
            </span>
            <span className="text-[8px] md:text-[9px] font-mono-tech font-black tracking-[0.7em] text-gray-500 uppercase group-hover:text-gray-300 transition-colors">
              STUDIO & PRODUCTION
            </span>
          </div>
        </Link> */}
        {/* Logo */}
        <Link
          href="#home"
          className="flex items-center gap-5 group h-8 md:h-11"
        >
          <Image src="logo.png" alt="Alauddin Ontor" width={250} height={100} />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex gap-14">
          {navItems.map((item, index) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              className="font-mono-tech text-[9px] uppercase tracking-[0.5em] text-gray-500 hover:text-white transition-all duration-500 relative group py-2"
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              <span className="relative z-10">{item}</span>
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-purple-500 transition-all duration-500 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Contact button + Mobile menu button */}
        <div className="flex items-center gap-4">
          <Link
            href="#contact"
            className="hidden sm:flex font-mono-tech text-[9px] uppercase tracking-[0.5em] border border-white/10 px-6 md:px-8 py-3 hover:bg-white hover:text-black hover:border-white transition-all duration-700 items-center gap-3 group"
          >
            <span className="opacity-40 group-hover:opacity-100">_</span>CONTACT
          </Link>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden z-[60] w-10 h-10 flex flex-col items-center justify-center gap-1.5 focus:outline-none"
            aria-label="Toggle Menu"
          >
            <span
              className={cn(
                "w-6 h-0.5 bg-white transition-all duration-300",
                isOpen && "rotate-45 translate-y-2",
              )}
            />
            <span
              className={cn(
                "w-6 h-0.5 bg-white transition-all duration-300",
                isOpen && "opacity-0",
              )}
            />
            <span
              className={cn(
                "w-6 h-0.5 bg-white transition-all duration-300",
                isOpen && "-rotate-45 -translate-y-2",
              )}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "fixed inset-0 bg-black/95 backdrop-blur-2xl z-[55] flex flex-col items-center justify-center gap-8 transition-all duration-700 lg:hidden",
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none",
        )}
      >
        {navItems.map((item, index) => (
          <Link
            key={item}
            href={`#${item.toLowerCase()}`}
            onClick={() => setIsOpen(false)}
            className="font-brand text-3xl font-black text-white tracking-widest uppercase hover:text-purple-500 transition-colors"
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            {item}
          </Link>
        ))}
        <Link
          href="#contact"
          onClick={() => setIsOpen(false)}
          className="mt-8 px-10 py-4 bg-purple-600 text-white font-mono-tech text-xs tracking-[0.3em] font-black uppercase rounded-full"
        >
          Get In Touch
        </Link>
      </div>
    </header>
  );
}
