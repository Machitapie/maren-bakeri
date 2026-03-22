"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const images = [
  {
    src: "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=600&q=80",
    alt: "Bakery interior",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1630674195934-575b0bd8cee1?w=600&q=80",
    alt: "Fresh sourdough loaves",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=80",
    alt: "Cinnamon rolls closeup",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1771498326035-c148ca1511de?w=600&q=80",
    alt: "Pastry display",
    span: "md:col-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?w=600&q=80",
    alt: "Baker at work",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=600&q=80",
    alt: "Bread on shelf",
    span: "",
  },
];

export default function Gallery() {
  return (
    <section id="galleri" className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <p className="text-amber text-sm tracking-[0.3em] uppercase font-medium mb-3">
            Fra Bakeriet
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-brown mb-4">
            Galleri
          </h2>
          <div className="w-16 h-0.5 bg-amber mx-auto" />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <AnimatedSection
              key={i}
              delay={i * 0.08}
              className={`${img.span}`}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
                className="relative h-64 md:h-full min-h-[250px] overflow-hidden rounded-sm group cursor-pointer"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-brown/0 group-hover:bg-brown/30 transition-colors duration-500" />
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
