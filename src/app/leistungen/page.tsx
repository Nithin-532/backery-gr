"use client";

import { useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import { motion } from "framer-motion";

const services = [
  {
    icon: "☕",
    title: "Frühstückscatering",
    desc: "Frische Brötchen, Croissants, Aufschnitt und Aufstriche — perfekt für Meetings, Firmenfeiern und private Anlässe.",
    items: ["Brötchen-Arrangements", "Süßes Gebäck", "Aufschnitt & Käse", "Kaffee & Tee auf Anfrage"],
  },
  {
    icon: "🎂",
    title: "Torten & Festgebäck",
    desc: "Maßgeschneiderte Torten für jeden Anlass — von der Geburtstagstorte bis zur mehrstöckigen Hochzeitstorte.",
    items: ["Individuelle Gestaltung", "Alle Geschmacksrichtungen", "Glutenfrei auf Anfrage", "Aufbauservice möglich"],
  },
  {
    icon: "🏢",
    title: "Firmencatering",
    desc: "Regelmäßige Lieferung oder einmalige Events — wir versorgen Ihr Unternehmen mit frischen Backwaren.",
    items: ["Wöchentliche Lieferung", "Sondermengen", "Individuelle Planung", "Rechnung auf Firmenkonto"],
  },
  {
    icon: "🎊",
    title: "Veranstaltungen",
    desc: "Hochzeiten, Geburtstage, Taufen — wir bringen die Bäckerei zu Ihrem Fest. Vollservice auf Anfrage.",
    items: ["Dessert-Tische", "Candy Bars", "Aufbau & Deko", "Mengenplanung"],
  },
];

export default function LeistungenSeite() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-20 bg-[#FAF3E0]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <p className="section-label mb-3">Mehr als Brot</p>
            <h1 className="font-heading text-5xl lg:text-6xl font-600 text-[#3E2F23] leading-tight">
              Catering &<br />Leistungen
            </h1>
            <p className="text-[#6B4C3B] text-lg mt-4 max-w-xl leading-relaxed">
              Von der morgendlichen Konferenz bis zur großen Hochzeitsfeier —
              wir bringen Bäckereihandwerk zu Ihrem Anlass.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((svc, i) => (
              <ScrollReveal key={svc.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -3 }}
                  className="bg-[#FAF3E0] border border-[#F5E9DC] p-8 group"
                >
                  <div className="text-3xl mb-4">{svc.icon}</div>
                  <h3 className="font-heading text-2xl font-600 text-[#3E2F23] mb-3 group-hover:text-[#D4A373] transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-[#6B4C3B] text-sm leading-relaxed mb-5">{svc.desc}</p>
                  <ul className="space-y-1.5">
                    {svc.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-[#6B4C3B]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D4A373] flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Catering request form */}
      <section className="py-24 bg-[#3E2F23]" id="anfrage">
        <div className="max-w-2xl mx-auto px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12">
            <p className="section-label mb-3" style={{ color: "#D4A373" }}>Unverbindlich anfragen</p>
            <h2 className="font-heading text-4xl font-600 text-[#FAF3E0]">Catering anfragen</h2>
            <p className="text-[#E8C99A] text-sm mt-3 leading-relaxed">
              Schildern Sie uns Ihren Anlass — wir melden uns innerhalb von 24 Stunden.
            </p>
          </ScrollReveal>

          {sent ? (
            <ScrollReveal>
              <div className="text-center py-16">
                <div className="text-4xl mb-4">✓</div>
                <h3 className="font-heading text-2xl text-[#FAF3E0] mb-2">Vielen Dank!</h3>
                <p className="text-[#E8C99A] text-sm">
                  Wir haben Ihre Anfrage erhalten und melden uns bald.
                </p>
              </div>
            </ScrollReveal>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { id: "name", label: "Ihr Name", type: "text", placeholder: "Max Mustermann" },
                { id: "email", label: "E-Mail-Adresse", type: "email", placeholder: "max@beispiel.de" },
                { id: "phone", label: "Telefon", type: "tel", placeholder: "+49 89 123 456" },
                { id: "date", label: "Datum des Anlasses", type: "date", placeholder: "" },
              ].map((field) => (
                <div key={field.id}>
                  <label
                    htmlFor={field.id}
                    className="block text-xs font-500 tracking-widest uppercase text-[#D4A373] mb-2"
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    name={field.id}
                    type={field.type}
                    placeholder={field.placeholder}
                    required
                    className="w-full bg-[#5C3D2A] border border-[#6B4C3B] text-[#FAF3E0] placeholder-[#A08060] px-4 py-3 text-sm focus:outline-none focus:border-[#D4A373] transition-colors"
                  />
                </div>
              ))}
              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-500 tracking-widest uppercase text-[#D4A373] mb-2"
                >
                  Beschreibung des Anlasses
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Art des Events, Personenzahl, besondere Wünsche…"
                  className="w-full bg-[#5C3D2A] border border-[#6B4C3B] text-[#FAF3E0] placeholder-[#A08060] px-4 py-3 text-sm focus:outline-none focus:border-[#D4A373] transition-colors resize-none"
                />
              </div>
              <button type="submit" className="btn-golden w-full mt-2">
                Anfrage senden
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
