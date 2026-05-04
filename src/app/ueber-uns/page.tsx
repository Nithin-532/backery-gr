import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";
import { premiumImages } from "@/lib/premiumImages";

const timeline = [
  {
    year: "1987",
    title: "Die Gruendung",
    text: "Karl Hoffmann senior eroeffnet eine kleine Backstube in Muenchen-Schwabing mit drei Brotsorten und einer Leidenschaft fuers Handwerk.",
  },
  {
    year: "1998",
    title: "Zweite Filiale",
    text: "Die Nachfrage waechst. Die zweite Baeckerei oeffnet in Muenchen-Haidhausen. Sohn Michael Hoffmann steigt ins Unternehmen ein.",
  },
  {
    year: "2008",
    title: "Auszeichnung",
    text: "Baeckerei Hoffmann erhaelt die Auszeichnung 'Beste Baeckerei Muenchens' vom Handwerksmagazin Genuss. Eine Bestaetigung fuer zwei Jahrzehnte harter Arbeit.",
  },
  {
    year: "2015",
    title: "Modernisierung",
    text: "Investition in neue Oefen und Kuehlung - aber die Rezepte bleiben dieselben. Jetzt mit Online-Bestellung und Catering-Service.",
  },
  {
    year: "2024",
    title: "Heute",
    text: "Drei Filialen, 40 Mitarbeitende und immer noch dieselbe Leidenschaft fuer echtes Brot aus echter Handwerksarbeit.",
  },
] as const;

const team = [
  {
    name: "Michael Hoffmann",
    role: "Geschaeftsfuehrer & Baeckermeister",
    image: premiumImages.about.teamMichael,
  },
  {
    name: "Anna Hoffmann",
    role: "Konditormeisterin",
    image: premiumImages.about.teamAnna,
  },
  {
    name: "Thomas Berger",
    role: "Leitender Baecker",
    image: premiumImages.about.teamThomas,
  },
] as const;

export default function UeberUnsSeite() {
  return (
    <>
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#3E2F23] to-[#5C3D2A] relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{ backgroundImage: "radial-gradient(circle at 80% 20%, #D4A373 0%, transparent 50%)" }}
        />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <p className="section-label mb-3" style={{ color: "#D4A373" }}>
              Seit 1987
            </p>
            <h1 className="font-heading text-5xl lg:text-6xl font-600 text-[#FAF3E0] leading-tight max-w-2xl">
              Handwerk mit Geschichte
            </h1>
            <p className="text-[#E8C99A] text-lg mt-4 max-w-xl leading-relaxed">
              Wir sind keine Kette. Wir sind eine Familie - und das schmeckt man.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="left">
              <div className="relative">
                <div className="aspect-[3/4] relative overflow-hidden">
                  <Image
                    src={premiumImages.about.story}
                    alt="Backstube mit frischen Broten und Team"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-[#2A1F16]/48" />
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{ backgroundImage: "radial-gradient(circle at 40% 60%, #D4A373 0%, transparent 55%)" }}
                  />
                  <div className="absolute inset-0 flex items-end p-8">
                    <div className="text-[#FAF3E0] opacity-70">
                      <div className="font-heading text-5xl font-600">Seit</div>
                      <div className="font-heading text-7xl font-700">1987</div>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-full h-full border border-[#D4A373] -z-10" />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.1}>
              <div>
                <p className="section-label mb-4">Unsere Geschichte</p>
                <h2 className="font-heading text-3xl lg:text-4xl font-600 text-[#3E2F23] leading-tight mb-4">
                  Drei Generationen.
                  <br />
                  Eine Leidenschaft.
                </h2>
                <div className="divider-line mb-6" />
                <div className="space-y-4 text-[#6B4C3B] leading-[1.85]">
                  <p>
                    Karl Hoffmann senior oeffnete 1987 seine erste Backstube mit dem Glauben,
                    dass echtes Brot Zeit braucht. Keine Fertigmischungen, keine Abkuerzungen -
                    nur Mehl, Wasser, Sauerteig und 48 Stunden Geduld.
                  </p>
                  <p>
                    Heute fuehrt Sohn Michael das Unternehmen mit seiner Frau Anna weiter.
                    Die Rezepte sind die gleichen. Die Backstube ist groesser. Die Leidenschaft
                    ist dieselbe.
                  </p>
                  <p>
                    Wir glauben daran, dass gutes Brot keine Erklaerung braucht.
                    Es spricht fuer sich selbst - beim ersten Biss.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#FAF3E0]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <ScrollReveal className="text-center mb-16">
            <p className="section-label mb-3">Unser Weg</p>
            <h2 className="font-heading text-4xl font-600 text-[#3E2F23]">Meilensteine</h2>
          </ScrollReveal>

          <div className="relative">
            <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-[#D4A373] opacity-30 -translate-x-1/2" />
            <div className="space-y-12">
              {timeline.map((item, i) => (
                <ScrollReveal key={item.year} delay={i * 0.08}>
                  <div className={`flex gap-8 items-start ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
                    <div className="flex-1 hidden lg:block" />
                    <div className="flex-shrink-0 w-16 h-16 rounded-full bg-[#3E2F23] flex items-center justify-center z-10 relative">
                      <span className="text-[#D4A373] text-xs font-600 text-center leading-tight">{item.year}</span>
                    </div>
                    <div className="flex-1 bg-white p-6 border border-[#F5E9DC]">
                      <h3 className="font-heading text-xl font-600 text-[#3E2F23] mb-2">{item.title}</h3>
                      <p className="text-sm text-[#6B4C3B] leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal className="text-center mb-14">
            <p className="section-label mb-3">Hinter dem Handwerk</p>
            <h2 className="font-heading text-4xl font-600 text-[#3E2F23]">Unser Team</h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {team.map((member, i) => (
              <ScrollReveal key={member.name} delay={i * 0.1}>
                <div className="text-center group">
                  <div className="w-32 h-32 rounded-full mx-auto mb-4 overflow-hidden relative">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      sizes="128px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="font-heading text-lg font-600 text-[#3E2F23]">{member.name}</h3>
                  <p className="text-sm text-[#D4A373] mt-1">{member.role}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F5E9DC]">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="font-heading text-3xl font-600 text-[#3E2F23] mb-4">Besuchen Sie uns</h2>
            <p className="text-[#6B4C3B] mb-8 leading-relaxed">
              Erleben Sie unsere Baeckerei persoenlich. Wir freuen uns auf Sie.
            </p>
            <Link href="/kontakt" className="btn-primary">
              Kontakt aufnehmen
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

