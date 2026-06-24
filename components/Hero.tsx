"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import AnimatedSection from "./AnimatedSection";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/translations";

export default function Hero() {
  const { language } = useLanguage();
  const t = translations[language].hero;
  return (
    <section className="pt-24 pb-12 px-4 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8 min-h-screen">
      <div className="flex-1 text-center md:text-left">
        <AnimatedSection direction="left">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white">
            Hi, I&apos;m <span className="text-pink-200">Safa</span>
          </h1>
          <p className="text-xl text-white/90 mt-2">
            Full Stack Developer &amp; Data Analyst
          </p>
          <p className="mt-4 text-white/80 max-w-lg">
            Information Systems &amp; Data Science Engineer with hands‑on
            experience in building secure APIs, microservices, and dynamic
            frontends.
          </p>
          <div className="mt-6 flex gap-4 justify-center md:justify-start">
            <a
              href="mailto:safabelhadjromdhane@gmail.com"
              className="px-6 py-2 bg-white text-purple-700 rounded-full font-semibold hover:shadow-lg transition"
            >
              Contact
            </a>
            <a
              href="https://github.com/safabelhadjromdhane"
              target="_blank"
              className="px-6 py-2 border border-white text-white rounded-full font-semibold hover:bg-white/10 transition"
            >
              GitHub
            </a>
          </div>
        </AnimatedSection>
      </div>
      <AnimatedSection direction="right" delay={0.2}>
        <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-white shadow-xl">
          <Image
            src="/profile.jpg" // add your photo in public/
            alt="Safa"
            fill
            className="object-cover"
          />
        </div>
      </AnimatedSection>
    </section>
  );
}
