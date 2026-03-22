"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="hjem" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background image with parallax-like overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1920&q=80"
          alt="Freshly baked bread"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brown/70 via-brown/50 to-brown/80" />
      </div>

      {/* Warm light overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-amber/10 via-transparent to-gold/10" />

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-amber-light text-sm md:text-base tracking-[0.3em] uppercase mb-4 font-medium"
          >
            Håndverksbakeri i Oslo
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="font-[family-name:var(--font-playfair)] text-5xl md:text-7xl lg:text-8xl font-bold text-warm-white mb-6 leading-[1.1]"
          >
            Maren Bakeri
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-warm-white/80 text-lg md:text-xl lg:text-2xl font-light mb-10 max-w-2xl mx-auto"
          >
            Nybakt med kjærlighet, hver eneste morgen
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="#meny"
              className="inline-block bg-amber hover:bg-amber-dark text-white px-8 py-4 text-sm tracking-[0.15em] uppercase font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg rounded-sm"
            >
              Se Vår Meny
            </a>
            <a
              href="#om-oss"
              className="inline-block border-2 border-warm-white/40 hover:border-warm-white/80 text-warm-white px-8 py-4 text-sm tracking-[0.15em] uppercase font-semibold transition-all duration-300 hover:bg-warm-white/10 rounded-sm"
            >
              Vår Historie
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-warm-white/40 rounded-full flex items-start justify-center pt-2"
        >
          <div className="w-1.5 h-1.5 bg-warm-white/60 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
