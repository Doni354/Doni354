"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, MessageSquare } from "lucide-react";
import { SOCIAL_LINKS } from "@/data/portfolio";
import { scrollToSection } from "@/components/shell/SmoothScrollProvider";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface ContactFinaleProps {
  onOpenCV?: () => void;
}

const EXPO_EASE = [0.16, 1, 0.3, 1] as const;

const AVAILABILITY_ITEMS = [
  "OPEN FOR FREELANCE BUILDS",
  "SOFTWARE ENGINEERING INTERNSHIPS",
  "IOT TELEMETRY SYSTEMS",
  "BACKEND & SCALABLE APIS",
  "SURABAYA · REMOTE WORLDWIDE",
];

export function ContactFinale({ onOpenCV }: ContactFinaleProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("");
  const [body, setBody] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("doni.smpn1@gmail.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = "mailto:doni.smpn1@gmail.com";
    }
  };

  const launchWhatsApp = () => {
    const text = `Halo Doni, saya ${name || "pengunjung portfolio"}.\nTopik: ${
      topic || "Kolaborasi / Project"
    }\n\n${body || "Saya tertarik berdiskusi lebih lanjut."}`;
    window.open(
      `https://wa.me/6289683322400?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const launchEmail = () => {
    const subject = encodeURIComponent(topic || "Portfolio Inquiry — Doni354");
    const mailBody = encodeURIComponent(
      `Hi Aidil (Doni),\n\nName: ${name || "—"}\n\n${body || "I'd love to discuss a project or opportunity."}`
    );
    window.location.href = `mailto:doni.smpn1@gmail.com?subject=${subject}&body=${mailBody}`;
  };

  return (
    <section
      id="contact"
      data-surface="signal"
      className="relative bg-[#00e5a0] text-[#080a0d] overflow-hidden"
    >
      {/* Top Index Bar */}
      <div className="h-10 border-b border-[#080a0d]/20 px-5 sm:px-8 lg:px-10 flex items-center justify-between font-mono text-[11px] tracking-[0.14em] uppercase">
        <div className="flex items-center gap-3 font-bold">
          <span>06</span>
          <span className="opacity-45">/</span>
          <span>INITIATE CONTACT</span>
        </div>
        <span className="hidden sm:inline opacity-70">OPEN FOR PROJECTS &amp; INTERNSHIPS</span>
      </div>

      {/* Kinetic Availability Ticker Ribbon */}
      <div className="marquee-pause border-b border-[#080a0d]/20 bg-[#080a0d] text-[#00e5a0] py-2.5 overflow-hidden select-none">
        <div className="animate-marquee-left font-mono text-[11px] font-bold tracking-[0.18em] uppercase">
          {[...AVAILABILITY_ITEMS, ...AVAILABILITY_ITEMS].map((item, idx) => (
            <span key={idx} className="whitespace-nowrap pr-8 inline-flex items-center gap-8">
              <span>{item}</span>
              <span className="inline-block w-1.5 h-1.5 bg-[#00e5a0]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      {/* Giant Kinetic Closing Headline with Scroll-Triggered Blade-Mask Reveal */}
      <div className="px-5 sm:px-8 lg:px-10 pt-14 sm:pt-20 pb-10 relative">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: EXPO_EASE }}
          className="flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] uppercase font-semibold mb-4"
        >
          <span className="cad-tick text-[#080a0d]" aria-hidden="true" />
          <span>READY TO SHIP // SURABAYA, INDONESIA</span>
        </motion.div>

        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="font-display font-black uppercase tracking-[-0.05em] leading-[0.86] text-[clamp(2.8rem,8.4vw,7.8rem)]"
        >
          <span className="block overflow-hidden">
            <motion.span
              variants={{
                hidden: { y: "108%" },
                visible: { y: "0%", transition: { duration: 0.78, ease: EXPO_EASE } },
              }}
              className="block"
            >
              LET&apos;S BUILD
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              variants={{
                hidden: { y: "108%" },
                visible: { y: "0%", transition: { duration: 0.78, delay: 0.1, ease: EXPO_EASE } },
              }}
              className="block"
            >
              SOMETHING <span className="font-serif italic font-normal lowercase">solid.</span>
            </motion.span>
          </span>
        </motion.h2>

        {/* Animated Draw-Rule Hairline */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.85, ease: EXPO_EASE }}
          className="origin-left absolute bottom-0 left-0 right-0 h-px bg-[#080a0d]/25"
        />
      </div>

      {/* 2-Column Direct Channels & Quick Dispatch Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#080a0d]/20">
        {/* Direct Channels */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EXPO_EASE }}
          className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#080a0d]/20 divide-y divide-[#080a0d]/20"
        >
          <div className="p-6 sm:p-8 flex items-center justify-between gap-4 hover:bg-[#080a0d]/[0.04] transition-colors">
            <div>
              <div className="font-mono text-[10px] tracking-[0.16em] uppercase opacity-65">
                EMAIL DIRECT
              </div>
              <div className="font-mono text-base sm:text-lg font-bold mt-1">
                doni.smpn1@gmail.com
              </div>
            </div>
            <MagneticButton
              onClick={handleCopyEmail}
              cursorMode="copy"
              className="px-4 py-2.5 bg-[#080a0d] text-[#f2f1ee] hover:bg-[#f2f1ee] hover:text-[#080a0d] transition-colors font-mono text-[11px] font-bold tracking-[0.12em] uppercase flex items-center gap-2 cursor-pointer shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "COPIED" : "COPY"}</span>
            </MagneticButton>
          </div>

          <div className="p-6 sm:p-8 flex items-center justify-between gap-4 hover:bg-[#080a0d]/[0.04] transition-colors">
            <div>
              <div className="font-mono text-[10px] tracking-[0.16em] uppercase opacity-65">
                WHATSAPP
              </div>
              <div className="font-mono text-base sm:text-lg font-bold mt-1">
                +62 896-8332-2400
              </div>
            </div>
            <a
              href="https://wa.me/6289683322400?text=Halo%20Doni,%20saya%20melihat%20portfolio%20Anda"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="external"
              className="group px-4 py-2.5 border border-[#080a0d] hover:bg-[#080a0d] hover:text-[#f2f1ee] transition-colors font-mono text-[11px] font-bold tracking-[0.12em] uppercase flex items-center gap-2 shrink-0"
            >
              <span>CHAT</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <div className="grid grid-cols-2 divide-x divide-[#080a0d]/20">
            {SOCIAL_LINKS.slice(0, 4).map((item) => (
              <a
                key={item.name}
                href={item.href}
                target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={item.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                data-cursor="external"
                className="group p-5 hover:bg-[#080a0d] hover:text-[#f2f1ee] transition-colors flex items-center justify-between font-mono text-xs font-bold uppercase tracking-[0.12em] border-b border-[#080a0d]/20 last:border-b-0"
              >
                <span>{item.name}</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Quick Compose Dispatch */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.1, ease: EXPO_EASE }}
          className="lg:col-span-7 p-6 sm:p-8 lg:p-10"
        >
          <div className="font-mono text-[11px] tracking-[0.16em] uppercase font-bold mb-5">
            QUICK DISPATCH // SEND VIA WHATSAPP OR EMAIL
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-[10px] tracking-[0.14em] uppercase font-bold mb-1.5"
              >
                YOUR NAME
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Budi Santoso"
                className="w-full px-3.5 py-3 bg-transparent border border-[#080a0d]/45 focus:border-[#080a0d] focus:bg-[#080a0d]/[0.04] focus:outline-none placeholder:text-[#080a0d]/45 text-sm font-medium transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-topic"
                className="block font-mono text-[10px] tracking-[0.14em] uppercase font-bold mb-1.5"
              >
                TOPIC
              </label>
              <input
                id="contact-topic"
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. Web Project / IoT / Internship"
                className="w-full px-3.5 py-3 bg-transparent border border-[#080a0d]/45 focus:border-[#080a0d] focus:bg-[#080a0d]/[0.04] focus:outline-none placeholder:text-[#080a0d]/45 text-sm font-medium transition-colors"
              />
            </div>
          </div>

          <div className="mt-4">
            <label
              htmlFor="contact-body"
              className="block font-mono text-[10px] tracking-[0.14em] uppercase font-bold mb-1.5"
            >
              MESSAGE
            </label>
            <textarea
              id="contact-body"
              rows={3}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Share a brief overview of your project, scope, or timeline..."
              className="w-full px-3.5 py-3 bg-transparent border border-[#080a0d]/45 focus:border-[#080a0d] focus:bg-[#080a0d]/[0.04] focus:outline-none placeholder:text-[#080a0d]/45 text-sm font-medium resize-y transition-colors"
            />
          </div>

          <div className="mt-5 flex flex-wrap items-stretch border border-[#080a0d] w-fit">
            <MagneticButton
              onClick={launchWhatsApp}
              cursorMode="external"
              className="px-6 py-3.5 bg-[#080a0d] text-[#f2f1ee] hover:bg-[#f2f1ee] hover:text-[#080a0d] transition-colors font-mono text-xs font-bold tracking-[0.12em] uppercase flex items-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Send via WhatsApp</span>
            </MagneticButton>
            <MagneticButton
              onClick={launchEmail}
              cursorMode="external"
              className="px-6 py-3.5 border-l border-[#080a0d] hover:bg-[#080a0d] hover:text-[#f2f1ee] transition-colors font-mono text-xs font-bold tracking-[0.12em] uppercase flex items-center gap-2 cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Send via Email</span>
            </MagneticButton>
          </div>
        </motion.div>
      </div>

      {/* Architectural Footer */}
      <footer className="px-5 sm:px-8 lg:px-10 py-5 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-[0.12em] uppercase">
        <span>© {new Date().getFullYear()} AIDIL FITRAH ROMADHONI — DONI354</span>
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={onOpenCV}
            data-cursor="inspect"
            className="hover:underline font-bold uppercase cursor-pointer"
          >
            PREVIEW CV
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("hero")}
            className="flex items-center gap-1.5 font-bold hover:underline cursor-pointer"
          >
            <span>TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </footer>
    </section>
  );
}
