"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import { premiumImages } from "@/lib/premiumImages";

const featuredProducts = [
  {
    id: 1,
    name: "Sauerteigbrot",
    desc: "Rustikale Kruste, luftige Krume - nach 48 Stunden Teigreife.",
    tag: "Brot",
    image: premiumImages.home.featured.sourdough,
  },
  {
    id: 2,
    name: "Croissant",
    desc: "72 Schichten buttrigen Plunderteigs, taeglich frisch laminiert.",
    tag: "Gebaeck",
    image: premiumImages.home.featured.croissant,
  },
  {
    id: 3,
    name: "Bienenstich",
    desc: "Klassiker mit Honig-Mandelkruste und samtiger Vanillecreme.",
    tag: "Kuchen",
    image: premiumImages.home.featured.bienenstich,
  },
  {
    id: 4,
    name: "Laugenbrezel",
    desc: "Knusprig, salzig, goldbraun - die perfekte Brezel seit 1987.",
    tag: "Snack",
    image: premiumImages.home.featured.brezel,
  },
  {
    id: 5,
    name: "Vollkornbrot",
    desc: "Gesunde Energie: Fuenfkornmischung mit Sonnenblumenkernen.",
    tag: "Brot",
    image: premiumImages.home.featured.wholegrain,
  },
  {
    id: 6,
    name: "Schwarzwaelder",
    desc: "Kirschtorte nach Originalrezept - ueppig mit Kirschwasser.",
    tag: "Kuchen",
    image: premiumImages.home.featured.blackForest,
  },
] as const;

const values = [
  {
    icon: "?",
    title: "Qualitaet",
    desc: "Nur ausgewaehlte Zutaten aus regionalen Betrieben. Kein Kompromiss beim Geschmack.",
  },
  {
    icon: "?",
    title: "Tradition",
    desc: "Rezepte, die seit Generationen weitergegeben werden. Handwerk, das verbindet.",
  },
  {
    icon: "?",
    title: "Regionalitaet",
    desc: "Mehl aus bayrischen Muehlen, Eier vom Bauernhof nebenan. Frisch und lokal.",
  },
] as const;

