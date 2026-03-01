import Image from "next/image";
import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <motion.section
      id="about"
      className="py-32"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="container mx-auto max-w-7xl px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Left image with camera overlay */}
          <div className="w-full lg:w-[45%]">
            <div className="relative aspect-[4/5] bg-neutral-900 rounded-lg overflow-hidden border border-white/5 shadow-2xl group">
              <Image
                src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=2070&auto=format&fit=crop"
                alt="Ebadul Islam Shishir"
                fill
                className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 grayscale-[30%] group-hover:grayscale-0"
              />
              <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-8 border-[1px] border-white/5">
                <div className="flex justify-between items-start">
                  <div className="w-8 h-8 border-t-2 border-l-2 border-purple-500 opacity-50" />
                  <div className="px-3 py-1 bg-purple-600/80 backdrop-blur-md rounded-sm">
                    <span className="font-mono-tech text-[9px] font-black tracking-widest">CAM // 01</span>
                  </div>
                  <div className="w-8 h-8 border-t-2 border-r-2 border-purple-500 opacity-50" />
                </div>
                <div className="flex justify-between items-end">
                  <div className="w-8 h-8 border-b-2 border-l-2 border-purple-500 opacity-50" />
                  <div className="flex flex-col items-end gap-1">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                      <span className="font-mono-tech text-[10px] tracking-widest font-black uppercase">REC // SHISHIR</span>
                    </div>
                    <div className="h-1 w-32 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full w-2/3 bg-purple-500" />
                    </div>
                  </div>
                  <div className="w-8 h-8 border-b-2 border-r-2 border-purple-500 opacity-50" />
                </div>
              </div>
            </div>
          </div>

          {/* Right text content */}
          <div className="w-full lg:w-[55%]">
            <span className="font-mono-tech text-purple-500 text-xs font-black tracking-[0.5em] mb-6 block uppercase">
              BIOGRAPHY
            </span>
            <h2 className="text-5xl md:text-7xl font-bebas tracking-wider mb-8 leading-tight">
              I don't just edit, I <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                Craft Emotion.
              </span>
            </h2>
            <div className="space-y-8 max-w-xl">
              <p className="text-gray-400 text-lg leading-relaxed border-l-2 border-purple-500/30 pl-8">
                Based in Khulna, I have spent the last 3 years perfecting the art of high-retention storytelling. From
                viral YouTube videos to cinematic montages, my goal is to keep your audience hooked from the first second.
              </p>
              <div className="grid grid-cols-2 gap-10">
                <div className="group">
                  <h4 className="text-5xl font-bebas text-white group-hover:text-purple-400 transition-colors">100+</h4>
                  <p className="text-gray-500 text-xs uppercase tracking-widest font-mono-tech mt-2">Projects Delivered</p>
                </div>
                <div className="group">
                  <h4 className="text-5xl font-bebas text-white group-hover:text-purple-400 transition-colors">03</h4>
                  <p className="text-gray-500 text-xs uppercase tracking-widest font-mono-tech mt-2">Years of Craft</p>
                </div>
              </div>
              <div className="pt-6">
                <p className="italic text-gray-500 font-medium">
                  "Every frame is a heartbeat. If the rhythm is off, the story dies. I ensure your vision beats with
                  intensity."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}