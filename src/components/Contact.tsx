"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="kontakt" className="py-24 md:py-32 bg-cream-dark">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <p className="text-amber text-sm tracking-[0.3em] uppercase font-medium mb-3">
            Ta Kontakt
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-brown mb-4">
            Kontakt Oss
          </h2>
          <div className="w-16 h-0.5 bg-amber mx-auto" />
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Info */}
          <AnimatedSection direction="left" delay={0.1}>
            <div className="space-y-8">
              <div>
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-semibold text-brown mb-6">
                  Finn Oss
                </h3>
                <div className="space-y-5">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-amber/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg
                        className="w-5 h-5 text-amber"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-brown">Adresse</p>
                      <p className="text-warm-gray">
                        Thorvald Meyers gate 42
                        <br />
                        0555 Oslo
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-amber/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg
                        className="w-5 h-5 text-amber"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-brown">Telefon</p>
                      <p className="text-warm-gray">+47 22 38 41 90</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-amber/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg
                        className="w-5 h-5 text-amber"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-brown">E-post</p>
                      <p className="text-warm-gray">hei@marenbakeri.no</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map placeholder */}
              <div className="w-full h-64 bg-cream rounded-sm overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2000.0!2d10.7590!3d59.9225!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTnCsDU1JzIxLjAiTiAxMMKwNDUnMzIuNCJF!5e0!3m2!1sno!2sno!4v1600000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Kart til Maren Bakeri"
                />
              </div>
            </div>
          </AnimatedSection>

          {/* Form */}
          <AnimatedSection direction="right" delay={0.2}>
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-warm-white rounded-sm p-10 md:p-14 text-center h-full flex flex-col items-center justify-center"
              >
                <div className="w-16 h-16 bg-amber/10 rounded-full flex items-center justify-center mb-6">
                  <svg
                    className="w-8 h-8 text-amber"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-semibold text-brown mb-3">
                  Takk for din melding!
                </h3>
                <p className="text-warm-gray">
                  Vi svarer deg så snart vi kan.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="bg-warm-white rounded-sm p-10 md:p-14 shadow-sm"
              >
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-semibold text-brown mb-8">
                  Send Oss en Melding
                </h3>
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-brown mb-2">
                      Navn
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 bg-cream border border-cream-dark rounded-sm text-brown focus:outline-none focus:border-amber transition-colors"
                      placeholder="Ditt navn"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brown mb-2">
                      E-post
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 bg-cream border border-cream-dark rounded-sm text-brown focus:outline-none focus:border-amber transition-colors"
                      placeholder="din@epost.no"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brown mb-2">
                      Melding
                    </label>
                    <textarea
                      required
                      rows={5}
                      className="w-full px-4 py-3 bg-cream border border-cream-dark rounded-sm text-brown focus:outline-none focus:border-amber transition-colors resize-none"
                      placeholder="Hva kan vi hjelpe deg med?"
                    />
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-amber hover:bg-amber-dark text-white px-8 py-4 text-sm tracking-[0.15em] uppercase font-semibold transition-colors duration-300 rounded-sm"
                  >
                    Send Melding
                  </motion.button>
                </div>
              </form>
            )}
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
