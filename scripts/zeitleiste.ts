// Erzeugt die Zeitleisten-SVGs aus daten/ereignisse.yaml. Aufruf: node scripts/zeitleiste.ts
// - zeitleiste-gesamt-<k>.svg: ganze Spanne 753 v. – 476 n. Chr. maßstäblich, Kapitel 1…k farbig.
// - zeitleiste-k<k>-<n>.svg: Ausschnitt eines Kapitels, vergrößert, mit allen Einträgen bis Stand n.
// Ein neues Kapitel: Einträge in ereignisse.yaml anfügen, unten in KAPITEL eintragen, Skript laufen lassen.
import { readFileSync, writeFileSync } from "node:fs";
import { parse } from "yaml";

interface Eintrag {
  id: string;
  jahr: number;
  bis: number;
  titel: string;
  art: "ereignis" | "abschnitt";
  kapitel: number;
  stand: number;
  sage: boolean;
}

interface Kapitel {
  /** Abschnitt des Kapitels auf der ganzen Zeitleiste. */
  von: number;
  bis: number;
  /** Grenzen des vergrößerten Ausschnitts und Abstand der Striche. */
  ausschnitt: { von: number; bis: number; schritt: number };
  /** Anzahl der Stände (Bilder) im Kapitel. */
  staende: number;
}

const KAPITEL: Record<number, Kapitel> = {
  1: { von: -753, bis: -287, ausschnitt: { von: -800, bis: -200, schritt: 100 }, staende: 3 },
};

const START = -753;
const ENDE = 476;
const W = 640;
const LINKS = 40;
const RECHTS = 600;
const SCHRIFT = "Georgia, 'Times New Roman', serif";
const FARBE: Record<string, string> = {
  koenigszeit: "#e9c46a",
  republik: "#4a7fb5",
  staendekaempfe: "#5a9e6f",
};
const KAPITEL_FARBE = "#e08a3c";
const GRAU = "#cccccc";
const TEXT = "#222";

function istEintrag(wert: unknown): wert is Eintrag {
  if (typeof wert !== "object" || wert === null) return false;
  const e = wert as Record<string, unknown>;
  return (
    typeof e.id === "string" &&
    typeof e.jahr === "number" &&
    typeof e.bis === "number" &&
    typeof e.titel === "string" &&
    (e.art === "ereignis" || e.art === "abschnitt") &&
    typeof e.kapitel === "number" &&
    typeof e.stand === "number" &&
    typeof e.sage === "boolean"
  );
}

function lesen(): Eintrag[] {
  const daten: unknown = parse(readFileSync("daten/ereignisse.yaml", "utf8"));
  if (!Array.isArray(daten)) throw new Error("ereignisse.yaml: eine Liste erwartet");
  return daten.map((wert: unknown, i) => {
    if (!istEintrag(wert)) throw new Error(`ereignisse.yaml: Eintrag ${i + 1} hat nicht alle Felder`);
    return wert;
  });
}

const jahrText = (j: number): string => (j < 0 ? `${-j} v. Chr.` : `${j} n. Chr.`);
const esc = (s: string): string => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;");

function text(x: number, y: number, inhalt: string, extra = "", farbe = TEXT): string {
  return `<text x="${x.toFixed(1)}" y="${y}" font-size="24" fill="${farbe}" ${extra}>${esc(inhalt)}</text>`;
}

function svg(hoehe: number, titel: string, inhalt: string[]): string {
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${hoehe}" width="${W}" height="${hoehe}" font-family="${SCHRIFT}" role="img">`,
    `<title>${esc(titel)}</title>`,
    `<rect width="${W}" height="${hoehe}" fill="#ffffff"/>`,
    ...inhalt,
    "</svg>",
    "",
  ].join("\n");
}

function legende(y: number, zeilen: { zeichen: string; text: string }[]): string[] {
  return zeilen.flatMap((z, i) => [
    `<g transform="translate(${LINKS} ${y + i * 36})">${z.zeichen}</g>`,
    text(LINKS + 52, y + i * 36 + 8, z.text),
  ]);
}

