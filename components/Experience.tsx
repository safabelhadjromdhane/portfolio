"use client";
import AnimatedSection from "./AnimatedSection";
import { motion } from "framer-motion";

const experiences = [
  {
    title: "Full Stack Web Developer",
    company: "Sybernetys",
    period: "Feb 2024 – Jun 2024",
    description:
      "Built 100+ UI screens with Next.js/Tailwind, integrated REST APIs with JWT/RBAC.",
  },
  // Add all from CV...
];

export default function Experience() {
  return (
    <section id="experience" className="py-16 px-4 max-w-4xl mx-auto">
      <AnimatedSection>
        <h2 className="text-3xl font-bold text-white mb-8">Experience</h2>
      </AnimatedSection>
      <div className="space-y-6">
        {experiences.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className="bg-white/10 backdrop-blur-sm p-6 rounded-xl shadow-lg text-white"
          >
            <h3 className="text-xl font-semibold">{exp.title}</h3>
            <p className="text-pink-200">
              {exp.company} · {exp.period}
            </p>
            <p className="mt-2 text-white/90">{exp.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
