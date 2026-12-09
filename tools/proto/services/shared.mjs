// Shared by all service pages (task 3.10): the four „Ihre Vorteile mit Nobil Solar" groups (identical on every live service
// page), the common hero facts and the step-note. Copy from docs/content/*.md.
import fs from 'node:fs';
import path from 'node:path';

export const faq = (slug) => JSON.parse(fs.readFileSync(path.resolve(import.meta.dirname, `../data/faq-${slug}.json`), 'utf8'));

export const FACT = {
  google: { num: '4,9', star: true, label: 'Bewertung bei Google' },
  offer: { num: '1–2', unit: ' Werktage', label: 'bis zu Ihrem Angebot' },
};

export const STEP_NOTE = 'Hinweis: Der genaue Umfang und der Zeitplan der Arbeiten richten sich nach den individuellen Gegebenheiten Ihres Hauses. Alle Details werden bereits in der Angebotsphase verbindlich im Zeit- und Ablaufplan festgehalten.';

export const BENEFITS = {
  title: 'Ihre Vorteile mit Nobil Solar',
  groups: [
    { title: 'Modernste Technologie und maximale Effizienz', items: ['Hocheffiziente Back-Contact-Module – mit bis zu 30 Jahren Garantie', 'Smarte Wechselrichter', 'Leistungsstarke Batteriespeicher', 'Mehr Ertrag', 'Dauerhaft stabile Leistung – im Sommer wie im Winter'] },
    { title: 'Schlüsselfertige Umsetzung – ohne bürokratischen Aufwand', items: ['Detaillierte Dach- und Verbrauchsanalyse', 'Präzise Planung', 'Termingerechte Montage', 'Komplette Abwicklung bis zum Netzanschluss', 'Registrierung und Fördermittelanträge', 'Alle Formalitäten aus einer Hand'] },
    { title: 'Zuverlässigkeit und Erfahrung', items: ['Einsatz ausschließlich europäischer Premium-Komponenten', 'Zertifizierung nach IEC 61215/61730', 'Transparente Kostenstruktur', 'Verbindliche Zeitpläne', 'Umsetzung nach höchsten deutschen Qualitätsstandards'] },
    { title: 'Service und Support 24/7', items: ['Kontinuierliches Online-Monitoring', 'Präventive Wartung für maximale Betriebssicherheit', 'Schneller und zuverlässiger Support', 'Garantien für Module, Wechselrichter und Installationsleistungen', 'Verantwortliches Projektteam von A bis Z', 'Höchste Qualität und volle Transparenz'] },
  ],
};

// task 3b.2 (AUDIT 6.3): the shared block above has PV items on every page. Two proposals, both NEU – bitte prüfen:
// A „Pro Leistung" — same four live group titles, items per service (from each page's own live copy), built here;
// B „Unternehmen" — one neutral company block for every page (facts from docs/CONTENT.md only).
// ✓ user 2026-10-26: B on every service page (gen-service CHOSEN). BENEFITS + serviceBenefits stay as kombi variants.
export const serviceBenefits = ({ tech, setup, brands, warranty }) => ({
  title: 'Ihre Vorteile mit Nobil Solar',
  groups: [
    { title: 'Modernste Technologie und maximale Effizienz', items: tech },
    { title: 'Schlüsselfertige Umsetzung – ohne bürokratischen Aufwand', items: [...setup, 'Alle Formalitäten aus einer Hand'] },
    { title: 'Zuverlässigkeit und Erfahrung', items: [brands, 'Transparente Kostenstruktur', 'Verbindliche Zeitpläne', 'Umsetzung nach höchsten deutschen Qualitätsstandards'] },
    { title: 'Service und Support 24/7', items: ['Kontinuierliches Online-Monitoring', 'Präventive Wartung für maximale Betriebssicherheit', 'Schneller und zuverlässiger Support', warranty, 'Verantwortliches Projektteam von A&nbsp;bis&nbsp;Z'] },
  ],
});

export const COMPANY_BENEFITS = {
  title: 'Darauf können Sie sich verlassen',
  groups: [
    { title: 'Persönliche Beratung', items: ['Kostenlose Beratung', 'Angebot innerhalb von 1–2 Werktagen', 'Verantwortliches Projektteam von A&nbsp;bis&nbsp;Z', 'Transparente Kostenstruktur'] },
    { title: 'Alles aus einer Hand', items: ['Planung, Montage und Inbetriebnahme', 'Registrierung und Fördermittelanträge', 'Alle Formalitäten aus einer Hand', 'Verbindliche Zeitpläne'] },
    { title: 'Geprüfte Qualität', items: ['Elektrotechnikermeister im Team', 'Mitglied der Handwerkskammer für Schwaben', 'Markengeräte führender Hersteller', 'Umsetzung nach höchsten deutschen Qualitätsstandards'] },
    { title: 'Service nach der Montage', items: ['Kontinuierliches Online-Monitoring', 'Präventive Wartung', 'Schneller und zuverlässiger Support', 'Garantien je nach Produkt und Hersteller'] },
  ],
};

export const MODELS_NOTE = 'Hinweis: Die endgültige Auswahl an Modellen, Marken und Spezifikationen wird individuell auf Ihr Projekt abgestimmt. Dank unserer Zusammenarbeit mit führenden europäischen Partnern erhalten Sie attraktive Preise und Geräte höchster Qualität.';
