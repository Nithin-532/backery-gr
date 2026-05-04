import ScrollReveal from "@/components/ScrollReveal";

export default function ImpressumSeite() {
  return (
    <section className="pt-32 pb-24 bg-white">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <h1 className="font-heading text-4xl font-600 text-[#3E2F23] mb-8">Impressum</h1>
          <div className="prose max-w-none text-[#6B4C3B] space-y-6 text-sm leading-relaxed">
            <div>
              <h2 className="font-heading text-xl font-600 text-[#3E2F23] mb-2">Angaben gemäß § 5 TMG</h2>
              <p>Bäckerei Hoffmann GmbH &amp; Co. KG<br />
              Bäckerstraße 12<br />
              80331 München</p>
            </div>
            <div>
              <h2 className="font-heading text-xl font-600 text-[#3E2F23] mb-2">Vertreten durch</h2>
              <p>Michael Hoffmann (Geschäftsführer)</p>
            </div>
            <div>
              <h2 className="font-heading text-xl font-600 text-[#3E2F23] mb-2">Kontakt</h2>
              <p>Telefon: +49 89 123 456<br />
              E-Mail: info@baeckerei-hoffmann.de</p>
            </div>
            <div>
              <h2 className="font-heading text-xl font-600 text-[#3E2F23] mb-2">Registereintrag</h2>
              <p>Eingetragen im Handelsregister.<br />
              Registergericht: Amtsgericht München<br />
              Registernummer: HRA 12345</p>
            </div>
            <div>
              <h2 className="font-heading text-xl font-600 text-[#3E2F23] mb-2">Umsatzsteuer-ID</h2>
              <p>Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
              DE 123456789</p>
            </div>
            <div>
              <h2 className="font-heading text-xl font-600 text-[#3E2F23] mb-2">Aufsichtsbehörde</h2>
              <p>Handwerkskammer für München und Oberbayern<br />
              Max-Joseph-Str. 4<br />
              80333 München</p>
            </div>
            <div>
              <h2 className="font-heading text-xl font-600 text-[#3E2F23] mb-2">Haftungsausschluss</h2>
              <p>
                Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt.
                Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte
                können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter
                sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten
                nach den allgemeinen Gesetzen verantwortlich.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