/** Die ganze Zeitleiste, maßstäblich; Kapitel 1…k farbig. */
function gesamt(k: number): string {
  const x = (j: number): number => LINKS + ((j - START) / (ENDE - START)) * (RECHTS - LINKS);
  const teile: string[] = [];
  teile.push(
    `<text x="${LINKS}" y="40" font-size="28" font-weight="bold" fill="${TEXT}">Die ganze Zeitleiste, maßstäblich</text>`,
  );
  teile.push(
    `<rect x="${LINKS}" y="110" width="${RECHTS - LINKS}" height="34" fill="${GRAU}" stroke="#888" stroke-width="1.5"/>`,
  );
  for (let n = 1; n <= k; n++) {
    const kap = KAPITEL[n];
    if (kap === undefined) throw new Error(`Kapitel ${n} fehlt in KAPITEL`);
    teile.push(
      `<rect x="${x(kap.von).toFixed(1)}" y="110" width="${(x(kap.bis) - x(kap.von)).toFixed(1)}" height="34" fill="${KAPITEL_FARBE}" stroke="#8a4b12" stroke-width="1.5"/>`,
    );
  }
  const aktuell = KAPITEL[k];
  if (aktuell === undefined) throw new Error(`Kapitel ${k} fehlt in KAPITEL`);
  const mitte = (x(aktuell.von) + x(aktuell.bis)) / 2;
  teile.push(text(Math.max(mitte, LINKS + 100), 78, "Hier stehen wir", 'text-anchor="middle" font-weight="bold"'));
  teile.push(`<path d="M ${mitte.toFixed(1)} 86 l -9 -0 l 9 18 l 9 -18 z" fill="${TEXT}"/>`);
  const geburt = x(0);
  teile.push(
    `<line x1="${geburt.toFixed(1)}" y1="96" x2="${geburt.toFixed(1)}" y2="160" stroke="${TEXT}" stroke-width="3"/>`,
  );
  teile.push(text(geburt, 186, "Christi Geburt", 'text-anchor="middle"'));
  teile.push(text(LINKS, 226, jahrText(START)));
  teile.push(text(RECHTS, 226, jahrText(ENDE), 'text-anchor="end"'));
  teile.push(text(LINKS, 270, "← v. Chr.: rückwärts zählen"));
  teile.push(text(RECHTS, 306, "n. Chr.: vorwärts zählen →", 'text-anchor="end"'));
  teile.push(
    ...legende(352, [
      {
        zeichen: `<rect x="0" y="-8" width="40" height="22" fill="${KAPITEL_FARBE}" stroke="#8a4b12"/>`,
        text: k === 1 ? "Kapitel 1: 753 bis 287 v. Chr." : `Kapitel 1 bis ${k}`,
      },
      { zeichen: `<rect x="0" y="-8" width="40" height="22" fill="${GRAU}" stroke="#888"/>`, text: "spätere Kapitel" },
    ]),
  );
  const titel = `Die ganze Zeitleiste von ${jahrText(START)} bis ${jahrText(ENDE)}, maßstäblich. Ein Strich markiert Christi Geburt. Der Abschnitt ${k === 1 ? "von Kapitel 1" : `der Kapitel 1 bis ${k}`} ist orange, darüber steht „Hier stehen wir“. Der Rest ist grau.`;
  return svg(470, titel, teile);
}

