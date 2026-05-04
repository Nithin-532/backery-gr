"use client";

import { useState } from "react";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import { premiumImages } from "@/lib/premiumImages";

const filialen = [
  {
    name: "Filiale Schwabing",
    address: "Baeckerstrasse 12, 80331 Muenchen",
    phone: "+49 89 123 456",
    email: "schwabing@baeckerei-hoffmann.de",
    hours: ["Mo-Fr 06:00-18:30", "Sa 06:00-14:00", "So 07:00-12:00"],
  },
  {
    name: "Filiale Haidhausen",
    address: "Rosenheimer Str. 44, 81667 Muenchen",
    phone: "+49 89 654 321",
    email: "haidhausen@baeckerei-hoffmann.de",
    hours: ["Mo-Fr 06:30-18:00", "Sa 07:00-14:00", "So geschlossen"],
  },
] as const;

export default function KontaktSeite() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <>
      <section className="pt-32 pb-16 bg-[#FAF3E0]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <p className="section-label mb-3">Wir freuen uns auf Sie</p>
            <h1 className="font-heading text-5xl lg:text-6xl font-600 text-[#3E2F23] leading-tight">Kontakt</h1>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="font-heading text-2xl font-600 text-[#3E2F23] mb-8">Unsere Filialen</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filialen.map((f, i) => (
              <ScrollReveal key={f.name} delay={i * 0.1}>
                <div className="bg-[#FAF3E0] border border-[#F5E9DC] p-8">
                  <h3 className="font-heading text-xl font-600 text-[#3E2F23] mb-4">{f.name}</h3>
                  <div className="space-y-3 text-sm text-[#6B4C3B]">
                    <p className="flex gap-2">
                      <span className="text-[#D4A373] w-4">??</span>
                      {f.address}
                    </p>
                    <p className="flex gap-2">
                      <span className="text-[#D4A373] w-4">??</span>
                      <a href={`tel:${f.phone}`} className="hover:text-[#D4A373] transition-colors">
                        {f.phone}
                      </a>
                    </p>
                    <p className="flex gap-2">
                      <span className="text-[#D4A373] w-4">?</span>
                      <a href={`mailto:${f.email}`} className="hover:text-[#D4A373] transition-colors">
                        {f.email}
                      </a>
                    </p>
                    <div className="pt-3 border-t border-[#F5E9DC]">
                      <p className="text-xs font-600 tracking-widest uppercase text-[#D4A373] mb-2">Oeffnungszeiten</p>
                      {f.hours.map((h) => (
                        <p key={h} className="text-xs">
                          {h}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative h-72 overflow-hidden">
        <Image
          src={premiumImages.contact.storefront}
          alt="Baeckerei storefront in Muenchen"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#2A1F16]/45" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-6">
            <p className="text-[#FAF3E0] text-sm uppercase tracking-[0.2em]">Unser Standort</p>
            <p className="text-[#E8C99A] text-xs mt-2">Baeckerstrasse 12 · 80331 Muenchen</p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-2xl mx-auto px-6 lg:px-8">
          <ScrollReveal className="mb-10">
            <p className="section-label mb-3">Schreiben Sie uns</p>
            <h2 className="font-heading text-3xl font-600 text-[#3E2F23]">Nachricht senden</h2>
          </ScrollReveal>

          {sent ? (
            <div className="text-center py-12 bg-[#FAF3E0] border border-[#F5E9DC]">
              <div className="text-3xl text-[#D4A373] mb-3">?</div>
              <h3 className="font-heading text-xl text-[#3E2F23] mb-2">Danke fuer Ihre Nachricht!</h3>
              <p className="text-sm text-[#6B4C3B]">Wir antworten in der Regel innerhalb von 24 Stunden.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  { id: "name", label: "Name", type: "text", placeholder: "Ihr Name" },
                  { id: "email", label: "E-Mail", type: "email", placeholder: "ihre@email.de" },
                ].map((f) => (
                  <div key={f.id}>
                    <label htmlFor={f.id} className="block text-xs font-500 tracking-widest uppercase text-[#3E2F23] mb-2">
                      {f.label}
                    </label>
                    <input
                      id={f.id}
                      name={f.id}
                      type={f.type}
                      placeholder={f.placeholder}
                      required
                      className="w-full border border-[#F5E9DC] bg-[#FAF3E0] text-[#3E2F23] placeholder-[#A08060] px-4 py-3 text-sm focus:outline-none focus:border-[#D4A373] transition-colors"
                    />
                  </div>
                ))}
              </div>
              <div>
                <label htmlFor="subject" className="block text-xs font-500 tracking-widest uppercase text-[#3E2F23] mb-2">
                  Betreff
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="Wie koennen wir helfen?"
                  className="w-full border border-[#F5E9DC] bg-[#FAF3E0] text-[#3E2F23] placeholder-[#A08060] px-4 py-3 text-sm focus:outline-none focus:border-[#D4A373] transition-colors"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-xs font-500 tracking-widest uppercase text-[#3E2F23] mb-2">
                  Nachricht
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Ihre Nachricht..."
                  required
                  className="w-full border border-[#F5E9DC] bg-[#FAF3E0] text-[#3E2F23] placeholder-[#A08060] px-4 py-3 text-sm focus:outline-none focus:border-[#D4A373] transition-colors resize-none"
                />
              </div>
              <button type="submit" className="btn-primary w-full">
                Nachricht senden
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}

