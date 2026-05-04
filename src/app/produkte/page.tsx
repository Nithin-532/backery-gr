"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import { premiumImages } from "@/lib/premiumImages";

const categories = ["Alle", "Brot", "Broetchen", "Kuchen", "Snacks"] as const;
type Category = (typeof categories)[number];

const products = [
  {
    id: 1,
    name: "Sauerteigbrot",
    cat: "Brot",
    desc: "48 Stunden Teigreife, rustikale Kruste.",
    price: "4,90 EUR",
    image: premiumImages.products.sourdoughBread,
  },
  {
    id: 2,
    name: "Roggenmischbrot",
    cat: "Brot",
    desc: "70% Roggen, 30% Weizen, saftig und aromatisch.",
    price: "4,50 EUR",
    image: premiumImages.products.ryeBread,
  },
  {
    id: 3,
    name: "Vollkornbrot",
    cat: "Brot",
    desc: "Fuenfkornmischung mit Sonnenblumenkernen.",
    price: "4,20 EUR",
    image: premiumImages.products.wholegrainBread,
  },
  {
    id: 4,
    name: "Bauernbrot",
    cat: "Brot",
    desc: "Weizenmischbrot nach Hausrezept von 1987.",
    price: "3,90 EUR",
    image: premiumImages.products.farmhouseBread,
  },
  {
    id: 5,
    name: "Kaisersemmel",
    cat: "Broetchen",
    desc: "Knusprig aussen, fluffig innen - taeglich frisch.",
    price: "0,50 EUR",
    image: premiumImages.products.kaiserRoll,
  },
  {
    id: 6,
    name: "Laugenbroetchen",
    cat: "Broetchen",
    desc: "Dunkle Laugenkruste, grobkoerniges Salz.",
    price: "0,70 EUR",
    image: premiumImages.products.lyeRoll,
  },
  {
    id: 7,
    name: "Sesam-Broetchen",
    cat: "Broetchen",
    desc: "Vollwert-Broetchen mit geroestetem Sesam.",
    price: "0,65 EUR",
    image: premiumImages.products.sesameRoll,
  },
  {
    id: 8,
    name: "Vollkornbroetchen",
    cat: "Broetchen",
    desc: "Mit Sonnenblumenkernen und Leinsamen.",
    price: "0,60 EUR",
    image: premiumImages.products.wholegrainRoll,
  },
  {
    id: 9,
    name: "Bienenstich",
    cat: "Kuchen",
    desc: "Honig-Mandelkruste mit Vanillecreme-Fuellung.",
    price: "3,80 EUR",
    image: premiumImages.products.bienenstich,
  },
  {
    id: 10,
    name: "Schwarzwaelder",
    cat: "Kuchen",
    desc: "Kirschtorte nach Originalrezept mit Kirschwasser.",
    price: "4,50 EUR",
    image: premiumImages.products.blackForest,
  },
  {
    id: 11,
    name: "Apfelkuchen",
    cat: "Kuchen",
    desc: "Muerbeteig mit frischen Aepfeln und Zimt.",
    price: "3,50 EUR",
    image: premiumImages.products.appleCake,
  },
  {
    id: 12,
    name: "Donauwelle",
    cat: "Kuchen",
    desc: "Schokolade, Kirschen, Buttercreme - ein Klassiker.",
    price: "3,80 EUR",
    image: premiumImages.products.donauwelle,
  },
  {
    id: 13,
    name: "Brezel",
    cat: "Snacks",
    desc: "Knusprige Laugenbrezel mit grobem Salz.",
    price: "1,20 EUR",
    image: premiumImages.products.pretzel,
  },
  {
    id: 14,
    name: "Croissant",
    cat: "Snacks",
    desc: "72 Schichten Plunderteig, taeglich laminiert.",
    price: "1,80 EUR",
    image: premiumImages.products.croissant,
  },
  {
    id: 15,
    name: "Berliner",
    cat: "Snacks",
    desc: "Mit Pflaumenmus gefuellt, in Puderzucker gewendet.",
    price: "1,50 EUR",
    image: premiumImages.products.berliner,
  },
  {
    id: 16,
    name: "Franzbroetchen",
    cat: "Snacks",
    desc: "Hamburger Spezialitaet mit Zimt-Zucker-Fuellung.",
    price: "1,60 EUR",
    image: premiumImages.products.franzbroetchen,
  },
] as const;

export default function ProdukteSeite() {
  const [active, setActive] = useState<Category>("Alle");

  const filtered = active === "Alle" ? products : products.filter((p) => p.cat === active);

  return (
    <>
      <section className="pt-32 pb-16 bg-[#FAF3E0]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <p className="section-label mb-3">Taeglich frisch</p>
            <h1 className="font-heading text-5xl lg:text-6xl font-600 text-[#3E2F23] leading-tight">Unser Sortiment</h1>
            <p className="text-[#6B4C3B] text-lg mt-4 max-w-xl leading-relaxed">
              Alles gebacken mit regionalen Zutaten und bewaehrten Rezepten.
              Jeden Morgen frisch fuer Sie.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="sticky top-20 z-30 bg-white border-b border-[#F5E9DC] shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
          <div className="flex gap-2 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 text-sm font-500 tracking-wide whitespace-nowrap border transition-all duration-200 ${
                  active === cat
                    ? "bg-[#3E2F23] text-[#FAF3E0] border-[#3E2F23]"
                    : "bg-white text-[#6B4C3B] border-[#F5E9DC] hover:border-[#D4A373] hover:text-[#3E2F23]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatePresence mode="popLayout">
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filtered.map((product, i) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25, delay: i * 0.04 }}
                >
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="group bg-[#FAF3E0] border border-[#F5E9DC] overflow-hidden h-full flex flex-col"
                  >
                    <div className="h-44 relative overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-black/5" />
                      <div className="absolute bottom-3 right-3">
                        <span className="text-xs font-600 bg-white/25 text-white px-2 py-0.5 backdrop-blur-sm tracking-wide">
                          {product.cat}
                        </span>
                      </div>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="font-heading text-lg font-600 text-[#3E2F23] mb-1 group-hover:text-[#D4A373] transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-xs text-[#6B4C3B] leading-relaxed flex-1 mb-3">{product.desc}</p>
                      <p className="text-sm font-600 text-[#D4A373]">{product.price}</p>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}

