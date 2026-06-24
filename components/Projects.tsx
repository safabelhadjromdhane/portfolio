"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const projects = [
  {
    title: "Cheese Classification – ML",
    description:
      "Unsupervised clustering (K-Means, hierarchical) on cheese physicochemical data.",
    tech: "Python, Scikit-learn, Pandas",
    link: "https://github.com/safa-belhadj-romdhane/cheese-classification",
  },
  {
    title: "Web Scraping & Competitive Intel",
    description:
      "Extracted company data from Peppers/Infonet using BeautifulSoup/Selenium.",
    tech: "Python, Selenium, BeautifulSoup, Excel",
    link: "https://github.com/safa-belhadj-romdhane/web-scraping",
  },
  // Add more projects
];

export default function Projects() {
  const [[page, direction], setPage] = useState([0, 0]);
  const dragRef = useRef<HTMLDivElement>(null);

  const paginate = (newDirection: number) => {
    const newIndex = (page + newDirection + projects.length) % projects.length;
    setPage([newIndex, newDirection]);
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const onDragEnd = (
    e: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    const swipe = swipePower(info.offset.x, info.velocity.x);
    if (swipe < -swipeConfidenceThreshold) {
      paginate(1);
    } else if (swipe > swipeConfidenceThreshold) {
      paginate(-1);
    }
  };

  return (
    <section id="projects" className="py-16 px-4 max-w-4xl mx-auto">
      <AnimatedSection>
        <h2 className="text-3xl font-bold text-white mb-8">Projects</h2>
      </AnimatedSection>

      <div className="relative overflow-hidden rounded-xl bg-white/10 backdrop-blur-sm p-6">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={page}
            custom={direction}
            ref={dragRef}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={1}
            onDragEnd={onDragEnd}
            initial={{ opacity: 0, x: direction > 0 ? 300 : -300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction > 0 ? -300 : 300 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="text-white text-center py-8"
          >
            <h3 className="text-2xl font-bold">{projects[page].title}</h3>
            <p className="mt-4 text-white/90">{projects[page].description}</p>
            <p className="mt-2 text-pink-200">{projects[page].tech}</p>
            <a
              href={projects[page].link}
              target="_blank"
              className="inline-block mt-4 px-4 py-2 bg-white/20 rounded-full hover:bg-white/30 transition"
            >
              View on GitHub →
            </a>
          </motion.div>
        </AnimatePresence>

        {/* Navigation arrows */}
        <button
          onClick={() => paginate(-1)}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/20 p-2 rounded-full hover:bg-white/30"
        >
          ◀
        </button>
        <button
          onClick={() => paginate(1)}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/20 p-2 rounded-full hover:bg-white/30"
        >
          ▶
        </button>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-4">
          {projects.map((_, i) => (
            <button
              key={i}
              onClick={() => setPage([i, i > page ? 1 : -1])}
              className={`w-3 h-3 rounded-full transition-colors ${
                i === page ? "bg-white" : "bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
