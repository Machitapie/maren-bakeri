"use client";

import AnimatedSection from "./AnimatedSection";

const schedule = [
  { day: "Mandag – Fredag", hours: "07:00 – 18:00" },
  { day: "Lørdag", hours: "08:00 – 16:00" },
  { day: "Søndag", hours: "09:00 – 15:00" },
];

export default function Hours() {
  return (
    <section className="py-24 md:py-32 bg-cream-dark relative overflow-hidden">
      {/* Decorative grain texture */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjMwMCIgaGVpZ2h0PSIzMDAiIGZpbHRlcj0idXJsKCNhKSIvPjwvc3ZnPg==')]" />

      <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
        <AnimatedSection>
          <p className="text-amber text-sm tracking-[0.3em] uppercase font-medium mb-3">
            Besøk Oss
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-brown mb-4">
            Åpningstider
          </h2>
          <div className="w-16 h-0.5 bg-amber mx-auto mb-12" />
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="bg-warm-white rounded-sm p-10 md:p-14 shadow-sm">
            <div className="space-y-6">
              {schedule.map((s, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center text-lg"
                >
                  <span className="text-brown font-medium">{s.day}</span>
                  <span className="text-warm-gray">{s.hours}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-8 border-t border-cream-dark">
              <p className="text-warm-gray text-sm">
                Stengt på helligdager. Følg oss på Instagram for oppdateringer.
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
