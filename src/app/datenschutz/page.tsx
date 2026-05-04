import ScrollReveal from "@/components/ScrollReveal";

export default function DatenschutzSeite() {
  return (
    <section className="pt-32 pb-24 bg-white">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <h1 className="font-heading text-4xl font-600 text-[#3E2F23] mb-8">Datenschutzerklärung</h1>
          <div className="space-y-8 text-sm text-[#6B4C3B] leading-relaxed">
            {[
              {
                title: "1. Datenschutz auf einen Blick",
                body: "Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie unsere Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.",
              },
              {
                title: "2. Allgemeine Hinweise und Pflichtinformationen",
                body: "Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.",
              },
              {
                title: "3. Datenerfassung auf unserer Website",
                body: "Beim Besuch unserer Website werden automatisch bestimmte Daten gespeichert (Server-Log-Dateien). Diese Daten dienen ausschließlich technischen Zwecken und werden nicht mit anderen Datenquellen zusammengeführt. Wir behalten uns vor, diese Daten nachträglich zu überprüfen, wenn uns konkrete Anhaltspunkte für eine rechtswidrige Nutzung bekannt werden.",
              },
              {
                title: "4. Kontaktformular",
                body: "Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.",
              },
              {
                title: "5. Ihre Rechte",
                body: "Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht, die Berichtigung oder Löschung dieser Daten zu verlangen. Wenn Sie eine Einwilligung zur Datenverarbeitung erteilt haben, können Sie diese Einwilligung jederzeit für die Zukunft widerrufen.",
              },
            ].map((section) => (
              <div key={section.title}>
                <h2 className="font-heading text-xl font-600 text-[#3E2F23] mb-2">{section.title}</h2>
                <p>{section.body}</p>
              </div>
            ))}
            <div>
              <h2 className="font-heading text-xl font-600 text-[#3E2F23] mb-2">6. Kontakt Datenschutzbeauftragter</h2>
              <p>
                Bei Fragen zum Datenschutz wenden Sie sich bitte an:<br />
                Bäckerei Hoffmann GmbH &amp; Co. KG<br />
                Datenschutzbeauftragter<br />
                Bäckerstraße 12, 80331 München<br />
                datenschutz@baeckerei-hoffmann.de
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
