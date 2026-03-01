import { motion } from "framer-motion";

const services = [
  {
    id: "1",
    icon: "🎬",
    title: "Full Video Editing",
    description:
      "Transforming raw footage into high-retention stories with seamless cuts, pacing, and professional narrative flow.",
    tags: ["4K Workflow", "Narrative Flow"],
  },
  {
    id: "2",
    icon: "⚡",
    title: "Motion Graphics",
    description:
      "Elevating your brand with dynamic typography, custom lower thirds, and professional intro/outro animations.",
    tags: ["After Effects", "2D/3D"],
  },
  {
    id: "3",
    icon: "🎨",
    title: "Color Grading",
    description:
      "Cinematic color correction and stylized grading to establish a unique mood and consistent visual identity.",
    tags: ["DaVinci Resolve", "LUTs"],
  },
  {
    id: "4",
    icon: "🔊",
    title: "Sound Design",
    description:
      "Immersive audio engineering including Foley, SFX synchronization, and professional voice-over cleanup.",
    tags: ["Mixing", "Mastering"],
  },
  {
    id: "5",
    icon: "📱",
    title: "Short Form Content",
    description:
      "Viral-ready editing for Instagram Reels, TikTok, and Shorts, optimized for the first 3 seconds of engagement.",
    tags: ["Retention Focus", "Viral"],
  },
  {
    id: "6",
    icon: "📺",
    title: "YouTube Mastery",
    description:
      "End-to-end channel growth support with dynamic subtitles, B-roll integration, and high-CTR thumbnail concepts.",
    tags: ["SEO Ready", "Subtitles"],
  },
];

export default function ServicesSection() {
  return (
    <motion.section
      id="services"
      className="py-32"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-1 bg-purple-600/10 border border-purple-500/20 rounded-full text-purple-400 text-xs font-bold uppercase tracking-widest mb-4">
            Expertise & Solutions
          </span>
          <h2 className="text-5xl md:text-6xl font-bebas tracking-wider mb-6">
            Professional{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
              Post-Production
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Industry-standard video solutions tailored to help you dominate your
            niche and captivate your audience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-3xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent rounded-3xl border border-white/5 group-hover:border-purple-500/30 transition-all duration-500 shadow-2xl" />
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/0 via-transparent to-pink-600/0 group-hover:from-purple-600/5 group-hover:to-pink-600/5 rounded-3xl transition-all duration-500" />
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-4xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 border border-white/5 group-hover:bg-purple-600/10 group-hover:border-purple-500/20">
                    {service.icon}
                  </div>
                  <div className="flex flex-col items-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] font-bold text-gray-500 uppercase tracking-tighter border border-white/5 px-2 py-0.5 rounded bg-black/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-purple-400 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed mb-6 group-hover:text-gray-300 transition-colors duration-300">
                  {service.description}
                </p>
                <div className="flex items-center gap-2 text-purple-500 font-bold text-sm opacity-0 translate-x-[-10px] group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                  <span>Learn More</span>
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
