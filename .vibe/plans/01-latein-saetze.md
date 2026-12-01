---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, null until chosen in Explore. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs, written by the hook.
prePushFailures: 1
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 2 }
---

# Plan: latein-saetze, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-11-30. Explore, Plan, Code, Commit.*

## Goal

Lernende bauen und zerlegen lateinische Sätze: Sie bestimmen Satzglieder über Fragen (Wer? Wen? Wem? Wo? Wann? Wie?
Warum?), hängen Attribute an ihr Bezugswort, erkennen Nebensätze als ganze Bausteine und stellen alles in einem
Satzbild dar, das von Kapitel zu Kapitel wächst. Leitidee (Creator): „Ich weiß, dass ein lateinischer Satz aus
Satzgliedern um das Prädikat gebaut ist, und kann Satzglieder, Attribute und Nebensätze bestimmen und in einem
Satzbild darstellen.“

## Key decisions

- Archetyp `explainer` (vom Creator vor dem Start gesetzt): Satzlehre braucht Erklärung mit wachsendem Bild vor dem
  Üben; `quiz` hat keine Erklärseiten, `interactive` wäre ein einzelnes Modell ohne Kapitel.
- Strang-App `latein/satzlehre` (Creator), 4 Kapitel; erste Version Kapitel 1–3 (Stufe 5-6), Kapitel 4 (7-8)
  später als `increment/7-8` nach Go des Creators.
- Ein Bild für die ganze App: das **Satzbild**. Das Prädikat ist der Kern, Satzglieder docken mit ihrer Frage an,
  Attribute hängen an Bausteinen, ein Nebensatz dockt als ein Baustein mit eigenem kleinen Satzbild an
  (Einrückmethode). Gezeichnet von einem Vue-Baustein in HTML/CSS (kein SVG), damit es bei 360 px umbricht und groß
  lesbar bleibt (guess).
- Übungsbaustein `Satzglieder`: ein Satz in fertigen Wortgruppen; je Gruppe wählt man eine Rolle (oder das Wort, an
  dem sie hängt, oder Haupt-/Nebensatz). Kein eingebauter Block kann Rollen, die sich wiederholen, im Satz zuordnen
  (`matching` ist 1:1). Nach „Prüfen“ zeigt er das fertige Satzbild als Belohnung (guess).
- Wortgruppen sind vorgegeben, Lernende schneiden nicht selbst: Schneiden wäre ein zweiter Lernschritt und bei
  360 px fummelig (guess).
- Markierung wie in deutschen Schulbüchern verbreitet, immer Farbe **und** Linienart: Prädikat doppelt
  unterstrichen, Subjekt einfach, Objekt gestrichelt, adverbiale Bestimmung strichpunktiert, Prädikatsnomen
  doppelt-gestrichelt am Prädikat, Attribut gewellt (guess).
- Geschichte: erfunden, ein Ort mit wiederkehrenden Kindern (Klasse 6): Claudia (11) und ihr Freund Titus (12) im
  Hafen von Ostia; Claudias Vater ist Händler (mercātor) und wartet auf ein Schiff (guess, Begründung unter Notes).
- Sprache nur Deutsch (Creator: Reflexionssprache), Latein mit Makrons, Aussprache restituiert, keine Audiodateien
  (keine Stimme für Latein).