/** Ausschnitt eines Kapitels, vergrößert, mit allen Einträgen bis Stand n. */
function ausschnitt(eintraege: Eintrag[], k: number, n: number): string {
  const kap = KAPITEL[k];
  if (kap === undefined) throw new Error(`Kapitel ${k} fehlt in KAPITEL`);
  const { von, bis, schritt } = kap.ausschnitt;
  const x = (j: number): number => LINKS + ((Math.max(von, Math.min(bis, j)) - von) / (bis - von)) * (RECHTS - LINKS);
  const sichtbar = eintraege.filter((e) => e.kapitel < k || (e.kapitel === k && e.stand <= n));
  const abschnitte = sichtbar.filter((e) => e.art === "abschnitt" && e.bis > von && e.jahr < bis);
  const ereignisse = sichtbar.filter((e) => e.art === "ereignis" && e.jahr >= von && e.jahr <= bis);
  const teile: string[] = [];
  const v = (j: number): string => (j < 0 ? `${-j}` : `${j}`);
  teile.push(
    `<text x="${LINKS}" y="40" font-size="28" font-weight="bold" fill="${TEXT}">Ausschnitt, vergrößert: ${v(von)} bis ${jahrText(bis)}</text>`,
  );
  // Zwei Reihen für Abschnitte: die erste für die großen Zeitabschnitte, die zweite für Abschnitte darin.
  const reihen: Eintrag[][] = [[], []];
  for (const a of abschnitte) {
    const reihe = reihen[0]?.some((b) => a.jahr < b.bis && b.jahr < a.bis) ? 1 : 0;
    reihen[reihe]?.push(a);
  }
  const achse = 196;
  reihen.forEach((reihe, r) => {
    const y = achse - 46 - r * 44;
    for (const a of reihe) {
      const x1 = x(a.jahr);
      const x2 = x(a.bis);
      const offen = a.bis > bis;
      const farbe = FARBE[a.id] ?? KAPITEL_FARBE;
      const strich = a.sage ? 'stroke-dasharray="8 6"' : "";
      teile.push(
        `<rect x="${x1.toFixed(1)}" y="${y}" width="${(x2 - x1 - (offen ? 14 : 0)).toFixed(1)}" height="36" fill="${farbe}" stroke="${TEXT}" stroke-width="2" ${strich}/>`,
      );
      if (offen)
        teile.push(
          `<path d="M ${(x2 - 14).toFixed(1)} ${y - 4} L ${x2.toFixed(1)} ${y + 18} L ${(x2 - 14).toFixed(1)} ${y + 40} Z" fill="${farbe}" stroke="${TEXT}" stroke-width="2"/>`,
        );
      const hell = a.id === "republik" || a.id === "staendekaempfe";
      teile.push(
        text((x1 + x2 - (offen ? 14 : 0)) / 2, y + 26, a.titel, 'text-anchor="middle"', hell ? "#ffffff" : TEXT),
      );
    }
  });
  teile.push(`<line x1="${LINKS}" y1="${achse}" x2="${RECHTS}" y2="${achse}" stroke="${TEXT}" stroke-width="3"/>`);
  for (let j = von; j <= bis; j += schritt) {
    teile.push(
      `<line x1="${x(j).toFixed(1)}" y1="${achse - 8}" x2="${x(j).toFixed(1)}" y2="${achse + 8}" stroke="${TEXT}" stroke-width="2"/>`,
    );
    teile.push(text(x(j), achse + 34, v(j), 'text-anchor="middle"'));
  }
  // Ereignisse: Punkt auf der Achse, Beschriftung in einer eigenen Zeile darunter. Erst alle Linien, dann die Texte.
  const beschriftungen: string[] = [];
  ereignisse
    .sort((a, b) => a.jahr - b.jahr)
    .forEach((e, i) => {
      const xe = x(e.jahr);
      const y = achse + 78 + i * 38;
      const strich = e.sage ? 'stroke-dasharray="4 3"' : "";
      teile.push(
        `<line x1="${xe.toFixed(1)}" y1="${achse}" x2="${xe.toFixed(1)}" y2="${y - 20}" stroke="#666" stroke-width="1.5"/>`,
      );
      teile.push(
        `<circle cx="${xe.toFixed(1)}" cy="${achse}" r="9" fill="${e.sage ? "#ffffff" : TEXT}" stroke="${TEXT}" stroke-width="3" ${strich}/>`,
      );
      const beschriftung = `${v(e.jahr)}: ${e.titel}`;
      // Breite geschätzt (Georgia 24 px: etwa 11,5 px je Zeichen), damit nichts über den Rand ragt.
      const breite = beschriftung.length * 11.5;
      beschriftungen.push(
        text(
          Math.min(Math.max(xe - 20, 10), W - 10 - breite),
          y,
          beschriftung,
          'stroke="#ffffff" stroke-width="7" paint-order="stroke"',
        ),
      );
    });
  teile.push(...beschriftungen);
  const yLegende = achse + 78 + ereignisse.length * 38 + 20;
  teile.push(
    ...legende(yLegende, [
      { zeichen: `<circle cx="20" cy="2" r="9" fill="${TEXT}"/>`, text: "Punkt: ein Ereignis" },
      {
        zeichen: `<circle cx="20" cy="2" r="9" fill="#ffffff" stroke="${TEXT}" stroke-width="3" stroke-dasharray="4 3"/>`,
        text: "weißer Punkt: unsicher überliefert",
      },
      {
        zeichen: `<rect x="0" y="-8" width="40" height="22" fill="${FARBE.koenigszeit}" stroke="${TEXT}"/>`,
        text: "Band: ein Zeitabschnitt",
      },
      {
        zeichen: `<rect x="0" y="-8" width="40" height="22" fill="#ffffff" stroke="${TEXT}" stroke-width="2" stroke-dasharray="6 4"/>`,
        text: "gestrichelter Rand: unsicher überliefert",
      },
    ]),
  );
  const liste = [
    ...abschnitte.map(
      (a) =>
        `Band ${a.titel} von ${jahrText(a.jahr)}${a.bis > bis ? " über den Rand hinaus" : ` bis ${jahrText(a.bis)}`}${a.sage ? ", gestrichelt" : ""}`,
    ),
    ...ereignisse.map((e) => `Punkt ${jahrText(e.jahr)}: ${e.titel}${e.sage ? ", gestrichelt" : ""}`),
  ].join("; ");
  const titel = `Ausschnitt der Zeitleiste von ${jahrText(von)} bis ${jahrText(bis)}, vergrößert, Striche alle ${schritt} Jahre. ${liste}.`;
  // Unten bleibt Platz für das Lizenz-Badge der Seite.
  return svg(yLegende + 4 * 36 + 50, titel, teile);
}

const eintraege = lesen();
for (const [nummer, kap] of Object.entries(KAPITEL)) {
  const k = Number(nummer);
  writeFileSync(`src/images/zeitleiste-gesamt-${k}.svg`, gesamt(k));
  for (let n = 1; n <= kap.staende; n++)
    writeFileSync(`src/images/zeitleiste-k${k}-${n}.svg`, ausschnitt(eintraege, k, n));
}
console.log("Zeitleisten geschrieben.");
