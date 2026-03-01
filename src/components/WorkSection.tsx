"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const categories = ["All", "YouTube", "Cinematic", "Gaming", "Short Form", "Motion Graphics"];

const projects = [
  {
    id: 1,
    title: "Cinematic Transition Showcase",
    category: "Cinematic",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop",
    description:
      "A professional-grade showcase of advanced transitions, kinetic typography, and complex sound FX design. This represents my signature high-energy editing style.",
  },
  {
    id: 2,
    title: "High-Retention Documentary",
    category: "YouTube",
    image: "https://img.youtube.com/vi/-YPN5REBlwc/hqdefault.jpg",
    description:
      "Masterfully paced narrative editing with custom sound design and dynamic graphics to maintain 70%+ retention. This project showcases my peak storytelling ability.",
  },
  {
    id: 3,
    title: "Modern Brand Showreel",
    category: "Cinematic",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=800&auto=format&fit=crop",
    description: "Clean transitions and professional color grading for a luxury aesthetic.",
  },
  {
    id: 4,
    title: "Viral Gaming Montage",
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop",
    description: "Beat-synced effects, velocity mapping, and advanced 3D motion tracking.",
  },
  {
    id: 5,
    title: "Short-Form Masterpiece",
    category: "Short Form",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=800&auto=format&fit=crop",
    description: "Fast-paced editing for Reels and TikTok with engaging captions and visual hooks.",
  },
  {
    id: 6,
    title: "Commercial Product Ad",
    category: "Motion Graphics",
    image: "https://images.unsplash.com/photo-1550745679-33d016080a4a?q=80&w=800&auto=format&fit=crop",
    description: "Animated typography and clean product shots designed to drive conversions.",
  },
  {
    id: 7,
    title: "Professional Podcast Edit",
    category: "YouTube",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=800&auto=format&fit=crop",
    description: "Multi-cam synchronization, audio cleanup, and B-roll integration.",
  },
];

export default function WorkSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All" ? projects : projects.filter((p) => p.category === activeCategory);

  return (
    <motion.section
      id="work"
      className="py-32 bg-[#080808]"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start mb-12 sm:mb-20 gap-8 md:gap-10">
          <div className="w-full lg:w-auto">
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-brand font-black mb-6 sm:mb-8 tracking-tighter leading-[0.9] sm:leading-none">
              Selected <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">
                Masterpieces
              </span>
            </h2>
            <p className="text-gray-500 font-mono-tech text-[10px] md:text-[11px] uppercase tracking-[0.4em] font-black max-w-xs opacity-60">
              A SHOWCASE OF MY 3 YEARS JOURNEY IN VISUAL STORYTELLING.
            </p>
          </div>

          {/* Filter buttons */}
          <div className="flex flex-wrap gap-2 sm:gap-3 lg:justify-end self-start sm:self-end w-full lg:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-4 sm:px-8 py-2 sm:py-3 rounded-full text-[8px] sm:text-[10px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] transition-all duration-500 border-2",
                  activeCategory === cat
                    ? "bg-purple-600 text-white border-purple-500 shadow-[0_0_30px_rgba(168,85,247,0.4)] scale-105 z-10"
                    : "bg-black/40 text-gray-500 border-white/10 hover:border-white/30 hover:text-white"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative flex flex-col h-full bg-[#0d0d0d] rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden border border-white/5 hover:border-purple-500/50 transition-all duration-500 cursor-pointer"
            >
              <div className="relative aspect-video overflow-hidden bg-[#111]">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={400}
                  height={225}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[20%] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-purple-600 rounded-full flex items-center justify-center text-white transform scale-75 group-hover:scale-100 transition-transform duration-500">
                    <svg className="w-6 h-6 md:w-8 md:h-8 ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <span className="text-[8px] md:text-[9px] font-mono-tech uppercase tracking-[0.4em] text-purple-500 font-bold mb-3">
                  {project.category}
                </span>
                <h3 className="text-xl md:text-2xl font-brand font-black mb-4 group-hover:text-purple-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed mb-6 line-clamp-2">
                  {project.description}
                </p>
                <div className="mt-auto flex items-center justify-between text-[8px] md:text-[10px] font-mono-tech uppercase tracking-widest text-gray-600">
                  <span>Production ready</span>
                  <span className="text-purple-500">View Project _</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}