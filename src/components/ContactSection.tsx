"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactMethods, socialLinks } from "@/data/contact";
import { cn } from "@/lib/utils";
import { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission (e.g., send to API)
    console.log("Form submitted:", formData);
  };

  return (
    <section id="contact" className="py-32 bg-gradient-to-b from-black to-[#050505]">
      <div className="container mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#01a603] to-[#b1ff8f]">Collaborate</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Have a project in mind? I'm always excited to hear about new ideas and opportunities.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Contact info */}
          <div className="space-y-8">
            {/* Contact methods */}
            <div className="grid gap-4">
              {contactMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <a
                    key={method.id}
                    href={method.href}
                    target={method.href?.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className={cn(
                      "flex items-center gap-5 p-5 rounded-2xl bg-white/[0.02] border border-white/5",
                      "hover:bg-[#01a603]/10 transition-all duration-300 group"
                    )}
                  >
                    <div className={cn(
                      "w-14 h-14 rounded-xl flex items-center justify-center text-2xl transition-all duration-300",
                      "bg-[#01a603]/20 text-[#b1ff8f]",
                      "group-hover:bg-[#01a603] group-hover:text-white"
                    )}>
                      <Icon />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white group-hover:text-[#01a603] transition-colors">
                        {method.label}
                      </h4>
                      <p className="text-gray-400 text-sm mt-1">{method.value}</p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Social links */}
            <div>
              <h5 className="text-sm font-mono-tech uppercase tracking-wider text-gray-500 mb-4">Connect with me</h5>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "w-12 h-12 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-center text-xl",
                        "hover:bg-[#01a603] hover:text-white hover:scale-110 transition-all duration-300",
                        "text-gray-400"
                      )}
                      aria-label={link.label}
                    >
                      <Icon />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-white/[0.02] backdrop-blur-sm border border-white/5 rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#01a603] to-[#b1ff8f]">Send a message</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">
                    Your name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="bg-black/50 border-white/10 focus:border-[#01a603] focus:ring-[#01a603]/20 h-12"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">
                    Email address
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="bg-black/50 border-white/10 focus:border-[#01a603] focus:ring-[#01a603]/20 h-12"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-400 mb-2">
                  Subject
                </label>
                <Input
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="What's this about?"
                  className="bg-black/50 border-white/10 focus:border-[#01a603] focus:ring-[#01a603]/20 h-12"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="bg-black/50 border-white/10 focus:border-[#01a603] focus:ring-[#01a603]/20 resize-none"
                />
              </div>

              <Button
                type="submit"
                className="w-full h-12 text-base font-semibold bg-gradient-to-r from-[#01a603] to-[#b1ff8f] hover:from-[#01a603]/80 hover:to-[#b1ff8f]/80 text-white border-0"
              >
                Send Message
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}