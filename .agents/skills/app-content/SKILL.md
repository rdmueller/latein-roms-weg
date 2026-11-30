---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

„Roms Weg: Zeitleiste und Karte“: Strang-App `latein/antike-kultur` der Lernlandkarte Latein (lernapps/apps,
`map/latein.yaml`). Auftrag: lernapps/apps#542. App-ID (Speicherschlüssel `lernapps:latein-roms-weg:…`, aus `name` in
`package.json`) = Repo = Katalog-ID: `latein-roms-weg`. Erste Version = Kapitel 1 (Stufe 5-6); Kapitel 2–5 folgen als
`increment/7-8` und `increment/9-10`.

## Curriculum

- Latein als 2. Fremdsprache am Gymnasium. Eine Stufe ist ein Drittel des Lehrgangs: 5-6 = 1. und 2. Lernjahr
  (etwa Klasse 6 bis 8), Katalog `grades: [6, 7, 8]`.
- Orientierung: die Lernlandkarte Latein (Kompetenzen, Reihenfolge, Stufen). Kein Landeslehrplan nötig; KMK-Bildungs-
  standards für Latein gibt es nicht.
- Kein Material des Creators; alle Inhalte aus den Quellen unten.

## Competencies

Wortlaut aus der Karte, nicht umformulieren.

- Kapitel 1 „Von den Königen zur Republik“ (`src/koenige-republik/`, Stufe 5-6)
  - Wiederholungsseite `das-brauchst-du`: `recap: [latein/gruendungsmythos, latein/patrone-und-klienten]`
    („Gründungsmythos Roms“ – geübt in latein-goetter-helden; „Patrone, Klienten und Stände“ – geübt in
    latein-familie-in-rom).
  - `koenigszeit-und-republik` – „Ich kann erzählen, wie Rom nach der Sage von Königen regiert wurde und warum die
    Römer die Republik gründeten.“ → Seiten `koenige` (Zeitleiste, Jahre v. Chr., sieben Könige) und `vertreibung`
    (Tarquinius Superbus, Lucretia, Brutus, 509 v. Chr., rēs pūblica).
  - `senat-und-magistrate` – „Ich kann die Aufgaben von Senat, Volksversammlung, Konsuln und Volkstribunen in der
    Republik erklären.“ → Seiten `senat-konsuln-volk` und `volkstribunen`.
- Später (eigene Kapitelordner): Kap. 2 `republik-krise` (7-8: `cursus-honorum`, `ende-der-republik`,
  `augustus-und-prinzipat`); Kap. 3 `weltreich` (7-8: `roemisches-militaer`, `punische-kriege`,
  `provinzen-und-imperium`, `roemer-in-germanien`); Kap. 4 `kaiserzeit` (9-10: `kaiserzeit-und-christentum`,
  `epochen-der-roemischen-geschichte`, `autoren-und-werke`); Kap. 5 `herrschaft-recht` (9-10: `roemisches-recht`,
  `roemischer-herrschaftsanspruch`).
- Exercise ids: `<seite>-<kurzname>`, z. B. `koenige-dauer`, `vertreibung-ablauf`.

## Content structure

Jede Inhaltsseite hat diese Abschnitte in dieser Reihenfolge (ids fest, Titel passend zur Seite):

1. `einstieg` – Steckbrief der Person der Seite (`table`, 2 Spalten mit Zeilenköpfen: Name, Wer?, Lebte, Bekannt für,
   Sage oder Geschichte?), nach dem Einleitungstext, ein Satz „**Auf dieser Seite lernst du** …“, dann eine leichte Einstiegsaufgabe aus
   dem Leben heute oder aus der Zeitleiste, mit Begründung in der Rückmeldung.
2. `erklaerung` – kurze Texte (höchstens 4 Textblöcke in Folge) mit dem wachsenden Bild (Zeitleiste, Karte,
   Verfassungsschaubild). Kasten „Merke“ vor den Übungen, wo Lernende sich oft irren.
3. `woerter` – Text mit Aussprachehinweis (c = k, ae = „ai“, v = w; Länge = Strich), dann `vocabulary` „Wörter für die
   Übungen“ (Latein → Deutsch). Jedes Wort und jeder Begriff einer Übung steht vorher auf der Seite.
