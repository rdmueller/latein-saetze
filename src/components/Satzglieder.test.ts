import { expect, test } from "vite-plus/test";
import {
  check,
  describe,
  generate,
  label,
  mistakes,
  optionen,
  params,
  reason,
  satzbild,
  show,
  solution,
  unanswered,
  vollstaendig,
  wrong,
} from "./Satzglieder.ts";
import type { Aufgabe, Props } from "./Satzglieder.ts";

const rolle = (id: string, kurz: string) => ({
  id,
  name: kurz,
  kurz,
  frage: "?",
  farbe: "#000000",
  farbeDunkel: "#ffffff",
  linie: "einfach",
});
const texte: Props["texte"] = {
  subjektFrage: "Wo steht das Subjekt?",
  subjektWort: "als eigenes Wort",
  subjektPraedikat: "im Prädikat",
  hs: "Hauptsatz",
  ns: "Nebensatz",
  andocken: "An welchem Wort hängt {wort}?",
  stand: "Deine Wahl: {liste}",
  offen: "offen",
  tastatur: "Tab, Pfeiltasten",
  ohne: "Wähle erst für jede Gruppe.",
  kern: "Kern",
  deutsch: "Deutsch:",
  legende: "Legende",
  nebensatz: "Nebensatz",
  eingerueckt: "Eingerückt:",
};
const rolleAufgabe: Aufgabe = {
  modus: "rolle",
  auftrag: "Bestimme jedes Satzglied.",
  gruppen: [
    { text: "Mercātōrem", loesung: "akkobjekt" },
    { text: "nauta", loesung: "subjekt" },
    { text: "salūtat", loesung: "praedikat" },
  ],
  wahl: ["praedikat", "subjekt", "akkobjekt"],
  subjektFrage: true,
  falsch: [{ gruppe: 0, wahl: "subjekt", message: "-em ist Akkusativ, wie rēgem." }],
  regel: "Frag das Prädikat: Wer oder was?",
  deutsch: "Der Seemann grüßt den Händler.",
};
const stecktAufgabe: Aufgabe = {
  modus: "rolle",
  auftrag: "Bestimme jedes Satzglied.",
  gruppen: [
    { text: "Nāvem", loesung: "akkobjekt" },
    { text: "exspectat", loesung: "praedikat" },
  ],
  wahl: ["praedikat", "subjekt", "akkobjekt"],
  subjektFrage: true,
  steckt: "-t: er/sie",
  falsch: [{ gruppe: -1, wahl: "wort", message: "Nāvem ist Akkusativ." }],
  regel: "Die Endung -t zeigt: er oder sie.",
  deutsch: "Sie wartet auf das Schiff.",
};
const andockAufgabe: Aufgabe = {
  modus: "andocken",
  auftrag: "An welchem Wort hängt das Attribut?",
  gruppen: [
    { text: "Magnam", rolle: "attribut", ziel: 2 },
    { text: "mercātor", rolle: "subjekt" },
    { text: "amphoram", rolle: "akkobjekt" },
    { text: "portat", rolle: "praedikat" },
  ],
  falsch: [{ gruppe: 0, wahl: "1", message: "mercātor ist Nominativ, magnam Akkusativ." }],
  regel: "Gleicher Kasus, Numerus, Genus.",
  deutsch: "Der Händler trägt die große Amphore.",
};
const ebeneAufgabe: Aufgabe = {
  modus: "ebene",
  auftrag: "Hauptsatz oder Nebensatz?",
  gruppen: [
    { text: "Titus gaudet,", loesung: "hs" },
    { text: "quod nāvis adest.", loesung: "ns" },
  ],
  regel: "Eine Subjunktion öffnet einen Nebensatz.",
  deutsch: "Titus freut sich, weil das Schiff da ist.",
};
const props: Props = {
  rollen: [
    rolle("praedikat", "Prädikat"),
    rolle("subjekt", "Subjekt"),
    rolle("akkobjekt", "Akk.-Objekt"),
    rolle("attribut", "Attribut"),
  ],
  tasks: [rolleAufgabe, stecktAufgabe, andockAufgabe, ebeneAufgabe],
  texte,
};

test("tasks come in turn by task number", () => {
  expect(generate(1, props)).toBe(rolleAufgabe);
  expect(generate(4, props)).toBe(ebeneAufgabe);
  expect(generate(5, props)).toBe(rolleAufgabe);
  expect(generate(0, props)).toBe(ebeneAufgabe);
});