- Wortschatz nur aus den Schwester-Apps mit gleicher Bedeutung: Nomen der a-/o-/3. Deklination (#529 Kap. 1),
  Verben Präsens/Imperfekt/v-u-Perfekt/esse/posse (#531 Kap. 1+2), Pronomen #530 Kap. 1 (Creator).
- Kein `generated`, kein `scope`, keine `open-task` (guess; wie die Schwester-Apps).

## Notes

**Strang:** `latein/satzlehre` (Karte `map/latein.yaml` in lernapps/apps, gelesen 2026-11-30). Die Karte sagt
`explainerFocus: competency`; der Creator will trotzdem eine Strang-App.

**Kompetenzen nach Kapitel** (ids und „Ich kann …“ aus der Karte, nicht umformuliert):

Kapitel 1 `praedikat` „Das Prädikat und seine Bausteine“ (5-6)
- `das-brauchst-du` (Wiederholung): `recap: [latein/personalendungen, latein/kasus-numerus-genus,
  latein/esse-und-posse, latein/imperativ]` – Links auf #531 und #529.
- `subjekt-und-praedikat` – „… Subjekt und Prädikat bestimmen und erkennen, wenn das Subjekt im Prädikat steckt.“
- `objekte` – „… Akkusativ- und Dativobjekte erkennen und übersetzen.“
- `adverbiale-bestimmung` – „… adverbiale Bestimmungen erkennen und sagen, ob sie Ort, Zeit, Art und Weise oder Grund
  angeben.“
- `praedikatsnomen` – „… ein Prädikatsnomen bei esse erkennen und übersetzen, zum Beispiel Marcus servus est.“
- `satzarten` – „… Aussagesatz, Fragesatz und Aufforderungssatz unterscheiden.“

Kapitel 2 `zusammen` „Was zusammengehört“ (5-6)
- `wiederholung` (Wiederholung): `recap: [latein/adjektive-a-o-deklination]` – Link auf #529.
- `attribut` – „… Attribute erkennen und dem Wort zuordnen, das sie näher bestimmen.“
- `kng-kongruenz` – „… mit der KNG-Regel … erkennen, welches Adjektiv zu welchem Substantiv gehört, auch wenn sie weit
  auseinander stehen.“

Kapitel 3 `satz-im-satz` „Sätze im Satz“ (5-6)
- `hauptsatz-und-nebensatz` – „… Hauptsätze und Nebensätze an Konjunktionen und Subjunktionen unterscheiden.“
- `adverbialsaetze-indikativ` – „… Nebensätze mit Subjunktionen wie postquam, dum, quod, quia und quamquam als
  temporal, kausal oder konzessiv bestimmen und übersetzen.“
- `konditionalsaetze` – „… ein Bedingungsgefüge mit si oder nisi im Indikativ (Realis) erkennen und übersetzen.“

Kapitel 4 (7-8, später): `praedikativum`, `relativsatz`, `relativischer-satzanschluss`, `fragesaetze`.

**Reihenfolge geprüft** an `requires`: subjekt-und-praedikat ← personalendungen, kasus-numerus-genus (Recap);
objekte, adverbiale-bestimmung, attribut, hauptsatz-und-nebensatz ← subjekt-und-praedikat; praedikatsnomen ←
esse-und-posse (Recap); satzarten ← imperativ (Recap); kng-kongruenz ← adjektive-a-o-deklination (Recap Kap. 2),
attribut; adverbialsaetze-indikativ ← hauptsatz-und-nebensatz; konditionalsaetze ← adverbialsaetze-indikativ.
Später: relativsatz ← relativpronomen (#530 Kap. 3, noch nicht gebaut), fragesaetze ← interrogativpronomen (dto.).

**Seiten und Voraussetzungen, die die App nicht übt:** jede Seite in Kap. 1 braucht Formen aus #529/#531 →
Sammel-Wiederholung „Das brauchst du hier“ am Kapitelanfang (je ein Satz + kleine Tabelle + Link, eine Übung).
Kap. 2 braucht bonus, bona, bonum → kurze Wiederholung. Kap. 3 braucht nur Kap. 1/2. Präpositionen
(`praepositionen`, #533) erklärt die App nicht: ein Präpositionalausdruck steht mit Bedeutung als Ganzes in der
Wortliste („in forō – auf dem Marktplatz“).

**Didaktik (Creator):** Satzglieder sind Bausteine, die am Prädikat andocken; man findet sie mit Fragen. Attribute
hängen an anderen Bausteinen. Nebensätze sind ganze Satzmodelle, die als ein Baustein andocken (Einrückmethode).
Das Satzbild wächst: Kap. 1 Kern + Satzglieder, Kap. 2 + Attribute, Kap. 3 + Nebensatz-Baustein; Kap. 4 kann
Relativsatz (Satzmodell, das an einem Wort hängt) und Prädikativum (Baustein mit zwei Andockstellen) anbauen.

**Wie Lernende hinkommen (herleiten, nicht ablesen) und welche Fehlvorstellung die Rückmeldung fängt:**
- subjekt-und-praedikat: Sie suchen erst das Verb, lesen an der Endung die Person ab und fragen „Wer?“; in vocat
  steckt „er/sie/es“. Fehler: Das erste Nomen ist das Subjekt (Mārcum vocat Claudia) / ohne Nomen gibt es kein
  Subjekt.
- objekte: Fragen „Wen oder was?“ (Akk.) und „Wem?“ (Dat.), Kasus an der Endung prüfen. Fehler: Stellung entscheidet
  wie im Deutschen; Dativ -ae/-ī mit Nom. Pl. verwechselt (alle Möglichkeiten nennen).
- adverbiale-bestimmung: Fragen Wo? Wann? Wie? Warum? an das Prädikat; drei Gestalten: Präpositionalausdruck, Adverb,
  Kasus ohne Präposition (nur als Beispiel: nocte). Fehler: Präpositionalausdruck als Objekt; Adverb als Attribut.
- praedikatsnomen: Bei esse fragt „Was ist er?“, das Nomen steht im Nominativ wie das Subjekt. Fehler: Prädikatsnomen
  für ein Akkusativobjekt halten; „est“ allein als „ist“ übersetzen ohne Ergänzung.
- satzarten: Satzzeichen, Fragewort (quis, quid, ubi, cūr) und Imperativ als Signale. Fehler: Imperativ-Plural für
  3. Person halten; jeder Satz mit Fragewort am Anfang… (Fragewort steht nicht immer vorn).
- attribut: Frage „Was für ein …?“ an einen Baustein, nicht ans Prädikat; Attribut zählt nicht als eigenes
  Satzglied. Fehler: Adjektiv als eigenes Satzglied bestimmen.
- kng-kongruenz: KNG des Nomens bestimmen, das Adjektiv mit gleichem KNG suchen, auch über Abstand; gleiche Endung ist
  kein Beweis (agricola bonus, rēx bonus, mercātōrem magnum). Fehler: Endungsgleichheit = Zugehörigkeit.
- hauptsatz-und-nebensatz: Subjunktion öffnet einen Nebensatz, der mit seinem Prädikat endet; Konjunktion (et, sed,
  nam) verbindet gleichrangige Sätze. Einrückmethode. Fehler: et als Nebensatzsignal; Nebensatz ohne Prädikat.
- adverbialsaetze-indikativ: Subjunktion → Sinnrichtung (temporal, kausal, konzessiv) → Frage Wann? Warum? Trotz
  wessen? Fehler: quamquam „weil“; postquam als Präposition „nach“. dum „während“ meist mit Präsens, auch wenn der
  Hauptsatz im Perfekt steht; dann übersetzt man mit Präteritum – kurz erklärt, nicht abgefragt (Creator). quod nur
  „weil“, nie doppeldeutig (Relativpronomen erst Kap. 4).
- konditionalsaetze: sī „wenn, falls“, nisi „wenn nicht“; beide Teile Indikativ = Realis. Fehler: sī mit „ob“
  übersetzen; nisi als „nicht“ allein.

**Umfang:** Drin: Satzglieder (Subjekt, Prädikat, Akk.-/Dat.-Objekt, adverbiale Bestimmung, Prädikatsnomen),
Satzarten (Aussage, Frage mit Fragewort, Aufforderung), Attribut (Adjektiv, Possessivpronomen), KNG über Abstand und
über Deklinationen, Haupt- und Nebensatz, Adverbialsätze im Indikativ (postquam, dum, quod, quia, quamquam),
Konditionalsatz Realis (sī, nisi). cum nur als Präposition (Creator). Draußen: Funktionen der Fälle (#533, auch Genitivattribut als eigene Kompetenz),
AcI/Partizipien/nd-Formen (#534), Konjunktiv-Nebensätze und cum + Konj. (#536), Satzbild als Übersetzungsverfahren
(#537), Fragepartikeln -ne/nōnne/num (Kap. 4). Wörter: nur die Wortlisten der Schwester-Apps (Verben: Präsens,
Imperfekt, v/u-Perfekt, esse, posse; Nomen: a-, o-, 3. Deklination ohne i-Stämme im Gen. Pl.; Pronomen: ego, tū,
nōs, vōs, is/ea/id, meus, tuus, noster, vester, suus), plus Adverbien, Subjunktionen und Präpositionalausdrücke,
jedes Lemma in Wiktionary geprüft. Sprache: Deutsch.

**Geschichte (guess):** Klasse 6 → erfundene Kinder an einem Ort. Ostia war der Hafen Roms (Wikipedia „Ostia
Antica“, geprüft). Claudia (11, lange dunkle Zöpfe, blaue Tunika) und Titus (12, kurze rote Haare, grüne Tunika)
helfen Claudias Vater, einem Händler (mercātor; ohne Namen, weil die Schwester-Apps die üblichen Namen schon
belegen). Kap. 1: Warten auf das Schiff am Hafen. Kap. 2: Das Schiff ist da, die Waren werden ausgeladen (große
Amphoren, schöne Stoffe: Adjektive). Kap. 3: Der Seemann erzählt vom Sturm (postquam, dum, quod; sī …). Kap. 4
(später): Wer hat die Amphore genommen? (Relativsatz, Fragesatz).

**Quellen:** Lernlandkarte Latein (lernapps/apps `map/latein.yaml`); Content-Guides der Schwester-Apps
rdmueller/latein-deklination, latein-konjugation, latein-pronomen (Wortlisten mit Wiktionary-Längen, Bedeutungen,
Bildsprache); en.wiktionary.org (`action=raw`, Kopfzeilen la-noun/la-verb/la-adv/head) für jedes neue Lemma;
Wikipedia (de) „Ostia Antica“ für den Ort. Kein Lehrplan nötig (Strang-App, Reihenfolge aus der Karte). Ungeprüft:
noch keine Einträge der Schwester-Apps im Katalog (lernapps/apps `entries/` hat keine Latein-App) → Wiederholungen
verlinken die Apps direkt.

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
- [x] (skipped: Archetyp vom Orchestrator vor dem Start gesetzt) Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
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
      Creator: Satzbild in HTML/CSS und Baustein Satzglieder mit drei Modi gut begründet; Linien mit Farbe und Art: ja. Geschichte Ostia (Claudia 11, Titus 12, Händler-Vater ohne Namen): ja, als erfunden gekennzeichnet. Vorgegebene Wortgruppen: ja, Gruppengrenzen dürfen nichts verraten. cum nur als Präposition; dum mit Präsens kurz erklären; quod nur weil; nur v/u-Perfekte. Nächster Halt: Musterseite subjekt-und-praedikat.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

Aus dem Bauauftrag des Creators (Nachricht an den Builder, lernapps/apps#532):

- Goal: „Ich weiß, dass ein lateinischer Satz aus Satzgliedern um das Prädikat gebaut ist, und kann Satzglieder,
  Attribute und Nebensätze bestimmen und in einem Satzbild darstellen.“
- Learners: „Latein ist die 2. Fremdsprache am Gymnasium; 5-6 = 1. und 2. Lernjahr. Reflexionssprache, keine
  Kommunikationssituationen.“ Stufen 5-6, 7-8.
- Model and focus: „Satzglieder als Bausteine, die am Prädikat andocken – über Fragen (Wer? Wen? Wem? Wie? Wo? Wann?
  Warum?). … Das Satzbild wächst von Kapitel zu Kapitel.“ Vorbild: die Schwester-Apps #529, #530, #531 (guess).
- Hurdles: „Subjekt im Prädikat enthalten (vocat = er/sie/es ruft). Prädikatsnomen nur bei esse (Marcus servus
  est), nicht mit Objekt verwechseln (Nominativ!). … KNG-Kongruenz auch über Abstand (Sperrung) und bei verschiedenen
  Deklinationen (agricola bonus, rēx bonus).“
- Content: der Builder schreibt ihn aus Karte, Auftrag und geprüften Quellen; kein eigenes Material des Creators.
- Amount: „Erste Version = Kapitel 1–3 (alle 5-6). … Kapitel 4 später als increment/7-8, erst nach meinem Go.“
- Languages: Deutsch (Reflexionssprache); Latein mit Makrons.
- Look and feel: fixed by the archetype.
- Terms: Satzglied, Baustein, andocken, Prädikat, Satzbild, Attribut, Nebensatz als „ganzes Satzmodell“,
  Einrückmethode (aus dem Auftrag); Fachwörter beim ersten Vorkommen deutsch erklärt.
- Finding the app: (guess) „Latein Satzglieder bestimmen“, „Satzlehre Latein“, „KNG-Kongruenz“, „Nebensätze
  Latein“, „Einrückmethode“, „Satzbild“.

**Prüfungen der ganzen App (Code):** Fachprüfung (Latein-Lehrkraft) und Lernenden-Check (Kl. 6) als getrennte
Sub-Agents. Behoben: Zeitablauf und Ort der Geschichte (Vater am Strand, Schiff kommt heute, Steuermann erzählt),
fehlende Längen (vocā), Vokativ Titus → Claudia, fehlende Wortbedeutungen (novus, adesse, quis, tempestās, epistula,
portāre, dare, laetus, in forō), doppeldeutige Sätze (Vīnum servī laudant, Vīnum bonum est), absolute Regeln mit
„meist“/„in diesem Kapitel“, Meldungen enden mit der Frage statt der Rolle, „Trotz welchen Umstands?“, kein Futur bei sī,
Positionsmuster in Auswahl-Aufgaben, Prädikat nicht immer hinten, verratende Vorgaben in choice, Übersetzungsvarianten
(erwarten, schreien, Ufer, Sturmes, Wortstellung), Szenenbilder eingebunden. Bleibt (Laufzeit): „Loslegen“ überspringt
die Wiederholungsseite (so gewollt); Tutor-Seite nennt Rechnen-Wörter; Auswahllisten < 44 px (lernapps/app-templates#262).

**Creator-Antworten zum Plan (Checkpoint a):** Geschichte Ostia ja (erfunden gekennzeichnet); vorgegebene
Wortgruppen ja, aber Gruppengrenzen verraten nichts (bei `andocken` Attribut und Bezugswort nicht immer in einer
Gruppe); cum nur als Präposition; dum + Präsens nur erklären; quod nur „weil“; nur v/u-Perfekte.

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
      Creator: Plan freigegeben (Creator-Antworten #532, siehe oben).

### Content method

**Seiten und Abschnitte.** Jede Inhaltsseite: `einstieg` (Szene in Ostia, Seitenziel „Nach dieser Seite kannst du
…“, Anschluss an die Vorseite, eine leichte Aufgabe vor jeder Regel) → `satzbild` (Erklärung mit dem wachsenden
Satzbild; Tabellen höchstens 2 Spalten; `note` „Merke“ nur für die typische Verwechslung) → `woerter`
(Aussprachehinweis als Text, dann `vocabulary` „Wörter für die Übungen“) → `uebung` (mind. 5 Übungen, leicht →
schwer, Arten von Seite zu Seite anders gemischt, die letzte in der Geschichte) → letzter Satz: was als Nächstes
kommt. Kapitelende-Seiten (`satzarten`, `kng-kongruenz`, `konditionalsaetze`) haben `rueckblick`: das Satzbild, wie
es jetzt steht. Wiederholungsseiten: Text mit den „Ich kann …“-Sätzen, kleine Tabellen, Links auf #529/#531, eine
Übung. Ort und Figuren stehen in `intro` (nicht auf der Wiederholungsseite, `recap-no-setting`).
Übungs-ids `<präfix>-<kurzname>`: `wdh-`, `sp-`, `obj-`, `adv-`, `pn-`, `sa-`, `wdh2-`, `attr-`, `kng-`, `hn-`,
`as-`, `ks-`.

**Darstellungen.**
- Vue-Baustein `Satzbild` (nur Anzeige). Modell: ein Satz als Liste von Wortgruppen; eine Gruppe ist der Kern
  (Prädikat), die anderen docken mit Rolle und Frage an („Wer?“, „Wen oder was?“, „Wem?“, „Wo?“ …); ein Attribut
  dockt an einer Gruppe an („Was für ein?“); ein Nebensatz ist eine Gruppe mit eigenem Satzmodell darin. Breit: Kern
  oben in der Mitte, Bausteine darunter mit Andocklinie und Frage. Bei 360 px: Kern oben, Bausteine untereinander,
  jede Frage links am Baustein; Attribute eingerückt unter ihrem Baustein; Nebensatz als eingerückter Kasten mit
  eigenem Kern (Einrückmethode). Darüber steht der lateinische Satz mit den Linien (doppelt, einfach, gestrichelt,
  strichpunktiert, gewellt) und darunter die deutsche Übersetzung. Lernhandlung: Lernende lesen am Satzbild ab, wer
  am Kern andockt und mit welcher Frage; der Text davor sagt, was Kern, Andocklinie, Frage, Farbe und Linie bedeuten.
  Er zeigt nur Erklärsätze, nie einen Übungssatz derselben Seite. `nojs`: der Satz als Liste „Rolle – Wortgruppe –
  Frage“. Kap. 4 ergänzt nur Daten: Relativsatz = Nebensatz, der an einer Gruppe hängt (gibt es schon: Attribut-
  Andocken + Satzmodell); Prädikativum = Gruppe mit zwei Andockstellen (Feld `an` als Liste vorbereiten).
- Übungsbaustein `Satzglieder` (gibt `answer` aus). Eine Aufgabe = ein Satz in vorgegebenen Wortgruppen und ein
  Satz von Wahlmöglichkeiten. Drei Modi, alle „je Gruppe eine Wahl“: `rolle` (Prädikat, Subjekt, Akk.-Objekt,
  Dat.-Objekt, adv. Bestimmung, Prädikatsnomen, „Subjekt steckt im Prädikat“ als eigener Knopf), `andocken` (das Wort,
  an dem ein Attribut hängt), `ebene` (Hauptsatz oder Nebensatz, Einrückmethode). Je Gruppe eine Radiogruppe
  (Pfeiltasten), Auswahl mit „●“, Stand per `aria-live` ohne Urteil. `check`: alle Gruppen richtig. `reason`: die
  Meldung der ersten falschen Gruppe aus `falsch` (je Rolle eine Meldung mit Regel und fremdem Beispiel), sonst die
  allgemeine Regel. Nach „Prüfen“ (checked) zeigt er unter dem Satz das Satzbild der Lösung. Er kann nicht prüfen,
  ob Lernende selbst richtig schneiden würden (Gruppen sind vorgegeben), und keine freie Übersetzung.
- Szenenbilder (SVG, eigene Zeichnung, CC BY 4.0): wenige, je Kapitel eins (Hafen, Ausladen, Seemann erzählt),
  Schrift ≥ 30 bei 640 px, unten ≥ 50 px frei; sie zeigen nie eine Lösung.
- Daten: `src/data/rollen.yaml` (je Rolle: id, Name, Frage, Farbe, Linie) – beide Bausteine lesen sie; keine Felder
  `de`. Kap. 4 ergänzt Rollen (Prädikativum) als Datensatz.

**Muster je Kompetenz** (Form im Explainer, Beispiel):
| Muster | Art | Form | Beispiel |
|---|---|---|---|
| Satzglieder bestimmen | erkennen, zuordnen | `vue-component` `Satzglieder` `rolle` | „Mercātōrem nauta salūtat.“ |
| Andocken | zuordnen | `Satzglieder` `andocken` | „Magnam mercātor amphoram portat.“ → magnam an amphoram |
| Einrücken | unterscheiden | `Satzglieder` `ebene` | „Titus gaudet, quod nāvis adest.“ |
| Frage zuordnen | zuordnen | `matching` Wortgruppe/Satzglied → Frage (≤ 35 Zeichen) | in portū → Wo? |
| Form wählen | im Satz erkennen | `language-task` `choice`, Lückenwort mit `distractors`; `mistakes.answer` = Lückenwort | „Nautae [clāmant].“ |
| Alle Möglichkeiten | bestimmen | `multiple-choice` „Kreuze alle Möglichkeiten an“ | puellae: Gen./Dat. Sg., Nom. Pl. |
| Übersetzen | verstehen | `language-task` `direction: to-source`, `form: { punctuation: ok, case: ok }`, Varianten | „Ubi est nāvis?“ |
| Stimmt das? | beurteilen | `true-false` mit `hint` | „Ein Attribut ist ein eigenes Satzglied.“ |
| Übersetzung wählen | verstehen | `single-choice`, drei deutsche Sätze | Prädikatsnomen vs. Objekt |
| Form bilden | bilden | `language-task` `write` mit `cue`, `form: { accents: ok }`, `mistakes` | „bonus → zu rēx“ → bonus |

**Engagement je Seite** (Einstieg · Wechsel · Belohnung · Geschichte):
- das-brauchst-du: Selbsttest im Kopf + 1 Zuordnung · Text/Tabelle/Übung · „Du hast alles dabei“ · keine (Ort in
  `intro`).
- subjekt-und-praedikat: „Nāvem exspectat.“ – Wer wartet? (wählen) · Satzbild ansehen, bestimmen, Form wählen,
  übersetzen · erster Kern mit Subjekt · Claudia und Titus warten am Hafen; Ende: Jemand ruft ihnen etwas zu.
- objekte: „Mercātōrem nauta salūtat.“ – Wer grüßt wen? · Satzbild wächst um Wen?/Wem? · Satz mit drei Bausteinen
  gebaut · Ein Seemann bringt dem Vater einen Brief; Ende: Wo und wann kommt das Schiff?
- adverbiale-bestimmung: drei Antworten auf „Wo?“ in drei Gestalten (wählen) · Fragen zuordnen, bestimmen, übersetzen
  · Satzbild mit Umständen · Die Nachricht: Das Schiff kommt morgen in den Hafen; Ende: Wer ist der Kapitän?
- praedikatsnomen: „Titus amīcus est.“ / „Titus amīcum videt.“ – welche Übersetzung? · unterscheiden, wählen,
  übersetzen · Kern aus esse + Prädikatsnomen · Wer ist wer am Hafen; Ende: Fragen und Rufe.
- satzarten: drei Sätze, einer ist ein Befehl (wählen) · zuordnen, Fragewort als Satzglied bestimmen, Imperativ wählen
  · Rückblick: das ganze Satzbild von Kap. 1 · Das Schiff taucht auf („Spectāte!“); Ende: Es legt an.
- wiederholung (Kap. 2): Selbsttest + 1 Übung · keine.
- attribut: „Nauta parvus mercātōrem magnum salūtat.“ – Wer ist groß? · Andocken, Stimmt das?, übersetzen · Satzbild
  mit hängenden Attributen · Waren werden ausgeladen (große Amphoren, schöne Stoffe); Ende: Welche Amphore gehört
  wem?
- kng-kongruenz: „Magnam mercātor amphoram portat.“ – Was ist groß? · KNG bestimmen, alle Möglichkeiten, Form bilden,
  Andocken über Abstand · Rückblick Satzbild Kap. 2 · Die Amphoren werden verteilt; Ende: Abends erzählt der
  Seemann.
- hauptsatz-und-nebensatz: Welcher Teil kann allein stehen? · einrücken, Signalwörter zuordnen, übersetzen ·
  Nebensatz dockt als Baustein an · Der Seemann beginnt zu erzählen; Ende: Was geschah im Sturm?
- adverbialsaetze-indikativ: Bedeutung von quamquam aus dem Zusammenhang erschließen · Subjunktionen zuordnen,
  Sinnrichtung bestimmen, übersetzen · Satzbild mit Nebensatz-Baustein „Wann?/Warum?/Trotz wessen?“ · Der Sturm;
  Ende: Was wäre, wenn …?
- konditionalsaetze: „Sī ventus est, nāvigāmus.“ – Wann segeln sie? · sī/nisi wählen, Stimmt das?, übersetzen,
  bestimmen · Rückblick: das ganze Satzbild nach Kap. 3 · Der Vater plant die nächste Fahrt; Ende der ersten Version.

**Wörter:** nur aus den Wortlisten der Schwester-Apps (gleiche Bedeutung), neue Lemmata (Adverbien, Subjunktionen,
Präpositionalausdrücke, wenige Nomen wie amphora, ventus, lītus „Ufer, Strand“; nāvis nur in Formen ohne
i-Stamm-Frage wie nāvem; kein portus, weil u-Deklination)
zuerst in Wiktionary prüfen und in den Content-Guide eintragen. Kein Grundwortschatz Latein neben der Karte.

**Was die App nicht kann:** nichts prüft freie Übersetzungen über die gelisteten Varianten hinaus; Lernende
schneiden Sätze nicht selbst in Wortgruppen; kein Hören/Sprechen.

**Ein späteres Kapitel anbauen:** Kompetenzen aus der Karte; neue Rollen als Datensatz in `src/data/rollen.yaml`;
Satzbild-Daten der Seite mit `an` (Liste) für Prädikativum oder Nebensatz an einer Gruppe für den Relativsatz; neue
Lemmata in Wiktionary prüfen; Seiten nach dem Seitenaufbau oben.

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
- [x] Bausteine Satzbild und Satzglieder (Vue, Logik, Tests) mit src/data/rollen.yaml bauen; Musterseite praedikat/subjekt-und-praedikat komplett mit Einstieg, Satzbild, Wörtern und mindestens 5 Übungen; zeigt das wachsende Satzbild und den Übungsbaustein im Modus rolle
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] **Checkpoint:** the pattern page. Load skill `lernapps-learner-check` and do its learner check on the page. Fix
      what it finds. Then show the creator the page and ask whether the others may follow it. Stop and wait. A
      change: change the pattern first.
      Creator: Musterseite subjekt-und-praedikat: Ja, freigegeben – die übrigen Seiten nach diesem Muster. Präpositionalausdruck ist adverbiale Bestimmung, kein Objekt; Dativobjekt mit dare/dīcere/mōnstrāre; Prädikatsnomen auch mit Adjektiv, nur einfache Fälle; Kap. 3 cum nur Präposition, quod nur weil, dum mit Präsens kurz erklärt.
- [x] Seite praedikat/das-brauchst-du (Wiederholung personalendungen, kasus-numerus-genus, esse-und-posse, imperativ) mit einer Übung
- [x] Seite praedikat/objekte: Satzbild mit Akk.- und Dat.-Objekt, Übungen
- [x] Seite praedikat/adverbiale-bestimmung: Satzbild mit Wo/Wann/Wie/Warum, drei Gestalten, Übungen
- [x] Seite praedikat/praedikatsnomen: Kern aus esse + Prädikatsnomen, Abgrenzung zum Objekt, Übungen
- [x] Seite praedikat/satzarten: Satzarten, Fragewort als Satzglied, Rückblick Satzbild Kapitel 1
- [x] Kapitel zusammen: Wiederholung adjektive-a-o-deklination und Seite attribut (Modus andocken)
- [x] Seite zusammen/kng-kongruenz: KNG über Abstand und Deklinationen, Rückblick Satzbild Kapitel 2
- [x] Seite satz-im-satz/hauptsatz-und-nebensatz: Einrückmethode, Modus ebene, Nebensatz als Baustein
- [x] Seite satz-im-satz/adverbialsaetze-indikativ: postquam, dum, quod, quia, quamquam mit Sinnrichtung
- [x] Seite satz-im-satz/konditionalsaetze: sī und nisi (Realis), Rückblick Satzbild Kapitel 3
- [x] Szenenbilder je Kapitel (Hafen, Ausladen, Seemann erzählt) zeichnen und einbinden
- [x] Fachprüfung (Latein-Lehrkraft) der ganzen App als eigener Sub-Agent, Befunde beheben
<!-- tasks: pages (12 added): the other pages or screens, after the pattern -->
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
      Creator: Creator: Merge liegt beim Menschen; der Mensch hat PR #1 als Squash-Commit zusammengeführt.
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: `work` into `main` as one squash commit,
      the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm that the app shows. Never use a derived address.
- [x] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [x] Fill the retrospective.
- [x] Commit this plan on `main` and push it: the listing check and the review read it there.
- [x] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
      Creator: Eintrag im Fork bereit, Listing-Prüfung bestanden; Listing-PR öffnet der Mensch.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
# yaml-language-server: $schema=https://lernapps.net/apps/schemas/entry.v1.schema.json
title: Sätze bauen und zerlegen
subject: latein
strand: latein/satzlehre
grades: [6, 7, 8]
summary: >-
  Ein lateinischer Satz ist um sein Prädikat gebaut: Satzglieder docken als Bausteine daran an, Attribute hängen an
  Bausteinen, Nebensätze docken als ganze Sätze an. Du findest sie mit Fragen und baust das Satzbild Kapitel für
  Kapitel weiter. Für Latein als zweite Fremdsprache, erstes und zweites Lernjahr.
url: https://rdmueller.github.io/latein-saetze/
keywords: [Satzglieder, Satzlehre, Subjekt, Prädikat, Objekt, adverbiale Bestimmung, Prädikatsnomen, Attribut, KNG-Kongruenz, Nebensatz, Einrückmethode, Satzbild]
creator: { name: "Ralf D. Müller", url: "https://github.com/rdmueller" }
source: https://github.com/rdmueller/latein-saetze
fitness: { account: false, install: false, storage: device, thirdParty: none, checked: false }
```

## Retrospective

### Phases reached

commit; Recherche und Plan bestätigt (Checkpoint a), Musterseite bestätigt (Checkpoint b), Veröffentlichen bestätigt
(Checkpoint c), PR #1 als Squash-Commit auf main zusammengeführt, Pages-Lauf grün, App unter
https://rdmueller.github.io/latein-saetze/ erreichbar. Listing-PR öffnet der Creator (nicht Teil dieses Auftrags).

### Creator turns after the plan

3: (1) Musterseite freigegeben, Hinweise für objekte, praedikatsnomen und Kapitel 3; (2) Veröffentlichen-Checkpoint
angenommen, Merge liegt beim Menschen; (3) Bestätigung, dass CI grün ist, war eine Meldung des Builders, keine Frage.
Ohne Rückfragen des Builders nach dem Plan.

### Where I had to guess

- Satzbild als HTML/CSS-Baustein statt SVG, damit er bei 360 px umbricht.
- Übungsbaustein `Satzglieder` mit vorgegebenen Wortgruppen (vom Creator bestätigt) und drei Modi.
- Rolle „anderes Satzglied“ auf der ersten Seite, bevor Objekte und Adverbiale eingeführt sind.
- Linienarten und Farben der Rollen.
- Geschichte (Ostia, Claudia 11, Titus 12, Vater Händler, Steuermann) – vom Creator bestätigt.
- Nebensatz mit sī als adverbiale Bestimmung („Unter welcher Bedingung?“).
- Kein `generated`, kein `scope`, keine `open-task`.
- Suchbegriffe im Katalogeintrag (keine Antwort des Creators zu „Finding the app“).
- Pages-Einstellung nicht prüfbar (API-Pfad über den Proxy gesperrt); `gh-pages` und Default-Branch geprüft, Pages laut
  Creator eingerichtet.
- Zwei Hinweise `explainer-text-load` (subjekt-und-praedikat, objekte) bewusst gelassen.