4. `uebung` – 5 Übungen, leicht → schwer: erkennen → anwenden → neue Situation. Arten wechseln von Seite zu Seite.
   Letzte Zeile: „Das kannst du jetzt“ und was als Nächstes kommt.

Die Wiederholungsseite hat `einstieg` (Selbstcheck mit beiden „Ich kann“-Sätzen), `erinnerung` (je 2–3 Sätze) und
höchstens 2 Übungen.

Länge: höchstens 350 Wörter Erklärtext und 350 Wörter in Aufgaben und Rückmeldungen je Seite.

Geschichte: Keine erfundenen Figuren. Wir reisen auf der Zeitleiste; je Seite führt eine überlieferte Person durch
die Seite (Steckbrief): `koenige` Numa Pompilius, `vertreibung` Lucius Junius Brutus, `senat-konsuln-volk` Publius
Valerius Publicola, `volkstribunen` Menenius Agrippa. Alle vier gelten als Überlieferung, vielleicht Sage.

Fachliche Festlegungen:
- Königszeit = Überlieferung: „nach der Sage“, „Livius erzählt“; sieben Könige nach Livius (Romulus, Numa Pompilius,
  Tullus Hostilius, Ancus Marcius, Tarquinius Priscus, Servius Tullius, Tarquinius Superbus). 753 und 509 v. Chr. sind
  überlieferte Daten, nicht belegt. Livius lebte rund 500 Jahre nach 509 v. Chr.
- Lucretia (Creator): „Ein Sohn des Königs tat der Römerin Lucretia schweres Unrecht an. Lucretia starb, und ihr Tod
  empörte die Römer.“ Als Sage gekennzeichnet. Keine Übung fragt nach dem Unrecht oder ihrem Tod; abfragbar ist nur die
  Folge (Empörung → Vertreibung des Königs).
- Senat = Rat aus erfahrenen Männern, die auf Lebenszeit blieben; er beriet die Konsuln. Kein Parlament im heutigen
  Sinn, er machte keine Gesetze. Keine Senatorenzahl.
- Konsuln: zwei, gewählt für ein Jahr (Annuität), jeder konnte den anderen bremsen (Kollegialität); sie führten das
  Heer und leiteten den Senat. Die Rutenbündel (fascēs) trugen Diener (līctōrēs) vor ihnen her – Zeichen ihrer Macht.
- Volksversammlung: nur männliche römische Bürger; wählte die Konsuln, stimmte über Gesetze und Krieg ab. Frauen,
  Sklaven, Fremde nicht. Vergleich mit heute erlaubt, keine Gleichsetzung mit Demokratie.
- Stände: Patrizier (alte Adelsfamilien) und Plebejer (alle anderen Bürger) – auf `volkstribunen` vor den Tribunen
  eingeführt. Nicht alle Plebejer waren arm; Plebejer waren keine Sklaven.
- Ständekämpfe ca. 494–287 v. Chr.: 494 Auszug der Plebejer (Überlieferung), Volkstribunen; 287 Lex Hortensia:
  Beschlüsse der Versammlung der Plebejer gelten für alle. Volkstribun: nur Plebejer, unverletzlich, Veto („ich
  verbiete“) gegen Handlungen der Magistrate. Keine Tribunenzahl.
- SPQR = Senātus Populusque Rōmānus „Senat und Volk von Rom“; -que = „und“ (hinten angehängt). Heute auf Kanaldeckeln
  in Rom.

