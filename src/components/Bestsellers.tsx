"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const items = [
  {
    name: "Surdeig",
    desc: "Langtidshevet med vår egen surdeigsstarter. Sprø skorpe, luftig kjerne.",
    price: "69 kr",
    image:
      "https://images.unsplash.com/photo-1597604391235-a7429b4b350c?w=600&q=80",
  },
  {
    name: "Kanelbolle",
    desc: "Myke, smørbakte og rause med ekte Ceylon-kanel. Vår signatur.",
    price: "45 kr",
    image:
      "https://images.unsplash.com/photo-1694632288834-17d86b340745?w=600&q=80",
  },
  {
    name: "Croissant",
    desc: "Smørbakt i 48 timer. Flakete, gyllen, og nesten uforsvarlig god.",
    price: "42 kr",
    image:
      "https://images.unsplash.com/photo-1623334044303-241021148842?w=600&q=80",
  },
  {
    name: "Kardemommebolle",
    desc: "Fylt med nymalt kardemomme og toppet med perlesukker.",
    price: "45 kr",
    image:
      "https://images.unsplash.com/photo-1764608871512-f8909f6bbbcd?w=600&q=80",
  },
  {
    name: "Rugbrød",
    desc: "Saftig og mørkt, bakt med grovt rugmel og solsikkefrø.",
    price: "59 kr",
    image:
      "https://images.unsplash.com/photo-1598373182133-52452f7691ef?w=600&q=80",
  },
  {
    name: "Mandelkake",
    desc: "Saftig kake med mandler fra Sicilia, lett dryss av melis.",
    price: "55 kr",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80",
  },
];

export default function Bestsellers() {
  return (
    <section id="meny" className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <p className="text-amber text-sm tracking-[0.3em] uppercase font-medium mb-3">
            Våre Favoritter
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-brown mb-4">
            Bestselgere
          </h2>
          <div className="w-16 h-0.5 bg-amber mx-auto" />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, i) => (
            <AnimatedSection key={item.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="group bg-warm-white rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brown/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-4 right-4 bg-amber text-white text-sm font-bold px-3 py-1 rounded-sm">
                    {item.price}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-[family-name:var(--font-playfair)] text-xl font-semibold text-brown mb-2">
                    {item.name}
                  </h3>
                  <p className="text-warm-gray text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
