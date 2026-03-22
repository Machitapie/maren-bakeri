"use client";

import AnimatedSection from "./AnimatedSection";

const reviews = [
  {
    name: "Ingrid Solberg",
    text: "Surdeigen til Maren er rett og slett den beste i Oslo. Sprø skorpe, perfekt syrlig smak, og alltid nybakt. Vi handler her hver lørdag — det er blitt en familietradisjon.",
    role: "Stamkunde siden 2017",
  },
  {
    name: "Erik Nordby",
    text: "Kanelbollene her er i en helt egen liga. Myke, smørbakte og med akkurat passe med kanel. Jeg har prøvd bakerier over hele byen, men kommer alltid tilbake hit.",
    role: "Mathusiast og nabo",
  },
  {
    name: "Sofie Dahl",
    text: "Vi bestilte brød og kaker til bryllupet vårt herfra. Alt var perfekt — vakkert, deilig, og Maren var utrolig hyggelig å samarbeide med. Anbefales på det varmeste!",
    role: "Bryllupskunde",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-brown">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <p className="text-amber text-sm tracking-[0.3em] uppercase font-medium mb-3">
            Hva Kundene Sier
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-warm-white mb-4">
            Anmeldelser
          </h2>
          <div className="w-16 h-0.5 bg-amber mx-auto" />
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <AnimatedSection key={i} delay={i * 0.15}>
              <div className="bg-brown-light/40 rounded-sm p-8 md:p-10 border border-warm-white/5 hover:border-amber/20 transition-colors duration-500">
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, j) => (
                    <svg
                      key={j}
                      className="w-4 h-4 text-gold"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-warm-white/70 leading-relaxed mb-8 italic">
                  &ldquo;{r.text}&rdquo;
                </p>
                <div>
                  <p className="text-warm-white font-semibold">{r.name}</p>
                  <p className="text-warm-white/40 text-sm">{r.role}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