test("roles: the solution is right, the first noun as subject is wrong with its message (UC subjekt-und-praedikat)", () => {
  const right = solution(rolleAufgabe);
  expect(right).toEqual({ wahl: ["akkobjekt", "subjekt", "praedikat"], subjekt: "wort" });
  expect(check(rolleAufgabe, right)).toBe(true);
  const falsch = { wahl: ["subjekt", "subjekt", "praedikat"], subjekt: "wort" };
  expect(check(rolleAufgabe, falsch)).toBe(false);
  expect(reason(rolleAufgabe, falsch)).toBe("Schau noch einmal auf „Mercātōrem“. -em ist Akkusativ, wie rēgem.");
  expect(reason(rolleAufgabe, { wahl: ["akkobjekt", "praedikat", "subjekt"], subjekt: "wort" })).toBe(
    "Schau noch einmal auf „nauta“. Frag das Prädikat: Wer oder was?",
  );
  expect(reason(rolleAufgabe, right)).toBeUndefined();
});

test("the subject in the predicate is its own choice (UC subjekt-und-praedikat)", () => {
  expect(solution(stecktAufgabe).subjekt).toBe("steckt");
  const falsch = { wahl: ["akkobjekt", "praedikat"], subjekt: "wort" };
  expect(check(stecktAufgabe, falsch)).toBe(false);
  expect(reason(stecktAufgabe, falsch)).toBe("Nāvem ist Akkusativ.");
  expect(check(stecktAufgabe, wrong(stecktAufgabe))).toBe(false);
  const bild = satzbild(stecktAufgabe, solution(stecktAufgabe));
  expect(bild.at(-1)).toEqual({ text: "-t: er/sie", rolle: "subjekt", verborgen: true });
});

test("andocken: the attribute hangs at the word of the same KNG (UC kng-kongruenz)", () => {
  expect(optionen(andockAufgabe, 0)).toEqual(["1", "2", "3"]);
  expect(check(andockAufgabe, { wahl: ["2", undefined, undefined, undefined] })).toBe(true);
  expect(reason(andockAufgabe, { wahl: ["1", undefined, undefined, undefined] })).toBe(
    "Schau noch einmal auf „Magnam“. mercātor ist Nominativ, magnam Akkusativ.",
  );
  expect(reason(andockAufgabe, { wahl: ["3", undefined, undefined, undefined] })).toBe(
    "Schau noch einmal auf „Magnam“. Gleicher Kasus, Numerus, Genus.",
  );
  expect(label(andockAufgabe, "2", props)).toBe("amphoram");
  expect(satzbild(andockAufgabe, solution(andockAufgabe))[0]).toEqual({ text: "Magnam", rolle: "attribut", an: [2] });
});

test("ebene: main and subordinate clause (UC hauptsatz-und-nebensatz)", () => {
  expect(check(ebeneAufgabe, { wahl: ["hs", "ns"] })).toBe(true);
  expect(check(ebeneAufgabe, { wahl: ["ns", "hs"] })).toBe(false);
  expect(check(ebeneAufgabe, wrong(ebeneAufgabe))).toBe(false);
  expect(reason(ebeneAufgabe, { wahl: ["hs", "hs"] })).toBe(
    "Schau noch einmal auf „quod nāvis adest“. Eine Subjunktion öffnet einen Nebensatz.",
  );
});

test("an incomplete or malformed answer is not right", () => {
  expect(vollstaendig(rolleAufgabe, { wahl: ["akkobjekt", undefined, "praedikat"] })).toBe(false);
  expect(check(rolleAufgabe, { wahl: ["akkobjekt", "subjekt", "praedikat"] })).toBe(false);
  expect(check(rolleAufgabe, undefined as never)).toBe(false);
  expect(unanswered(props)).toBe("Wähle erst für jede Gruppe.");
});

test("every task: solution passes, wrong and the mistakes fail", () => {
  for (const task of props.tasks) {
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    for (const m of mistakes(task)) if (m) expect(check(task, m)).toBe(false);
  }
});

test("describe, params and show state the task and its solution", () => {
  const d = describe(rolleAufgabe, props, "de");
  expect(d.task).toBe("Bestimme jedes Satzglied. [Mercātōrem] [nauta] [salūtat]");
  expect(d.solution).toContain("Mercātōrem: Akk.-Objekt");
  expect(d.solution).toContain("eigenes Wort");
  expect(describe(stecktAufgabe, props, "de").solution).toContain("Subjekt: -t: er/sie");
  expect(describe(andockAufgabe, props, "de").solution).toContain("Magnam hängt an amphoram");
  expect(params(rolleAufgabe, props, "de")["Satz"]).toBe("[Mercātōrem] [nauta] [salūtat]");
  expect(show(solution(rolleAufgabe), rolleAufgabe, props)).toBe(
    "Mercātōrem → Akk.-Objekt, nauta → Subjekt, salūtat → Prädikat, als eigenes Wort",
  );
});
