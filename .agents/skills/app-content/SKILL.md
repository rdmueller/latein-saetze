---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer „Sätze bauen und zerlegen“ (Auftrag lernapps/apps#532). Strang-App `latein/satzlehre`
(`strand: latein/satzlehre` in `src/app.yaml`). Deutsche Erklärungen, lateinische Beispiele mit Makrons. Erste Version:
Kapitel 1–3 (Stufe 5-6). Kapitel 4 (7-8) kommt als `increment/7-8`, erst nach Go des Creators.

## Curriculum

- Latein als 2. Fremdsprache am Gymnasium. Stufe 5-6 der Lernlandkarte = 1. und 2. Lernjahr (meist Klasse 6 und 7),
  7-8 = 3./4. Lernjahr. Katalog: `grades: [6, 7, 8]`.
- Orientierung: die Lernlandkarte `map/latein.yaml` in lernapps/apps (Quellen dort: Lehrpläne HE, BY, NW). Kein
  eigener Lehrplan, kein Schulbuch; die Reihenfolge kommt aus `requires` der Karte.
- Latein ist Reflexionssprache: keine Kommunikationssituationen, kein Hören/Sprechen (keine Stimme für Latein).
- Schwester-Apps, deren Wörter, Bedeutungen und Begriffe diese App übernimmt: Deklinationsbaukasten #529
  (https://rdmueller.github.io/latein-deklination/), Zeigerkarten #530 (https://rdmueller.github.io/latein-pronomen/),
  Konjugationsbaukasten #531 (https://rdmueller.github.io/latein-konjugation/).

## Competencies

Kapitel 1 `praedikat` „Das Prädikat und seine Bausteine“ (5-6), Seiten in `src/praedikat/`:

| Datei | `competencies` / `recap` | „Ich kann …“ (Karte) |
|---|---|---|
| `das-brauchst-du.yaml` | `recap: [latein/personalendungen, latein/kasus-numerus-genus, latein/esse-und-posse, latein/imperativ]` | (die vier Sätze der Karte) |
| `subjekt-und-praedikat.yaml` | `subjekt-und-praedikat` | in einem lateinischen Satz Subjekt und Prädikat bestimmen und erkennen, wenn das Subjekt im Prädikat steckt. |
| `objekte.yaml` | `objekte` | Akkusativ- und Dativobjekte erkennen und übersetzen. |
| `adverbiale-bestimmung.yaml` | `adverbiale-bestimmung` | adverbiale Bestimmungen erkennen und sagen, ob sie Ort, Zeit, Art und Weise oder Grund angeben. |
| `praedikatsnomen.yaml` | `praedikatsnomen` | ein Prädikatsnomen bei esse erkennen und übersetzen, zum Beispiel Marcus servus est. |
| `satzarten.yaml` | `satzarten` | Aussagesatz, Fragesatz und Aufforderungssatz unterscheiden. |

Kapitel 2 `zusammen` „Was zusammengehört“ (5-6), Seiten in `src/zusammen/`:

| Datei | `competencies` / `recap` | „Ich kann …“ (Karte) |
|---|---|---|
| `wiederholung.yaml` | `recap: [latein/adjektive-a-o-deklination]` | Adjektive der a- und o-Deklination wie bonus, bona, bonum bilden und dem passenden Substantiv zuordnen. |
| `attribut.yaml` | `attribut` | Attribute erkennen und dem Wort zuordnen, das sie näher bestimmen. |
| `kng-kongruenz.yaml` | `kng-kongruenz` | mit der KNG-Regel (Kasus, Numerus, Genus) erkennen, welches Adjektiv zu welchem Substantiv gehört, auch wenn sie weit auseinander stehen. |

Kapitel 3 `satz-im-satz` „Sätze im Satz“ (5-6), Seiten in `src/satz-im-satz/`:

| Datei | `competencies` | „Ich kann …“ (Karte) |
|---|---|---|
| `hauptsatz-und-nebensatz.yaml` | `hauptsatz-und-nebensatz` | Hauptsätze und Nebensätze an Konjunktionen und Subjunktionen unterscheiden. |
| `adverbialsaetze-indikativ.yaml` | `adverbialsaetze-indikativ` | Nebensätze mit Subjunktionen wie postquam, dum, quod, quia und quamquam als temporal, kausal oder konzessiv bestimmen und übersetzen. |
| `konditionalsaetze.yaml` | `konditionalsaetze` | ein Bedingungsgefüge mit si oder nisi im Indikativ (Realis) erkennen und übersetzen. |

Übungs-ids `<präfix>-<kurzname>`. Präfixe: `wdh-`, `sp-`, `obj-`, `adv-`, `pn-`, `sa-`, `wdh2-`, `attr-`, `kng-`,
`hn-`, `as-`, `ks-`. Jede Inhaltsseite hat `<präfix>-einstieg` (single-choice), einen `Satzglieder`-Block
(`<präfix>-bausteine`) und mindestens vier weitere Übungen, z. B. `objekte.yaml`: `obj-fragen` (matching),
`obj-bausteine`, `obj-waehlen` (choice), `obj-alle` (multiple-choice), `obj-dativ` (single-choice),
`obj-uebersetzen` (to-source). Wiederholungsseiten: genau eine Übung (`wdh-zuordnen`, `wdh2-alle`).
Modus des `Satzglieder`-Blocks je Seite: `rolle` (Kap. 1, adverbialsaetze-indikativ), `andocken` (attribut,
kng-kongruenz), `ebene` (hauptsatz-und-nebensatz), gemischt `ebene` + `rolle` (konditionalsaetze). Auf
subjekt-und-praedikat steht für noch nicht gelernte Satzglieder die Rolle `anderes` („anderes Satzglied“, grau, ohne
Linie).

Kapitel 4 (7-8, nicht gebaut): `praedikativum`, `relativsatz` (braucht `relativpronomen` aus #530 Kap. 3),
`relativischer-satzanschluss`, `fragesaetze` (-ne, nōnne, num; braucht `interrogativpronomen`).

Nicht in dieser App: Funktionen der Fälle, auch Genitivattribut und Präpositionen als Thema (#533); AcI,
Partizipien, nd-Formen (#534); Nebensätze im Konjunktiv, cum als Subjunktion (#536); das Satzbild als
Übersetzungsverfahren (#537).

## Content structure

- Inhaltsseite, Abschnitte mit festen ids in dieser Reihenfolge: `einstieg` (Szene in Ostia, erster Absatz „Nach
  dieser Seite kannst du …“ und Anschluss an die Vorseite, dann eine leichte Aufgabe vor jeder Regel), `satzbild`
  (Erklärung mit dem `Satzbild`-Baustein; Tabellen höchstens 2 Spalten; `note` „Merke“ nur für die typische
  Verwechslung), `woerter` (Aussprachehinweis als `text`, dann `vocabulary` „Wörter für die Übungen“), `uebung`
  (mind. 5 Übungen, leicht → schwer, die letzte in der Geschichte; letzter `text`: was als Nächstes kommt).
  Kapitelende-Seiten (`satzarten`, `kng-kongruenz`, `konditionalsaetze`) haben danach `rueckblick`: das Satzbild, wie
  es jetzt steht, und ein Satz zur Geschichte.
- Wiederholungsseite: Text mit den „Ich kann …“-Sätzen, kleine Tabellen, Links auf die Schwester-Apps, genau eine
  Übung. Keine Figuren, kein Ort (der steht in `intro`, `recap-no-setting`).
- Länge: höchstens 350 Wörter Erklärtext und 350 Wörter in Aufgaben/Feedback je Seite; höchstens 4 Textblöcke in
  Folge.
- Geschichte (erfunden; in `intro` und auf der ersten Inhaltsseite so gesagt): Im Hafen von Ostia, dem Hafen Roms.
  Claudia (11, lange dunkle Zöpfe, blaue Tunika) und ihr Freund Titus (12, kurze rote Haare, grüne Tunika) helfen
  Claudias Vater, einem Händler (lateinisch `mercātor`, ohne Namen). Kapitel 1: Sie warten am Strand auf sein Schiff.
  Kapitel 2: Das Schiff ist da, Waren werden ausgeladen (Amphoren, Wein, Getreide). Kapitel 3: Abends erzählt der Steuermann
  (graues Haar, rote Mütze) vom Sturm; der Vater plant die nächste Fahrt. Der Vater wartet in Kapitel 1 am Strand
  auf sein Schiff (es kommt „heute“, hodiē); das Schiff bringt seine Waren, gesteuert vom Steuermann. Im deutschen Text deutsche Namen (Claudia, Titus, Ostia), im Latein
  Claudia, Titus. Niemand außer dem Vater hat Kinder; Claudia ist seine Tochter (`fīlia`).

## Terminology

- Anrede: du. Kurze Sätze, Klasse 6.
- Fachwörter beim ersten Vorkommen einer Seite erklärt: Satzglied (Teil des Satzes, der beim Umstellen zusammenbleibt
  und eine Frage beantwortet), Prädikat (Satzaussage), Subjekt (Satzgegenstand), Objekt (Ergänzung), adverbiale
  Bestimmung (Umstandsbestimmung), Prädikatsnomen, Attribut (Beifügung), Konjunktion (beiordnendes Bindewort),
  Subjunktion (unterordnendes Bindewort), Hauptsatz, Nebensatz, Sinnrichtung (temporal = Zeit, kausal = Grund,
  konzessiv = Gegengrund), Bedingung (Konditionalsatz). Fall (Kasus), Zahl (Numerus), Geschlecht (Genus) wie in #529.
  Abkürzungen nach Einführung: Nom., Gen., Dat., Akk., Abl., Sg., Pl., m., f., n.; Akk.-Objekt, Dat.-Objekt.
- Bildwörter (immer gleich): **Satzbild**, **Kern** (das Prädikat in der Mitte), **Baustein** (ein Satzglied),
  **andocken** (ein Baustein hängt sich mit einer Frage an den Kern), **hängen an** (ein Attribut hängt an einem
  Baustein), **Nebensatz-Baustein** (ein ganzer Satz mit eigenem Kern, der als ein Baustein andockt),
  **Einrückmethode** (Hauptsatz links, Nebensatz eine Stufe eingerückt).
- Fragen (immer genau so): Subjekt „Wer oder was?“, Akk.-Objekt „Wen oder was?“, Dat.-Objekt „Wem?“, adverbiale
  Bestimmung „Wo?“, „Wohin?“, „Wann?“, „Wie?“, „Warum?“, Prädikatsnomen „Was ist …?“ / „Wie ist …?“, Attribut
  „Was für ein …?“ (bei Possessivpronomen „Wessen …?“).
- Markierung, jede Rolle mit Farbe **und** Linie (aus `src/data/rollen.yaml`): Prädikat rot, doppelt unterstrichen;
  Subjekt blau, einfach; Akk.-Objekt grün, gestrichelt; Dat.-Objekt türkis, gepunktet; adverbiale Bestimmung orange,
  strichpunktiert; Prädikatsnomen rot, gestrichelt doppelt (gehört zum Kern); Attribut violett, gewellt; Subjunktion grau mit
  Rahmen; Nebensatz in der Satzzeile mit grauem Rahmen; „anderes Satzglied“ grau ohne Linie.
- „Bestimmen“ eines Wortes heißt: alle Möglichkeiten nennen (Fall, Zahl, Geschlecht). „Bestimmen“ eines Satzglieds
  heißt: die Rolle nennen.
- Makrons auf allen lateinischen Wörtern (nach Wiktionary). Ausnahmen wie in #530: ego, mihi, tibi, sibi, ubi ohne
  Länge am Ende. Schreibaufgaben mit `form: { accents: ok }`, der Aufgabentext sagt: „Längenstriche musst du nicht
  schreiben.“
- Aussprache restituiert: c = k, ae = ai, v = w, qu = kw; als Text vor dem Wortblock, nie im `note`.
- Jedes lateinische Wort hat in der ganzen App genau eine Bedeutung (Wortliste unten), gleich wie in #529–#531.

## Exercise patterns

| Muster | Art | Form | Beispiel |
|---|---|---|---|
| Satzglieder bestimmen | erkennen | `vue-component` `Satzglieder`, `modus: rolle` | `subjekt-und-praedikat.yaml`, `sp-bausteine` |
| Andocken | zuordnen | `Satzglieder`, `modus: andocken` (Attribut → Bezugswort) | `attribut.yaml`, `attr-bausteine` |
| Einrücken | unterscheiden | `Satzglieder`, `modus: ebene` (Hauptsatz/Nebensatz) | `hauptsatz-und-nebensatz.yaml`, `hn-bausteine` |
| Frage zuordnen | zuordnen | `matching` Wortgruppe → Frage oder Sinnrichtung (rechts ≤ 35 Zeichen) | `adv-fragen` |
| Form wählen | im Satz erkennen | `language-task` `mode: choice`, eine Lücke, `distractors`; `mistakes.answer` ist das Lückenwort | „Nautae [clāmant].“ |
| Alle Möglichkeiten | bestimmen | `multiple-choice` „Kreuze alle … an“; jede Option mit `info` | `obj-alle` |
| Übersetzen | verstehen | `language-task` `direction: to-source`, `languages: { source: de, target: la }`, `form: { punctuation: ok, case: ok }`, Varianten `(a|b)` | `sp-uebersetzen` |
| Stimmt das? | beurteilen | `true-false` mit `hint` | `attr-wahr` |
| Übersetzung wählen | verstehen | `single-choice`, drei deutsche Sätze | `pn-einstieg` |
| Form bilden | bilden | `language-task` `write` mit `cue`, `form: { accents: ok }`, 1–3 `mistakes` | `kng-bilden` |

Regeln für jede Übung:

- Keine Markdown-Sternchen in Übungsfeldern. Übungssätze ≠ Erklärsätze derselben Seite (auch nicht im Satzbild).
- Die Laufzeit mischt Optionen nicht: die richtige Option steht an wechselnden Stellen.
- Kein Einheitstrick: in `Satzglieder` steht das Subjekt nicht immer vorn, das Prädikat nicht immer hinten; Sätze ohne
  Subjektwort mischen sich mit Sätzen mit Subjektwort. Gruppengrenzen verraten nichts (bei `andocken` stehen Attribut
  und Bezugswort in getrennten Gruppen).
- Jede falsche Antwort nennt die Regel, mit einem fremden Beispiel, nie mit dem abgefragten Wort. `true-false` immer
  mit `hint`. Auswahl im Text mit „●“ markieren.
- Jeder lateinische Satz: Subjekt und Prädikat stimmen in der Zahl überein (Neutrum Plural → Prädikat im Plural).
- Mehrdeutige Formen: alle Möglichkeiten nennen oder vermeiden (puellae, nautae, agricolae: Gen./Dat. Sg., Nom. Pl.).
- Verben nur Präsens, Imperfekt, v/u-Perfekt, esse/posse (aus #531 Kap. 1–2); kein vēnit, dīxit, surrēxit.
- cum nur als Präposition (cum amīcō). quod nur als „weil“. dum „während“ mit Präsens, auch wenn der Hauptsatz im
  Perfekt steht: dann übersetzt man mit Präteritum – erklärt, nicht abgefragt.

Baustein `Satzglieder` (`src/components/Satzglieder.vue`, Logik `Satzglieder.ts`, Test `Satzglieder.test.ts`):

- Props: `rollen` (`{ data: rollen }`), `texte` (Beschriftungen), `tasks` (je Aufgabe: `modus` `rolle` | `andocken` |
  `ebene`, `auftrag`, `gruppen` (je `text`, `loesung` = Rollen-id, Gruppen-Index oder `hs`/`ns`; Gruppen ohne `loesung`
  sind fest und nicht wählbar), `wahl` (die Rollen-ids, die zur Wahl stehen, nur `rolle`), `imPraedikat` (bei `rolle`:
  das Subjekt steckt im Prädikat → ein Extra-Knopf je Aufgabe), `falsch` (je Rolle/Ziel die Meldung), `regel`,
  `deutsch`), `seed`, `checked`.
- Je wählbare Gruppe eine Radiogruppe (Pfeiltasten), Auswahl mit „●“ und Rollenfarbe + Linie, Stand per
  `aria-live="polite"` ohne Urteil (nur für Screenreader sichtbar). Nach „Prüfen“ (checked) erscheint darunter das Satzbild der gewählten Lösung.
- `check`: jede wählbare Gruppe richtig. `reason`: die Meldung der ersten falschen Gruppe (`falsch` nach gewählter
  Rolle), sonst `regel`. Nie die Lösung vor „Prüfen“.

## Figures

- Daten `src/data/rollen.yaml`: je Rolle `{ id, name, kurz, frage, farbe, linie }` (ids: `praedikat`, `subjekt`,
  `akkobjekt`, `datobjekt`, `adverbiale`, `praedikatsnomen`, `attribut`, `subjunktion`, `anderes`). Kein Feld `de`. Kapitel 4
  ergänzt `praedikativum` als neuen Datensatz.
- Baustein `Satzbild` (`src/components/Satzbild.vue`, Logik `Satzbild.ts`, Test `Satzbild.test.ts`), nur Anzeige.
  Props: `rollen` (`{ data: rollen }`), `satz` (Gruppen: `text`, `rolle`, optional `an` (Liste der Gruppen-Indizes, an
  denen sie hängt; leer = am Kern), `frage` (überschreibt die Frage der Rolle), `nebensatz` (ein eigener Satz, gleiche
  Form)), `deutsch`, `texte`. HTML/CSS, kein SVG: Oben der lateinische Satz mit Linien je Rolle, darunter der Kern und
  die Bausteine mit ihrer Frage, Attribute eingerückt unter ihrem Baustein, Nebensatz-Baustein als eingerückter Kasten
  mit eigenem Kern, unten die Übersetzung und die Legende der verwendeten Rollen. Bei 360 px alles untereinander.
  `nojs`: der Satz als Liste „Rolle – Wortgruppe – Frage“. Er zeigt nur Erklärsätze, nie einen Übungssatz derselben
  Seite.
- Szenenbilder (eigene Zeichnung, CC-BY-4.0, ohne Schrift; Stil der Vorlage `story-characters.svg`): Claudia (lange
  dunkle Zöpfe, blaue Tunika), Titus (kurze rote Haare, grüne Tunika), der Vater (dunkler Bart, braune Tunika), der
  Steuermann (graues Haar und Bart, weiße Tunika, rote Mütze). `szene-strand.svg` (subjekt-und-praedikat, Einstieg),
  `szene-ausladen.svg` (attribut, Einstieg), `szene-abend.svg` (hauptsatz-und-nebensatz, Einstieg). Unten ≥ 50 px
  frei; sie zeigen nie eine Lösung. Die Personen werden in `defs` einmal gezeichnet und mit `use` gesetzt.
- Ein Nebensatz im `Satzbild` hat eine Ebene: seine Teile docken an seinem eigenen Kern an; Attribute im Nebensatz
  zeigt der Baustein noch nicht (für Kapitel 4 ergänzen, wenn nötig).
- `Satzglieder` zeigt nach richtiger Antwort im Modus `rolle`/`andocken` das Satzbild, im Modus `ebene` die
  eingerückte Schreibweise. Ein Nebensatz im Modus `rolle` ist eine Gruppe mit der Rolle `adverbiale`.

## Sources

- Lernlandkarte Latein (lernapps/apps `map/latein.yaml`, https://lernapps.net/apps/map/latein.json), gelesen
  2026-11-30: ids, „Ich kann …“, `requires`.
- Content-Guides der Schwester-Apps #529–#531: Wörter mit Längen und Bedeutungen, Begriffe.
- en.wiktionary.org (`action=raw`, Kopfzeile la-noun/la-verb/la-adj/la-adv/head) für jedes neue Lemma, 2026-11-30.
- Wikipedia (de) „Ostia Antica“: Ostia war der Hafen Roms an der Tibermündung.

### Wortliste (Bedeutung, Lernangabe)

Aus den Schwester-Apps (gleiche Bedeutung): Nomen nauta, nautae m. Seemann; mercātor, mercātōris m. Händler;
servus, servī m. Sklave; amīcus, amīcī m. Freund; amīca, amīcae f. Freundin; puer, puerī m. Junge; puella, puellae
f. Mädchen; pater, patris m. Vater; vīlla, vīllae f. Landhaus; forum, forī n. Marktplatz; dōnum, dōnī n. Geschenk;
epistula, epistulae f. Brief; tempestās, tempestātis f. Sturm; agricola, agricolae m. Bauer; rēx, rēgis m. König.
Verben (3. Person, Infinitiv in Klammern): exspectāre warten auf, erwarten; vocāre rufen; clāmāre (laut) rufen,
schreien; salūtāre grüßen; portāre tragen; spectāre anschauen; labōrāre arbeiten; nāvigāre segeln; timēre fürchten;
vidēre sehen; habēre haben; narrāre erzählen; dare geben (nur Präsens); esse sein; posse können; adesse da sein.
Adverbien: hodiē heute; saepe oft; subitō plötzlich; statim sofort; tandem endlich; iam schon; nōn nicht.
Adjektive: magnus groß (bei ventus: stark); parvus klein; laetus froh; longus lang; pulcher schön; miser arm, elend; bonus gut.

Aus #531 (dort geprüft): cantāre singen; rīdēre lachen; dormīre schlafen; et und; laudāre loben; lūdere spielen;
venīre kommen (nur Präsens, Imperativ venī); terrēre erschrecken; appārēre, appāruī erscheinen, auftauchen; parāre,
parāvī vorbereiten; servāre, servāvī retten; sed aber; timēre fürchten (ohne Objekt: sich fürchten); Mārcus (Name,
nur im Beispiel der Karte). Präpositionalausdrücke als Ganzes: in lītore am Strand, ad lītus an den Strand, in forō
auf dem Marktplatz, in vīllā im Landhaus, propter ventum wegen des Windes, propter tempestātem wegen des Sturms.

Neu, in Wiktionary geprüft: Claudia; Titus; amphora, amphorae f. Amphore (Krug); ventus, ventī m. Wind; lītus,
lītoris n. Strand, Ufer; nāvis, nāvis f. Schiff (nur nāvem); vīnum, vīnī n. Wein; frūmentum, frūmentī n. Getreide;
cista, cistae f. Kiste; unda, undae f. Welle; gubernātor, gubernātōris m. Steuermann; fīlia, fīliae f. Tochter;
novus, -a, -um neu; multus, -a, -um viel; fessus, -a, -um müde; mōnstrāre zeigen; respondēre antworten (kein Perfekt);
placēre gefallen; gaudēre sich freuen (kein Perfekt); crās morgen; diū lange; bene gut; libenter gern; māne früh am
Morgen; nox, noctis f. Nacht (nocte „in der Nacht“); propter (+ Akk.) wegen; postquam nachdem; dum während; quod weil; quia
weil; quamquam obwohl; sī wenn, falls; nisi wenn nicht; nam denn; quis? wer?; quid? was?; ubi? wo?; cūr? warum?
Neue Wörter hier eintragen, wenn eine Seite sie zuerst braucht. Jedes Wort steht im Wortblock der Seite, auf der es
zuerst vorkommt (auch in Erklärung, Satzbild und Merke), z. B. epistula, portāre, dare auf `objekte`, laetus und
Mārcus auf `praedikatsnomen`.

## Adding a chapter or round

1. Kompetenzen aus `map/latein.yaml` (Strang satzlehre) mit ihren ids; jedes `requires` steht auf einer früheren
   Seite, in einer Wiederholungsseite oder in einer Schwester-App.
2. Ordner `src/<kapitel-id>/` mit `chapter.yaml` (title, summary, pages); in `src/app.yaml` an `chapters` anhängen.
3. Neue Rollen als Datensatz in `src/data/rollen.yaml` (Farbe **und** Linie, beide in der Legende). Prädikativum:
   Gruppe mit `an: [subjekt-index]` und Rolle `praedikativum` (dockt an Kern und Subjekt). Relativsatz: Gruppe mit
   `nebensatz` und `an: [bezugswort-index]`.
4. Jede Seite nach „Content structure“; neue Wörter erst in Wiktionary prüfen und in die Wortliste oben eintragen.
5. Übungen nach „Exercise patterns“, Arten anders mischen als auf der Vorseite. 1 bis 3 ihrer Übungen in
   `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt.
6. `npx vp build`, `npx vp check --fix`, `npx --no -- lernapps check`, 360-px-Durchsicht, Lernenden- und Fachprüfung;
   Commit auf `increment/<stufe>` mit Conventional Commits.

## Rules learned from mistakes

Aus den Schwester-Apps übernommen:

- Ein Fehler einer `choice`-Aufgabe ist das Lückenwort; ein ganzer Satz passt nie (#531).
- Ein Datenfeld namens `de` macht den Datensatz zur Sprachkarte: `bedeutung` verwenden (#531).
- Ein Text mit „: “ in einem YAML-Skalar ohne Anführungszeichen bricht die Datei (#531).
- Auswahl mit „●“, nicht „✓“: ein Haken neben einer falschen Antwort las sich als „richtig“ (#531).
- Merke-Kästen nennen Regeln, nicht das Wort einer Übung derselben Seite (#529).
- Story-Fakten (Alter, wer wem gehört) vor jedem Übungssatz prüfen (#530).

Aus dieser App:

- „-us ist Nominativ“ ist falsch (lītus, tempus): Endungen immer mit Deklination nennen (Fachprüfung der Musterseite).
- Jedes lateinische Wort, auch in Merke und Rückmeldungen, steht im Wortblock der Seite oder einer früheren Seite;
  Beispiele in Rückmeldungen nur mit solchen Wörtern (Fachprüfung der Musterseite).
- Mehrdeutige Formen (puerī, nautae, lītus) nie mit nur einer Lesart erklären (Fachprüfung der Musterseite).
- Rückmeldungen nennen nicht das abgefragte Wort mit seiner Lösung (Fachprüfung der Musterseite).
- Meldungen in `Satzglieder` enden mit der Frage („Frag: Wann?“), nie mit dem Namen der Rolle: mit dem Vorsatz
  „Schau noch einmal auf …“ stand sonst die Lösung da (Fachprüfung der ganzen App).
- Regeln nicht absolut formulieren, wenn Kapitel 4 Ausnahmen bringt: „meist“, „in diesem Kapitel“ (Präpositional-
  ausdruck, Prädikatsnomen nur bei esse, Nebensatz beginnt mit Subjunktion, sī ≠ „ob“ nur im Bedingungsgefüge).
- Kein Futur im Rahmen: Bedingungen allgemein formulieren, nicht „morgen“ (Fachprüfung).
- Vokativ beachten: „Tite!“, nicht „Titus!“ in der Anrede; für Anreden lieber Claudia (Vokativ = Nominativ).
- Geschichte: Zeitablauf und Ort jeder Person vor jedem Satz prüfen (Vater am Strand, Schiff kommt heute).
- Optionen von single-choice und multiple-choice nie im selben Muster (nicht immer 2., nicht immer 1/3/5); in
  `Satzglieder` das Prädikat nicht immer hinten, das Attribut nicht immer direkt nach dem Bezugswort (Lernenden-Check
  der ganzen App).
- Vorgaben in `choice` nennen nicht die Antwort aus der Tabelle („Gegengrund:“): den deutschen Satz mit „…“ an der
  Stelle der Subjunktion geben (Lernenden-Check).
- Wahr/falsch-Aussagen auf einen neuen Satz anwenden, nicht einen Satz der Seite wiederholen (Lernenden-Check).
- Aufgabentitel wie „Was der Steuermann erzählt“ nur, wenn jeder Satz dazu passt (Lernenden-Check).
- Vor jedem Satz prüfen: ein Gen. Sg. als zweite Lesart (servī, puerī) kann einen Satz doppeldeutig machen
  („Vīnum servī laudant“); dann ein eindeutiges Wort nehmen.
- `Satzglieder` meldet die Antwort erst, wenn jede Gruppe gewählt ist; sonst las „Leider nicht richtig“ sich als Urteil
  über eine richtige Teilwahl. Die Meldung beginnt mit „Schau noch einmal auf „…“.“ (Lernenden-Check).
- In `language-task` `choice` darf die Vorgabe (`source`) die Lösung nicht verraten: das Verb mit Bedeutung statt des
  deutschen Satzes, wenn Zahl oder Person gefragt ist (Lernenden-Check).
- Kein Merke-Kasten direkt vor einer wahr/falsch-Aussage, die er beantwortet (Lernenden-Check).
- Wortgruppen in `Satzglieder` ohne Satzzeichen (sonst „cantat.:“ in Meldungen; Lernenden-Check).
- Übersetzungen: Synonyme der Wortliste als Varianten zulassen (erwarten, begrüßen; Lernenden-Check).
