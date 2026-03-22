"use client";

export default function Footer() {
  return (
    <footer className="bg-brown py-16 border-t border-warm-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-warm-white mb-4">
              Maren Bakeri
            </h3>
            <p className="text-warm-white/50 text-sm leading-relaxed">
              Håndverksbakeri på Grünerløkka.
              <br />
              Nybakt brød og bakst siden 2016.
            </p>
          </div>

          <div>
            <h4 className="text-warm-white font-semibold text-sm uppercase tracking-wider mb-4">
              Hurtiglenker
            </h4>
            <div className="space-y-3">
              {[
                { href: "#hjem", label: "Hjem" },
                { href: "#meny", label: "Meny" },
                { href: "#om-oss", label: "Om Oss" },
                { href: "#galleri", label: "Galleri" },
                { href: "#kontakt", label: "Kontakt" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-warm-white/50 text-sm hover:text-amber transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-warm-white font-semibold text-sm uppercase tracking-wider mb-4">
              Følg Oss
            </h4>
            <div className="flex gap-4">
              {["Instagram", "Facebook"].map((social) => (
                <span
                  key={social}
                  className="text-warm-white/50 text-sm hover:text-amber transition-colors duration-300 cursor-pointer"
                >
                  {social}
                </span>
              ))}
            </div>
            <div className="mt-6">
              <p className="text-warm-white/50 text-sm">
                hei@marenbakeri.no
                <br />
                +47 22 38 41 90
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-warm-white/10 pt-8 text-center">
          <p className="text-warm-white/30 text-sm">
            &copy; {new Date().getFullYear()} Maren Bakeri. Alle rettigheter
            reservert.
          </p>
        </div>
      </div>
    </footer>
  );
}