const dailyItems = [
  { emoji: "??", name: "Croissant" },
  { emoji: "??", name: "Sauerteig" },
  { emoji: "??", name: "Brezel" },
  { emoji: "??", name: "Bienenstich" },
  { emoji: "??", name: "Baguette" },
  { emoji: "??", name: "Mohnkuchen" },
] as const;

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  return (
    <section ref={ref} className="relative h-screen min-h-[640px] overflow-hidden flex items-center">
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <Image
          src={premiumImages.home.hero}
          alt="Frisch gebackene Brote in warmer Baeckerei-Atmosphaere"
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#1C140F]/72" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(255,255,255,0.05) 2px,rgba(255,255,255,0.05) 4px)",
          }}
        />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-[#D4A373] opacity-10 blur-[100px]" />
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 rounded-full bg-[#C49A6C] opacity-10 blur-[80px]" />
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/5 to-transparent z-10" />

      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="section-label" style={{ color: "#D4A373" }}>
              Seit 1987 · Muenchen
            </span>
            <div className="w-8 h-px bg-[#D4A373]" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading text-5xl sm:text-6xl lg:text-7xl font-600 text-[#FAF3E0] leading-[1.08] mb-6"
          >
            Traditionelles
            <br />
            Handwerk.
            <br />
            <em className="text-[#D4A373] not-italic">Neu gedacht.</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="text-[#E8C99A] text-lg leading-relaxed mb-10 max-w-lg"
          >
            Taeglich frisch gebacken mit Liebe zum Handwerk. Zutaten aus der
            Region, Rezepte aus der Familie - das ist Baeckerei Hoffmann.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-wrap gap-4"
          >
            <Link href="/produkte" className="btn-outline">
              Sortiment entdecken
            </Link>
            <Link href="/leistungen" className="btn-golden">
              Catering anfragen
            </Link>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-[0.65rem] tracking-[0.25em] uppercase text-[#D4A373]">Entdecken</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-[#D4A373] to-transparent"
        />
      </motion.div>
    </section>
  );
}

function DailyStrip() {
  return (
    <section className="bg-[#3E2F23] py-4 overflow-hidden">
      <div className="flex items-center gap-2 mb-1 px-6">
        <span className="text-[#D4A373] text-xs font-600 tracking-[0.2em] uppercase">Heute frisch gebacken</span>
        <div className="flex-1 h-px bg-[#6B4C3B]" />
      </div>
      <div className="flex gap-8 px-6 overflow-x-auto py-2" style={{ scrollbarWidth: "none" }}>
        {dailyItems.map((item) => (
          <div key={item.name} className="flex items-center gap-2 whitespace-nowrap text-[#E8C99A] text-sm">
            <span className="text-base">{item.emoji}</span>
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProductsSection() {
  return (
    <section className="py-24 lg:py-32 bg-white" id="produkte">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-6">
            <div>
              <p className="section-label mb-3">Handwerk auf dem Teller</p>
              <h2 className="font-heading text-4xl lg:text-5xl font-600 text-[#3E2F23] leading-tight">Unsere Highlights</h2>
            </div>
            <Link
              href="/produkte"
              className="text-sm font-500 tracking-widest uppercase text-[#D4A373] hover:text-[#3E2F23] transition-colors flex items-center gap-2 group"
            >
              Alle Produkte
              <span className="transition-transform group-hover:translate-x-1">?</span>
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product, i) => (
            <ScrollReveal key={product.id} delay={i * 0.08} direction="up">
              <Link href="/produkte">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="group cursor-pointer overflow-hidden bg-[#FAF3E0] border border-[#F5E9DC]"
                >
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-black/5" />
                    <div className="absolute top-4 left-4">
                      <span className="text-[0.65rem] font-600 tracking-[0.2em] uppercase bg-white/20 text-white px-2.5 py-1 backdrop-blur-sm">
                        {product.tag}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-xl font-600 text-[#3E2F23] mb-2 group-hover:text-[#D4A373] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-[#6B4C3B] leading-relaxed">{product.desc}</p>
                  </div>
                </motion.div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ValuesSection() {
  return (
    <section className="py-24 bg-[#FAF3E0]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <p className="section-label mb-3">Was uns ausmacht</p>
          <h2 className="font-heading text-4xl lg:text-5xl font-600 text-[#3E2F23]">Unsere Werte</h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <ScrollReveal key={v.title} delay={i * 0.12} direction="up">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className="bg-white p-10 text-center border border-[#F5E9DC] group"
              >
                <div className="text-3xl text-[#D4A373] mb-5 group-hover:scale-110 transition-transform duration-300">{v.icon}</div>
                <div className="divider-line mx-auto mb-5" />
                <h3 className="font-heading text-2xl font-600 text-[#3E2F23] mb-3">{v.title}</h3>
                <p className="text-sm text-[#6B4C3B] leading-relaxed">{v.desc}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function StorySection() {
  return (
    <section className="py-24 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal direction="left">
            <div className="relative aspect-[4/5] max-w-md mx-auto lg:mx-0 overflow-hidden">
              <Image
                src={premiumImages.home.story}
                alt="Baeckerei-Team bei der Handarbeit"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[#2A1F16]/45" />
              <div
                className="absolute inset-0 opacity-35"
                style={{ backgroundImage: "radial-gradient(circle at 30% 70%, #D4A373 0%, transparent 60%)" }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-[#FAF3E0] opacity-45">
                <div className="font-heading text-8xl">1987</div>
                <div className="text-sm tracking-[0.3em] uppercase mt-2">Seit</div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-[#D4A373] -z-10" />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.1}>
            <div>
              <p className="section-label mb-4">Unsere Geschichte</p>
              <h2 className="font-heading text-4xl lg:text-5xl font-600 text-[#3E2F23] leading-tight mb-6">
                Drei Generationen.
                <br />
                Eine Leidenschaft.
              </h2>
              <div className="divider-line mb-6" />
              <p className="text-[#6B4C3B] leading-[1.85] mb-4">
                Was 1987 in einer kleinen Backstube in Muenchen begann, ist heute
                ein fester Bestandteil des Stadtlebens. Karl Hoffmann senior
                glaubte daran, dass echtes Brot Zeit braucht - und diese Ueberzeugung
                traegt seine Familie bis heute weiter.
              </p>
              <p className="text-[#6B4C3B] leading-[1.85] mb-8">
                Unsere Teige ruhen bis zu 48 Stunden. Unsere Zutaten kommen aus
                der Region. Unser Handwerk ist unsere Sprache.
              </p>
              <Link href="/ueber-uns" className="btn-primary">
                Mehr ueber uns
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="relative py-24 overflow-hidden">
      <Image
        src={premiumImages.home.cta}
        alt="Auswahl an Backwaren fuer Catering und Veranstaltungen"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[#2A1F16]/78" />
      <div className="absolute top-0 left-0 right-0 h-px bg-[#D4A373] opacity-30" />
      <div
        className="absolute inset-0 opacity-5"
        style={{ backgroundImage: "radial-gradient(circle at 70% 50%, #D4A373 0%, transparent 55%)" }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <ScrollReveal>
          <p className="section-label mb-4" style={{ color: "#D4A373" }}>
            Fuer jeden Anlass
          </p>
          <h2 className="font-heading text-4xl lg:text-5xl font-600 text-[#FAF3E0] leading-tight mb-6">Catering & Veranstaltungen</h2>
          <p className="text-[#E8C99A] text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            Von der Fruehstueckstafel bis zur Hochzeitstorte - wir bringen
            Baeckereihandwerk zu Ihrem Anlass. Individuelle Arrangements nach
            Ihren Wuenschen.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/leistungen" className="btn-golden">
              Catering anfragen
            </Link>
            <Link href="/kontakt" className="btn-outline">
              Kontakt aufnehmen
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function SeasonalSection() {
  const seasons = [
    { season: "Fruehling", items: "Ostergebaeck · Erdbeer-Rhabarber-Torte", image: premiumImages.home.seasonal.spring },
    { season: "Sommer", items: "Himbeertorte · Aprikosengebaeck", image: premiumImages.home.seasonal.summer },
    { season: "Herbst", items: "Pflaumenkuchen · Nussgebaeck", image: premiumImages.home.seasonal.autumn },
    { season: "Winter", items: "Stollen · Zimtsterne · Lebkuchen", image: premiumImages.home.seasonal.winter },
  ] as const;

  return (
    <section className="py-24 bg-[#F5E9DC]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
          <div className="lg:col-span-2">
            <ScrollReveal>
              <p className="section-label mb-3">Saisonal & Frisch</p>
              <h2 className="font-heading text-3xl lg:text-4xl font-600 text-[#3E2F23] leading-tight mb-4">
                Das Beste
                <br />
                der Saison
              </h2>
              <div className="divider-line mb-4" />
              <p className="text-[#6B4C3B] text-sm leading-relaxed">
                Von Ostergebaeck im Fruehling ueber Sommerfruechte-Torten bis zu
                duftendem Weihnachtsgebaeck - wir feiern jede Jahreszeit mit
                frischen Spezialitaeten.
              </p>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-3 grid grid-cols-2 gap-4">
            {seasons.map((s, i) => (
              <ScrollReveal key={s.season} delay={i * 0.08}>
                <motion.div whileHover={{ y: -3 }} className="p-6 overflow-hidden relative group cursor-default min-h-32">
                  <Image
                    src={s.image}
                    alt={s.season}
                    fill
                    sizes="(max-width: 1024px) 50vw, 20vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-[#3E2F23]/55" />
                  <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-full -translate-y-8 translate-x-8 group-hover:scale-110 transition-transform" />
                  <h4 className="relative font-heading text-lg font-600 text-white mb-1">{s.season}</h4>
                  <p className="relative text-xs text-white/85 leading-relaxed">{s.items}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <DailyStrip />
      <ProductsSection />
      <ValuesSection />
      <StorySection />
      <CTASection />
      <SeasonalSection />
    </>
  );
}

