---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, null until chosen in Explore. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 1, plan-file: 1 }
---

# Plan: latein-roms-weg, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-11-30. Explore, Plan, Code, Commit.*

## Goal

Lernende im 1. und 2. Lernjahr Latein ordnen die Königszeit und die frühe Republik auf einer Zeitleiste ein. Sie
erklären, warum die Römer den König vertrieben und wie Senat, Konsuln, Volksversammlung und Volkstribunen
zusammenwirkten. Die erste Version ist Kapitel 1 von 5 der Strang-App „Roms Weg: Zeitleiste und Karte“.

## Key decisions

- Archetyp `explainer`: Kapitel aus Seiten mit Erklärung und Übungen; Zeitleiste, Karte und Verfassungsschaubild als
  Bilder, Übungen mit den eingebauten Typen. Kein Spiel, kein Trainer (Auftrag lernapps/apps#542).
- Strang-App `latein/antike-kultur`, App-ID = Repo = Katalog-ID `latein-roms-weg` (Auftrag).
- Erste Version = nur Kapitel 1 (Stufe 5-6); Kapitel 2–5 später als `increment/<stufe>` (Auftrag).
- Kapitel 1 = Wiederholungsseite + 4 Seiten, je Baustein 2 Seiten; sonst werden die Seiten länger als 350 Wörter (guess, vom Creator freigegeben).
- Zeitleiste zweifach: auf Seite 1 einmal die ganze Spanne 753 v. – 476 n. Chr. maßstäblich als Überblick mit
  Markierung „Hier stehen wir“; auf den Kapitelseiten ein beschrifteter Ausschnitt („Ausschnitt, vergrößert“, Kap. 1:
  800–200 v. Chr.). Beide aus `daten/ereignisse.yaml` (Creator).
- Die SVGs der Zeitleiste erzeugt `scripts/zeitleiste.ts` aus `daten/ereignisse.yaml` (außerhalb von `src/`, weil der
  Build unbenutzte Datendateien ablehnt); spätere Kapitel fügen nur Datensätze an (guess).
- Kein `timeline`-Block: Er zeigt alle Datensätze, also auch spätere Ereignisse („nichts vor seiner Zeit“) (guess).
- Steckbriefe als `table` mit 2 Spalten (Zeilenköpfe), letzte Zeile „Sage oder Geschichte?“ (guess).
- Lucretia: „Ein Sohn des Königs tat der Römerin Lucretia schweres Unrecht an. Lucretia starb, und ihr Tod empörte die
  Römer.“ Als Sage gekennzeichnet; keine Übung fragt nach dem Unrecht oder ihrem Tod, nur nach der Folge (Creator).
- Rutenbündel (fasces) beim ersten Vorkommen erklären; Patrizier und Plebejer als die zwei Stände einführen, bevor die
  Tribunen kommen (Creator).
- Sprache nur Deutsch; Aussehen durch den Archetyp festgelegt (Auftrag, Archetyp).
- Kein `scope`: Die App hat keine `open-task`; der Tutor richtet sich nach den Seiten (guess).

## Notes

**Strang:** `latein/antike-kultur` (Lernlandkarte Latein, `map/latein.yaml` in lernapps/apps; Karte unverändert).
Latein als 2. Fremdsprache; Stufe 5-6 = 1. und 2. Lernjahr; Katalog `grades: [6, 7, 8]`.

**Kompetenzen nach Kapiteln** (Wortlaut der Karte):
- Kapitel 1 „Von den Königen zur Republik“ (5-6), erste Version:
  - `koenigszeit-und-republik` – „Ich kann erzählen, wie Rom nach der Sage von Königen regiert wurde und warum die
    Römer die Republik gründeten.“ (requires `gruendungsmythos`) → Seiten `koenige`, `vertreibung`
  - `senat-und-magistrate` – „Ich kann die Aufgaben von Senat, Volksversammlung, Konsuln und Volkstribunen in der
    Republik erklären.“ (requires `koenigszeit-und-republik`, `patrone-und-klienten`) → Seiten `senat-konsuln-volk`,
    `volkstribunen`
  - Wiederholungsseite „Das brauchst du hier“: `recap: [latein/gruendungsmythos, latein/patrone-und-klienten]`
    (beide 5-6, geübt in den Apps zu #541 und #540; mit der Karte geprüft).
- Später: Kap. 2 Karriere und Krise der Republik (7-8: `cursus-honorum`, `ende-der-republik`,
  `augustus-und-prinzipat`); Kap. 3 Vom Stadtstaat zum Weltreich (7-8: `roemisches-militaer`, `punische-kriege`,
  `provinzen-und-imperium`, `roemer-in-germanien`); Kap. 4 Kaiserzeit, Christentum und Epochen (9-10:
  `kaiserzeit-und-christentum`, `epochen-der-roemischen-geschichte`, `autoren-und-werke`); Kap. 5 Herrschaft und
  Recht (9-10: `roemisches-recht`, `roemischer-herrschaftsanspruch`).

**Didaktik:** Zeitleiste und Karte der römischen Herrschaft wachsen nebeneinander; Personen-Steckbriefe führen durch die
Seiten; das Verfassungsschaubild (Senat, Magistrate, Volk) wächst und ändert sich später zur Kaiserzeit. In Kapitel 1
wächst die Karte kaum (Rom eine Stadt in Latium); die Ausdehnung kommt in Kapitel 3.

**Wie Lernende hinkommen und welche Fehlvorstellung die Rückmeldung fängt:**
- `koenigszeit-und-republik`, Seite `koenige`: Sie lesen die Zeitleiste und rechnen Abstände selbst aus (753 − 509).
  Fehlvorstellungen: „Eine größere Zahl v. Chr. ist später“, „es gab ein Jahr 0“, „die sieben Könige sind belegt“.
- `koenigszeit-und-republik`, Seite `vertreibung`: Sie bringen die Sage in eine Reihenfolge und leiten aus dem
  Verhalten des Königs ab, was die Römer danach nicht mehr wollten. Fehlvorstellungen: „509 ist genau belegt“,
  „Republik heißt Demokratie“.
- `senat-und-magistrate`, Seite `senat-konsuln-volk`: Sie wenden die zwei Regeln (ein Jahr, zu zweit) auf Fälle an.
  Fehlvorstellungen: „Der Senat ist ein Parlament wie der Bundestag“, „alle Menschen durften abstimmen“, „ein Konsul
  entscheidet allein“.
- `senat-und-magistrate`, Seite `volkstribunen`: Sie entscheiden in Fällen, ob ein Tribun einschreiten kann.
  Fehlvorstellungen: „Ein Volkstribun ist ein Konsul fürs Volk“, „Plebejer waren Sklaven oder alle arm“.

**Üben (Muster Geschichte und Fremdsprachen):** Chronologie über Reihenfolge und Rechnen mit Jahreszahlen (`ordering`,
`number`); Begriffe mit `matching` und `language-task` (`write`, `gap`, Makrons nicht verlangt); Fälle mit
`single-choice`; Sage oder Geschichte mit `true-false` und Hinweis.

**Umfang:** Drin: Königszeit nach der Sage (sieben Könige nach Livius), Vertreibung des Tarquinius Superbus 509 v. Chr.
(Überlieferung), Lucretia (Sage), Senat, Konsuln (Annuität, Kollegialität), Volksversammlung, SPQR, die zwei Stände,
Volkstribunen, Ständekämpfe ca. 494–287 v. Chr. Draußen: cursus honorum, Prätoren, Zensoren, Diktator (Kap. 2), Kriege
und Ausdehnung (Kap. 3), Gründungssage (nur Wiederholung, #541), Alltag (#540), Caesars Text (#538), Latein in Europa
(#543). Zeitspanne der Zeitleiste: 753 v. – 476 n. Chr.; Kap. 1 trägt 753, 509, 494, 287 v. Chr. ein. Sprache: Deutsch.

**Quellen (geöffnet am 30.11.2026):**
- Livius, Ab urbe condita 2,1 (jährliche Ämter; Schwur, keinen König zu dulden; zwei Konsuln), 2,7 (Valerius senkt die
  Rutenbündel vor der Volksversammlung), 2,32 (Auszug 494, Menenius Agrippa, Fabel vom Magen) – lateinischer Text,
  thelatinlibrary.com/livy/liv.2.shtml.
- de.wikipedia.org: Ständekämpfe, Volkstribun (494 als Überlieferung, Veto „ich verbiete“, sakrosankt, 287), Lex
  Hortensia, Secessio plebis, Lucretia, Lucius Iunius Brutus (Sage; erstes Konsulpaar mit Collatinus), Publius Valerius
  Poplicola („mehr sagenhafte als historische Figur“), Agrippa Menenius Lanatus, S.P.Q.R., Römischer Senat.
- Makrons: en.wiktionary.org, geprüft: rēx, Rōma, Rōmulus, rēs pūblica, cōnsul, senātus, senātor, magistrātus,
  tribūnus plēbis, plēbs, patricius, populus, comitia, concilium, vetō, collēga, līctor, fascēs, imperium, lēx,
  Rōmānus, Senātus Populusque Rōmānus, superbus, Tarquinius, Brūtus, Lūcius, Iūnius, Pūblius, Valerius, Pūblicola,
  Menēnius, Agrippa, Lucrētius (also Lucrētia, kurzes u), Etrūscus, Latium, Sabīnus, Pompilius. „Numa“ ohne Eintrag →
  nur deutsch.
- Schwester-Apps: latein-goetter-helden (753 v. Chr. als Überlieferung, Rechnen v. Chr.), latein-familie-in-rom
  (patrōnus/cliēns, Stände).
- Nicht geprüft, darum weggelassen: Zahl der Senatoren, Zahl der Volkstribunen, Abstimmungsart der Volksversammlungen,
  Größe des römischen Gebiets um 500 v. Chr.

**Bilder:** alle selbst gezeichnet als SVG, CC BY 4.0.

**Prüfungen in Code (behoben):**
- Musterseite, fachlich: 753 als Überlieferung, Kartentitel, nachantike Zählung, Rechenaufgabe ohne Lebensalter.
- Musterseite, Lernenden-Check: Legende, Achse, Badge-Rand, Karte mit Bezug, „überliefert“ erklärt, Beispiel über
  Christi Geburt, Merke nicht wörtlich abgefragt, Rückmeldung für Ablesefehler, Textlast gekürzt.
- Kapitel, fachlich: vetō-Aussprache, Menenius Agrippa als Senator, Demokratie-Vergleich, Tribunenwahl „später“, Veto-
  Übung ohne Bildlösung, Fabel mit Aufgabe des Magens, Rutenbündel, Wiederholungsseite (säugte, Patron, Remus).
- Ganze App, Lernenden-Check: Übergänge, typische Fehler in Lückenaufgaben, Einstieg Senat ohne vorweggenommene
  Antwort, Volkstribunen ohne Wiederholung der Stände, Brutus als Kollege von Publicola, 476 erklärt.
- Grenzen der Laufzeit: Zuordnung/Reihenfolge melden „n von m“, Richtig/Falsch zeigt den hint – die explanation gibt
  den Grund. Start-Knopf führt zur ersten Inhaltsseite, nicht zur Wiederholungsseite.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live: at
      their own address, free and public, and once listed as a copy on lernapps.net. Say that the technical part
      (GitHub) comes at the end and that you do it.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and read the learning map of the subject as it says. The creator brings
      the content themselves (material, a word list, the pages): note under "Notes" which competencies of the map it
      covers. Else write the skill's assignment, with its story; the creator's yes answers the topics Content and
      Amount. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says: read the README of each archetype in question, then tell the
      creator in plain words what the chosen one can and cannot do. Write the archetype and its reason under "Key
      decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Plan: freigegeben (5 Seiten inkl. Recap, Steckbriefe, Livius-Belege, Weglassungen – sehr gut). Lucretia: weicher, aber ehrlich, ohne Tötungsart. Zeitleiste: beides, klar getrennt: ganze Spanne maßstäblich als Überblick auf Seite 1, auf den Kapitelseiten ein ausdrücklich beschrifteter Ausschnitt; beide aus derselben ereignisse.yaml.

### Answers

- Goal: „Ich kann die römische Geschichte von der Königszeit bis zur Spätantike auf einer Zeitleiste ordnen und erklären, wie aus einer Stadt mit Senat, Kaiser und Recht ein Weltreich wurde.“ (Leitidee im Auftrag #542)
- Learners: Latein als 2. Fremdsprache am Gymnasium; Stufen 5-6, 7-8, 9-10; 5-6 = 1. und 2. Lernjahr (Auftrag). Vorwissen: Gründungsmythos (#541), Patrone und Klienten (#540).
- Model and focus: „Eine Zeitleiste (753 v. Chr. bis 476 n. Chr.) und eine Karte der römischen Herrschaft wachsen nebeneinander. Personen-Steckbriefe führen durch die Kapitel. Ein Verfassungsschaubild (Senat, Magistrate, Volk) verändert sich von der Republik zur Kaiserzeit.“ (Auftrag)
- Hurdles: „Die Königszeit ist weitgehend Überlieferung … Senat (Rat, kein Parlament im heutigen Sinn) … Keine Gleichsetzung mit heutiger Demokratie, aber Vergleich erlaubt. Daten v. Chr. erklären (rückwärts zählen).“ (Auftrag)
- Content: aus Quellen, vom Assistenten geschrieben; kein eigenes Material (Auftrag: „gegen map/latein.yaml geprüft“).
- Amount: „Erste Version = nur Kapitel 1 (5-6). … Höhere Stufen kommen später als increment/<stufe>.“ „Plan: freigegeben (5 Seiten inkl. Recap …)“ (Creator)
- Languages: Deutsch (gemeinsame Regeln der Latein-Apps).
- Look and feel: fixed by the archetype.
- Terms: „Zeitleiste“, „Karte der römischen Herrschaft“, „Verfassungsschaubild“, „Steckbrief“; Namen deutsch, Latein mit Makrons nur, wo Latein gezeigt wird (Auftrag, gemeinsame Regeln).
- Finding the app: Römische Republik, Senat, Konsuln, Volkstribunen, Königszeit, Zeitleiste Rom, Latein 1. Lernjahr (guess, aus dem Auftrag abgeleitet).

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read. After the yes you work on your own.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Plan: freigegeben (5 Seiten inkl. Recap, Steckbriefe, Livius-Belege, Weglassungen – sehr gut). Nächster Halt: Musterseite (b).

### Content method

**Aufbau:** Strang-App, `src/app.yaml` mit `strand: latein/antike-kultur`, `languages: [de]`. Kapitel 1
`src/koenige-republik/` (Titel „Von den Königen zur Republik“), Seiten in dieser Reihenfolge:

| Seite | Kompetenz | Voraussetzung, die die App nicht übt |
|---|---|---|
| `das-brauchst-du` | `recap: [latein/gruendungsmythos, latein/patrone-und-klienten]` | – |
| `koenige` | `koenigszeit-und-republik` | `gruendungsmythos` → Wiederholungsseite |
| `vertreibung` | `koenigszeit-und-republik` | – |
| `senat-konsuln-volk` | `senat-und-magistrate` | `patrone-und-klienten` → Wiederholungsseite |
| `volkstribunen` | `senat-und-magistrate` | `patrone-und-klienten` → Wiederholungsseite |

Spätere Kapitel: `src/republik-krise/` (7-8), `src/weltreich/` (7-8), `src/kaiserzeit/` (9-10), `src/herrschaft-recht/`
(9-10).

**Abschnitte jeder Seite** (ids fest, Titel passend): `einstieg` (Steckbrief der Person der Seite, „Auf dieser Seite
lernst du …“, leichte Einstiegsaufgabe mit Begründung) → `erklaerung` (kurze Texte mit dem wachsenden Bild; Kasten
„Merke“ bei typischen Irrtümern) → `woerter` (`vocabulary` „Wörter für die Übungen“, Aussprachehinweis als Text davor)
→ `uebung` (5 Übungen leicht → schwer; letzte Zeile: was als Nächstes kommt). Die Wiederholungsseite hat nur
`einstieg` mit Selbstcheck, `erinnerung` und 2 Übungen.

**Engagement je Seite:**
- `das-brauchst-du`: Einstieg Selbstcheck mit beiden „Ich kann“-Sätzen; Wechsel Lesen → 2 Kurzaufgaben; Belohnung „Du
  bist bereit für die Zeitleiste“; Geschichte: Wir starten eine Reise auf der Zeitleiste in Rom 753 v. Chr.
- `koenige`: Einstieg „Was war früher: 753 v. Chr. oder 509 v. Chr.?“ (Rückwärtszählen); Wechsel Bild
  (Zeitleiste-Überblick, Ausschnitt, Karte) → Text → rechnen; Belohnung: Lernende können Jahre v. Chr. ordnen und
  Abstände rechnen; Geschichte: Steckbrief Numa Pompilius, Ende „Der siebte König wurde der letzte“.
- `vertreibung`: Einstieg „Ein Anführer befiehlt nur noch und hört niemandem zu. Was würdest du tun?“; Wechsel Erzählung
  → Reihenfolge legen → Begriff rēs pūblica; Belohnung: Lernende erklären, warum die Römer keinen König mehr wollten;
  Geschichte: Steckbrief Brutus, Ende „Wer regiert jetzt?“.
- `senat-konsuln-volk`: Einstieg „Wie verhindert ihr, dass euer Klassensprecher zu mächtig wird?“; Wechsel Schaubild →
  Fälle entscheiden → Vergleich heute; Belohnung: Lernende wenden die zwei Regeln (ein Jahr, zu zweit) an; Geschichte:
  Steckbrief Valerius Publicola, Ende „Und die Plebejer?“.
- `volkstribunen`: Einstieg „Was können viele Schwache tun, wenn die Mächtigen nicht zuhören?“; Wechsel Erzählung
  (Auszug, Fabel) → Schaubild wächst → Veto-Fälle; Belohnung: Kapitel-Rückblick „Das kannst du jetzt“ mit allen vier
  Ereignissen auf der Zeitleiste; Geschichte: Steckbrief Menenius Agrippa, Ausblick auf Kapitel 2 (Ämterlaufbahn).

**Muster (je Kompetenz):**
- Jahre v. Chr. ordnen und rechnen (`koenigszeit-und-republik`): `ordering` von Jahreszahlen, die nicht auf dem Bild
  stehen; `number` für Abstände (z. B. Dauer der Königszeit), `mistakes` für „abgezogen statt addiert“ bei v./n. Chr.
  und „größer = später“. Daten aus `daten/ereignisse.yaml`.
- Sage oder Geschichte (`koenigszeit-und-republik`): `true-false` mit `hint` („509 ist durch Funde belegt“ → falsch).
- Ablauf einer Überlieferung (`koenigszeit-und-republik`): `ordering` der Schritte (Hochmut des Königs → Unrecht an
  Lucretia → Empörung → Vertreibung → Schwur → zwei Konsuln); keine Frage nach dem Unrecht selbst oder ihrem Tod.
- Begriffe (beide): `matching` Latein → Deutsch (rechte Seite ≤ 35 Zeichen) und `language-task` `write`/`gap` mit
  `form: { accents: ok, case: ok }`, Aufgabentext „Längezeichen (ā, ē …) musst du nicht schreiben.“, `mistakes`.
- Einrichtung → Aufgabe (`senat-und-magistrate`): `matching` (Senat → berät, Konsuln → führen das Heer …).
- Fälle entscheiden (`senat-und-magistrate`): `single-choice` mit Fall („Ein Konsul will …, der andere sagt Nein“;
  „Ein Konsul lässt einen Plebejer verhaften – was kann ein Volkstribun tun?“), `info` mit Grund je Option.
- Vergleich heute (`senat-und-magistrate`): `multiple-choice` „Wer durfte in der Volksversammlung abstimmen?“,
  `true-false` „Der Senat war ein Parlament wie der Bundestag.“

**Bilder** (alle eigene SVG in `src/images/`, CC BY 4.0, 640 breit, Schrift ≥ 24, Namen 30, Legende unten links,
unten rechts frei):
- `zeitleiste-gesamt-1.svg` (Seite `koenige`): Achse 753 v. – 476 n. Chr. maßstäblich (1 px ≈ 2 Jahre), Marke „Christi
  Geburt“, Pfeil der Zählrichtung „v. Chr.: rückwärts zählen“ links, „n. Chr.: vorwärts“ rechts; Kapitel-1-Abschnitt
  (753–287) farbig, Rest grau, Schild „Hier stehen wir“. Lernhandlung: Lernende sehen, wie kurz Kapitel 1 im Ganzen ist
  und dass die Jahre v. Chr. zur Mitte hin kleiner werden; danach ordnen sie Jahre. Spätere Kapitel: `-2` … färben
  ihren Abschnitt.
- `zeitleiste-k1-1.svg` … `-3.svg` (Ausschnitt 800–200 v. Chr., Titel „Ausschnitt, vergrößert“): `-1` Seite `koenige`
  (753, Band Königszeit gestrichelt = Sage), `-2` Seite `vertreibung` (+509, Band Republik), `-3` Seite `volkstribunen`
  (+494, +287, Klammer Ständekämpfe). Punkt = Ereignis, Band = Zeitabschnitt, gestrichelt = Sage/Überlieferung.
  Lernhandlung: Lernende lesen ab, was wann geschah, und rechnen Abstände; die Übungen nutzen andere Zahlen oder das
  Rechnen, nie das Ablesen.
- Erzeugt von `scripts/zeitleiste.ts` aus `daten/ereignisse.yaml` (Felder `jahr` – negativ = v. Chr., `titel`,
  `kapitel`, `art` – ereignis/abschnitt, `bis`, `sage` – ja/nein). Neues Kapitel: Datensätze anfügen, Skript laufen
  lassen, neue Dateien einbinden. Jedes Faktum steht einmal in der Datei.
- `karte-1.svg` (Seite `koenige`): Italien schematisch, Tiber, Rom (roter Punkt) in Latium, Nachbarn Etrusker
  (nördlich des Tiber), Sabiner, Latiner; Meer blau. Lernhandlung: Rom war eine Stadt unter vielen; das Gebiet wächst
  erst ab Kapitel 3 (`karte-2` Italien um 270 v. Chr. usw.).
- `verfassung-1.svg` (Seite `senat-konsuln-volk`): drei Kästen – Volksversammlung (blau, unten), zwei Konsuln (rot,
  oben, zwei Figuren), Senat (lila, Seite); Pfeile „wählt für 1 Jahr“, „berät“, „beschließt Gesetze“. `verfassung-2.svg`
  (Seite `volkstribunen`): + Volkstribunen (grün) mit Pfeil „Veto!“ zu den Konsuln, Volksversammlung geteilt in
  „Patrizier und Plebejer“ und „nur Plebejer“. Lernhandlung: Lernende verfolgen, wer wen wählt und wer wen bremst,
  und entscheiden danach Fälle. Später: `-3` Ämterleiter (Kap. 2), `-4` Prinzipat (Kaiser über allem).
- Kein Bild beantwortet eine Übung seiner Seite. Jede Form und Farbe erklärt der Text oder die Bildunterschrift.

**Steckbriefe:** `table` mit `rowHeaders` (2 Spalten): Name, Lebte, Bekannt für, Quelle (z. B. Livius), Sage oder
Geschichte? Personen: Numa Pompilius, Lucius Junius Brutus, Publius Valerius Publicola, Menenius Agrippa – alle als
„Überlieferung, vielleicht Sage“.

**Keine Komponente:** Alles geht mit eingebauten Blöcken und Übungen (`prefer-built-in-block`).

**Ein späteres Kapitel anfügen:** Branch `increment/<stufe>`, `lernapps plan new`; Ordner nach obiger Liste; Ereignisse
in `ereignisse.yaml`, Skript, neue Ausschnitte; Karte und Verfassungsschaubild als neue Stufe; Steckbrief je Seite;
gleiche Abschnitte.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first, then change every place it holds for
  (`feedback-applied-everywhere`).
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite koenige/koenige: ereignisse.yaml und scripts/zeitleiste.mjs (Überblick zeitleiste-gesamt-1, Ausschnitt zeitleiste-k1-1), karte-1.svg, Steckbrief Numa, Wortblock, Einstieg und 5 Übungen; zeigt Zeitleiste lesen und Jahre v. Chr. rechnen
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] **Checkpoint:** the pattern page. Load skill `lernapps-learner-check` and do its learner check on the page. Fix
      what it finds. Then show the creator the page and ask whether the others may follow it. Stop and wait. A
      change: change the pattern first.
      Creator: Musterseite „Sieben Könige“: Ja, freigegeben – die übrigen Seiten nach diesem Muster. Rechenaufgaben sparsam (eine pro Seite reicht). Auf der Tribunen-Seite die Fabel des Menenius Agrippa als Erzählung, die Deutung als Übung. Lucretia wie besprochen.
- [x] Wiederholungsseite das-brauchst-du: Selbstcheck gruendungsmythos und patrone-und-klienten, Erinnerung, 2 Kurzaufgaben
- [x] Seite vertreibung: Tarquinius Superbus, Lucretia als Sage, Brutus, Schwur, 509, rēs pūblica; zeitleiste-k1-2, Steckbrief Brutus, 5 Übungen
- [x] Seite senat-konsuln-volk: verfassung-1.svg, Senat, zwei Konsuln für ein Jahr, Volksversammlung, SPQR, Rutenbündel, Vergleich heute; Steckbrief Valerius Publicola, 5 Übungen
- [x] Seite volkstribunen: zwei Stände, Auszug 494, Fabel vom Magen, Veto, 287; verfassung-2.svg, zeitleiste-k1-3, Steckbrief Menenius Agrippa, 5 Übungen, Kapitel-Rückblick
- [x] Fachliche Prüfung (Geschichts-/Lateinlehrkraft, eigener Sub-Agent) des ganzen Kapitels; Befunde beheben
<!-- tasks: pages (5 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds and write under "Notes" what you
      fixed.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says. Ask for the repository's name and
      every click only the creator can make, in one message.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: PR #1 ist gemerged (main = 61bc8fdc7e2866ad53c656ee115cdc1d24aaeb05, Merge-Commit).
- [x] (skipped: Der Mensch hat PR #1 selbst zusammengeführt (Merge-Commit statt Squash); den Pages-Lauf 46499801424 habe ich bis zum Erfolg beobachtet.) Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: `work` into `main` as one squash commit,
      the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm that the app shows. Never use a derived address.
- [x] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [x] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
# yaml-language-server: $schema=https://lernapps.net/apps/schemas/entry.v1.schema.json
title: "Roms Weg: Zeitleiste und Karte"
subject: latein
strand: latein/antike-kultur
grades: [6, 7, 8]
summary: >-
  Auf einer Zeitleiste reist du durch Roms Geschichte. Kapitel 1 erzählt von den sieben Königen nach der Sage, der
  Vertreibung des letzten Königs und der Republik mit Senat, Konsuln, Volksversammlung und Volkstribunen. Du ordnest
  Jahre vor Christi Geburt, entscheidest Fälle und übst die lateinischen Begriffe.
url: https://rdmueller.github.io/latein-roms-weg/
creator: { name: "Ralf D. Müller", url: "https://github.com/rdmueller" }
keywords: [Römische Republik, Königszeit, Senat, Konsuln, Volkstribunen, Zeitleiste, SPQR]
source: https://github.com/rdmueller/latein-roms-weg
fitness:
  account: false
  install: false
  storage: device
  thirdParty: none
  checked: false
```

## Retrospective

### Phases reached

commit; Checkpoints Recherche, Plan, Musterseite und Veröffentlichen bestanden; veröffentlicht (main 61bc8fd, Pages
grün, https://rdmueller.github.io/latein-roms-weg/ geprüft). Listing-Pull-Request offen (stellt der Orchestrator).

### Creator turns after the plan

6: (1) Fund plan-file bestätigt, ohne Plan-Datei weiter committen; (2) Musterseite freigegeben, eine Rechenaufgabe je
Seite, Fabel als Erzählung, Deutung als Übung; (3) Ausnahme für einen Plan-Commit mit `--no-verify` (vom Auto-Mode
abgelehnt); (4) Orchestrator committet die Plan-Datei, Inhalt schicken; (5) Plan-Commit erledigt, CI beobachten;
(6) PR gemergt, App prüfen, Retrospektive. Vier davon betrafen nur den Tooling-Fehler beim Plan-Commit.

### Where I had to guess

- Zwei Seiten je Baustein (Textlast), Steckbriefe als Tabelle, kein `timeline`-Block, kein `scope` (Key decisions).
- Zeitleisten-SVGs per eigenem Skript; die Daten mussten nach `daten/`, weil der Build unbenutzte Dateien in
  `src/data/` ablehnt (Skills sagen dazu nichts).
- `@types/node` und `yaml` als devDependencies für das Skript ergänzt (nicht im Template).
- Karte und Verfassungsschaubild mit einmaligen Python-Skripten außerhalb des Repos gezeichnet; die SVGs sind die Quelle.
- Plan-Commits blockiert (plan-file vergleicht mit dem Init-Stand mit `<archetype>`); Plan blieb bis zum Commit durch
  den Orchestrator lokal.
- Init und Fallback-Kopie wurden vom Auto-Mode abgelehnt; init führte der Orchestrator aus.
- Der Mensch hat mit Merge-Commit statt Squash zusammengeführt.
- Die Pages-API ist über den Proxy gesperrt; Pages-Einstellung nicht geprüft, Veröffentlichung über den Pages-Lauf bestätigt.