Inhaltliche Grenzen: keine Prätoren, Zensoren, Diktatoren, kein cursus honorum (Kap. 2); keine Kriege und Ausdehnung
(Kap. 3); keine Gründungssage über die Wiederholung hinaus (#541); kein Alltag (#540).

## Terminology

- Anrede: du. Kurze Sätze, Klasse 6. Keine Wörter wie „Amtssitz“, „Staatsoberhaupt“, „Exekutive“.
- Fachwörter beim ersten Vorkommen erklären, auch in Bildunterschriften und Rückmeldungen.
- „v. Chr.“ beim ersten Vorkommen: „vor Christi Geburt“; „n. Chr.“: „nach Christi Geburt“. Es gibt kein Jahr 0.
- Namen im deutschen Text deutsch (Romulus, Numa, Tarquinius, Brutus, Lucretia, Valerius Publicola, Menenius Agrippa,
  Jupiter). Latein mit Makrons nur, wo ausdrücklich Latein gezeigt wird (Wortblock, Abfrage lateinischer Begriffe,
  kursiv im Text: *cōnsul*).
- Übungsfelder ohne Markdown (keine Sternchen). Schreibaufgaben verlangen keine Makrons
  (`form: { accents: ok, case: ok }`), Aufgabentext: „Längezeichen (ā, ē …) musst du nicht schreiben.“
- „Zeitleiste“ (nicht Zeitstrahl), „Ausschnitt, vergrößert“, „Karte der römischen Herrschaft“,
  „Verfassungsschaubild“, „Steckbrief“ – überall gleich.
- Jedes lateinische Wort hat in der ganzen App genau eine Bedeutung:

| Latein | Bedeutung |
|---|---|
| rēx | König |
| Rōma | Rom |
| annus | Jahr |
| ante Chrīstum nātum | vor Christi Geburt |
| superbus | hochmütig |
| rēs pūblica | Republik („die öffentliche Sache“) |
| lībertās | Freiheit |
| cōnsul | Konsul (höchster Beamter) |
| collēga | Amtskollege |
| magistrātus | Beamter (gewählt für ein Jahr) |
| senātus | Senat (Rat der Erfahrenen) |
| senātor | Senator |
| populus | Volk |
| -que | und (hinten angehängt) |
| fascēs | Rutenbündel |
| līctor | Diener, der die Rutenbündel trägt |
| patriciī | Patrizier (alter Adel) |
| plēbs | die Plebejer (alle Bürger, die keine Patrizier waren) |
| tribūnus plēbis | Volkstribun |
| vetō | ich verbiete |

## Exercise patterns

- Jahre ordnen (`koenigszeit-und-republik`): `ordering` von Jahreszahlen v./n. Chr., die nicht auf dem Bild der Seite
  stehen. Beispiel `koenige-ordnen`.
- Abstand rechnen (`koenigszeit-und-republik`): `number`, Jahre zwischen zwei Daten; `mistakes` für „addiert statt
  abgezogen“ (beide v. Chr.) bzw. „abgezogen statt addiert“ (über Christi Geburt). Beispiel `koenige-dauer`.
- Sage oder Geschichte: `true-false` mit `hint` auf den Kasten „Merke“. Beispiel `koenige-belegt`.
- Ablauf einer Überlieferung: `ordering` der Schritte (nie nach Lucretias Unrecht oder Tod fragen). Beispiel
  `vertreibung-ablauf`.
- Begriffe: `matching` Latein → Deutsch (rechte Seite ≤ 35 Zeichen); `language-task` `write` oder `gap`,
  `languages: { source: de, target: la }`, `form: { accents: ok, case: ok }`, `mistakes` für nahe Verwechslungen.
- Einrichtung → Aufgabe (`senat-und-magistrate`): `matching`.
- Fälle entscheiden (`senat-und-magistrate`): `single-choice` mit einem Fall, `info` mit Grund je Option.
- Vergleich heute: `multiple-choice` mit `info` je Option; `true-false` „Der Senat war ein Parlament wie der
  Bundestag.“
- Rückmeldung: Jede falsche Option nennt in `info` den Grund. Ist eine falsche Option „auch richtig“, sagt `info` es
  sofort. Zuordnung und Reihenfolge melden nur „n von m richtig“: die `explanation` erklärt jede Paarung kurz.
- Die Laufzeit mischt Einzel- und Mehrfachauswahl nicht: richtige Option an wechselnden Positionen.
- Übungsbeispiele sind andere als die Beispiele der Erklärung. Nur eindeutige Beispiele.

## Figures

- Alle Bilder selbst gezeichnet als SVG in `src/images/`, Lizenz CC BY 4.0 wie die App (`source: eigene Zeichnung`,
  `licence: CC-BY-4.0`). Keine Film- oder Lehrwerksbilder.
- `viewBox` 640 breit; Schrift mindestens 24, Namen und Titel 30. Legende unten links; unten rechts liegt das
  Lizenz-Badge – dort nichts.
- Farben: Meer `#cfe3ef`, Land `#eadfc4` mit Rand `#8a7f60`, Rom rot `#c0392b`, Schrift `#222`. Zeitleiste:
  Königszeit gelb `#e9c46a`, Republik blau `#4a7fb5`, Ständekämpfe grün `#5a9e6f`, Kaiserzeit (später) lila
  `#8e6bb0`, noch nicht behandelte Zeit grau `#cccccc`. Verfassungsschaubild: Senat lila `#8e6bb0`, Konsuln rot
  `#c0392b`, Volksversammlung blau `#4a7fb5`, Volkstribunen grün `#5a9e6f`.
- Zeitleiste:
  - Daten in `daten/ereignisse.yaml` (außerhalb von `src/`, weil kein Block sie liest; je Faktum ein Datensatz: `id`, `jahr` – negativ = v. Chr., `bis` – Ende bei
    Abschnitten, `titel`, `art` – `ereignis` oder `abschnitt`, `kapitel`, `sage` – true/false).
  - `node scripts/zeitleiste.ts` erzeugt `zeitleiste-gesamt-<k>.svg` (ganze Spanne 753 v. – 476 n. Chr.
    maßstäblich, Marke „Christi Geburt“, Kapitel 1…k farbig, Schild „Hier stehen wir“) und die Ausschnitte
    `zeitleiste-k1-<n>.svg` (800–250 v. Chr., Titel „Ausschnitt, vergrößert“; n = Stand nach Seite n).
  - Punkt = Ereignis, Band = Zeitabschnitt, gestrichelt = Sage oder unsichere Überlieferung.
- `karte-1.svg` (Seite `koenige`): Italien schematisch (Küstenpolygone aus Längen-/Breitengraden, 55 px je Längengrad,
  74 px je Breitengrad, Ausschnitt 7–18,6° O, 36,6–46° N), Tiber, Rom rot in Latium (orange gestrichelt); Nachbarn
  Etrusker, Sabiner, Latiner; Namen im SVG mit weißem Rand. Kapitel 3 kopiert die Polygone für `karte-2…`.
- `verfassung-1.svg` (Seite `senat-konsuln-volk`), `verfassung-2.svg` (Seite `volkstribunen`, + Volkstribunen mit
  „Veto!“). Kapitel 2: `verfassung-3` (Ämterleiter), `verfassung-4` (Prinzipat).
- Kein Bild beantwortet eine Übung seiner Seite. Jede Form und Farbe erklärt der Text oder die Bildunterschrift. `alt`
  sagt, was zu sehen ist; `caption`, worauf man achtet.

## Sources

- Lernlandkarte Latein: `map/latein.yaml` in lernapps/apps; `https://lernapps.net/apps/map/latein.json`.
- Livius, Ab urbe condita 2,1; 2,7; 2,32 (lateinischer Text, thelatinlibrary.com/livy/liv.2.shtml), geprüft 30.11.2026.
- de.wikipedia.org (30.11.2026): Ständekämpfe, Volkstribun, Lex Hortensia, Secessio plebis, Lucretia, Lucius Iunius
  Brutus, Publius Valerius Poplicola, Agrippa Menenius Lanatus, S.P.Q.R., Römischer Senat.
- Makrons: en.wiktionary.org, Kopfzeile des Eintrags, geprüft für alle Wörter der Tabelle oben und die Namen Rōmulus,
  Tarquinius, Brūtus, Lūcius, Iūnius, Pūblius, Valerius, Pūblicola, Menēnius, Agrippa, Lucrētia (kurzes u),
  Pompilius, Hostīlius, Mārcius, Servius, Tullius, Collātīnus, Etrūscus, Latium, Sabīnus. „Numa“ ohne Eintrag → nur
  deutsch.
- Weggelassen, weil nicht geprüft: Zahl der Senatoren und Volkstribunen, Abstimmungsart der Volksversammlungen, Größe
  des römischen Gebiets um 500 v. Chr.

## Adding a chapter or round

1. Branch `increment/<stufe>` von `main`; `npx --no -- lernapps plan new <name>`.
2. Kompetenzen aus `map/latein.yaml` mit id und Wortlaut übernehmen; Kapitelordner nach „Competencies“ mit
   `chapter.yaml`; in `src/app.yaml` unter `chapters` anfügen.
3. Ereignisse in `daten/ereignisse.yaml` mit `kapitel: <n>` und `stand` anfügen, das Kapitel in `KAPITEL` von
   `scripts/zeitleiste.ts` eintragen; `node scripts/zeitleiste.ts`; den neuen
   Überblick `zeitleiste-gesamt-<n>.svg` auf der ersten Seite des Kapitels, Ausschnitte `zeitleiste-k<n>-…` auf den
   Seiten (Spanne im Skript eintragen).
4. Karte und Verfassungsschaubild als neue Stufe zeichnen (Farben oben), alte Dateien bleiben.
5. Je Seite ein Steckbrief und die Abschnitte von „Content structure“; ab 7-8 dürfen Quellenzitate (`quote`) dazu.
6. Neue lateinische Wörter mit Makrons in Wiktionary prüfen und in die Tabelle oben eintragen (eine Bedeutung).
7. Zwei Prüfer: Lernenden-Check und fachliche Prüfung (Geschichts-/Lateinlehrkraft).
8. `npx --no -- lernapps check`, Commit (Conventional Commits), PR.

## Rules learned from mistakes

Übernommen aus den Latein-Apps #528, #540, #541:

1. Übungsfelder (Frage, Option, info, explanation, Paare, cue) zeigen kein Markdown, also keine Sternchen.
2. Übungswörter sind andere als die Beispiele der Erklärung.
3. Rechte Seiten bei `matching` haben höchstens etwa 35 Zeichen (360 px).
4. Ist eine falsche Option „auch richtig“, sagt das `info` es sofort.
5. Tabellen haben bei 360 px höchstens 2 Spalten, wenn eine lange Fachwörter enthält.
6. Jedes Wort einer Übung steht vorher auf der Seite (`vocabulary` „Wörter für die Übungen“).
7. Kein Bild zeigt die Lösung einer Übung auf derselben Seite.
8. Nur eindeutige Beispiele: Jedes passt nur zu einem Fall.
9. Richtige Option nicht immer an derselben Stelle: Die Laufzeit mischt nicht.
10. Ein Bild erklärt jede Form und Farbe im Text oder in der Bildunterschrift.
11. Zuordnung und Reihenfolge melden nur „n von m richtig“: die `explanation` erklärt jede Paarung.
12. Ein wachsendes Bild zeigt nichts vor seiner Zeit.

Aus den Prüfungen der Musterseite `koenige`:

13. Jede Markierung im Bild steht in der Legende (auch der weiße, gestrichelte Punkt).
14. Unten in jedem SVG mindestens 50 px frei, sonst verdeckt das Lizenz-Badge bei 360 px die Legende.
15. „Sage“ für Erzählungen, „überliefert“ für Daten; „überliefert“ beim ersten Vorkommen erklären („weitererzählt und
    viel später aufgeschrieben“). 753 v. Chr. ist eine spätere Berechnung, nicht Sage.
16. Rechnen über Christi Geburt: feste Zeitpunkte („vom Anfang des Jahres … bis zum Anfang …“), kein Lebensalter;
    ein durchgerechnetes Beispiel (3 v. Chr. bis 3 n. Chr. = 5 Jahre) steht vorher in der Erklärung.
17. Den Merke-Kasten nicht wörtlich als Richtig/Falsch abfragen.
18. Rechenaufgaben bekommen eine Rückmeldung für den Ablesefehler am Bild (z. B. 500 statt 509).
19. Bildunterschrift nennt nur, was das Bild zeigt („Rom und seine Nachbarn“, nicht „Karte der römischen Herrschaft“,
    solange keine Herrschaft eingezeichnet ist).
20. Die Zählung nach Christi Geburt ist nachantik: Das sagt die Seite, wo *ante Chrīstum nātum* vorkommt.
