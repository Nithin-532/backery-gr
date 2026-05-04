import Link from "next/link";

const hours = [
  { day: "Montag – Freitag", time: "06:00 – 18:30" },
  { day: "Samstag", time: "06:00 – 14:00" },
  { day: "Sonntag", time: "07:00 – 12:00" },
];

const products = [
  { href: "/produkte?cat=brot", label: "Brot" },
  { href: "/produkte?cat=broetchen", label: "Brötchen" },
  { href: "/produkte?cat=kuchen", label: "Kuchen" },
  { href: "/produkte?cat=snacks", label: "Snacks & Gebäck" },
];

const company = [
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/leistungen", label: "Catering & Leistungen" },
  { href: "/kontakt", label: "Kontakt" },
  { href: "/impressum", label: "Impressum" },
  { href: "/datenschutz", label: "Datenschutzerklärung" },
];

export default function Footer() {
  return (
    <footer className="bg-[#3E2F23] text-[#FAF3E0]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <div className="font-heading text-2xl font-700 tracking-tight text-[#FAF3E0]">
                Bäckerei
              </div>
              <div className="text-[0.65rem] font-500 tracking-[0.25em] uppercase text-[#D4A373]">
                Hoffmann
              </div>
            </div>
            <p className="text-sm text-[#E8C99A] leading-relaxed mt-4 mb-6">
              Seit 1987 backen wir täglich mit Leidenschaft und Tradition.
              Handwerk, das man schmeckt.
            </p>
            <div className="text-sm text-[#E8C99A]">
              <p className="font-500 text-[#FAF3E0] mb-1">Adresse</p>
              <p>Bäckerstraße 12</p>
              <p>80331 München</p>
              <p className="mt-2">
                <a href="tel:+4989123456" className="hover:text-[#D4A373] transition-colors">
                  +49 89 123 456
                </a>
              </p>
              <p>
                <a href="mailto:info@baeckerei-hoffmann.de" className="hover:text-[#D4A373] transition-colors">
                  info@baeckerei-hoffmann.de
                </a>
              </p>
            </div>
          </div>

          {/* Öffnungszeiten */}
          <div>
            <h4 className="font-heading text-base font-600 text-[#FAF3E0] mb-5">
              Öffnungszeiten
            </h4>
            <ul className="space-y-3">
              {hours.map(({ day, time }) => (
                <li key={day} className="flex justify-between text-sm text-[#E8C99A] gap-4">
                  <span>{day}</span>
                  <span className="text-[#D4A373] font-500 whitespace-nowrap">{time}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-4 border-t border-[#6B4C3B]">
              <p className="text-xs text-[#E8C99A] opacity-70">
                Feiertage: Bitte aktuelle Aushänge beachten.
              </p>
            </div>
          </div>

          {/* Produkte */}
          <div>
            <h4 className="font-heading text-base font-600 text-[#FAF3E0] mb-5">
              Sortiment
            </h4>
            <ul className="space-y-2.5">
              {products.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-[#E8C99A] hover:text-[#D4A373] transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Unternehmen */}
          <div>
            <h4 className="font-heading text-base font-600 text-[#FAF3E0] mb-5">
              Unternehmen
            </h4>
            <ul className="space-y-2.5">
              {company.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-[#E8C99A] hover:text-[#D4A373] transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-[#6B4C3B] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8C99A] opacity-60">
          <p>© {new Date().getFullYear()} Bäckerei Hoffmann. Alle Rechte vorbehalten.</p>
          <div className="flex gap-4">
            <Link href="/impressum" className="hover:text-[#D4A373] transition-colors">Impressum</Link>
            <Link href="/datenschutz" className="hover:text-[#D4A373] transition-colors">Datenschutz</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
