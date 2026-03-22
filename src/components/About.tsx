"use client";

import AnimatedSection from "./AnimatedSection";

export default function About() {
  return (
    <section id="om-oss" className="py-24 md:py-32 bg-brown">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection direction="left">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1556217477-d325251ece38?w=800&q=80"
                alt="Baker kneading dough"
                className="w-full h-[500px] object-cover rounded-sm"
              />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 border-2 border-amber/30 rounded-sm hidden lg:block" />
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.2}>
            <p className="text-amber text-sm tracking-[0.3em] uppercase font-medium mb-3">
              Vår Historie
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-warm-white mb-8 leading-tight">
              Bakt med hjertet
              <br />
              siden 2016
            </h2>
            <div className="space-y-5 text-warm-white/70 leading-relaxed">
              <p>
                Det hele startet med en surdeigsstarter og en drøm. Maren
                Halvorsen vokste opp med duften av nybakt brød i bestemors kjøkken
                på Frogner, og visste allerede som liten at hun ville bli baker.
              </p>
              <p>
                Etter å ha perfeksjonert kunsten på bakerier i Paris og
                København, åpnet hun dørene til Maren Bakeri på Grünerløkka en
                kald novembermorgen i 2016. Med seg hadde hun oppskrifter fra tre
                generasjoner, og en overbevisning om at godt brød trenger tid,
                tålmodighet og de beste råvarene.
              </p>
              <p>
                I dag baker vi fortsatt alt for hånd, fra bunn av, hver eneste
                morgen. Melet er fra lokale møller, smøret er norsk, og
                surdeigsen vår — som vi kaller «Olga» etter bestemoren — er nå
                åtte år gammel.
              </p>
            </div>
            <div className="mt-10 flex gap-12">
              <div>
                <p className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-amber">
                  8+
                </p>
                <p className="text-warm-white/50 text-sm mt-1">
                  År med baking
                </p>
              </div>
              <div>
                <p className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-amber">
                  12k+
                </p>
                <p className="text-warm-white/50 text-sm mt-1">
                  Brød per måned
                </p>
              </div>
              <div>
                <p className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-amber">
                  100%
                </p>
                <p className="text-warm-white/50 text-sm mt-1">Håndlaget</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
