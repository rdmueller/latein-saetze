import { expect, test } from "vite-plus/test";
import { baum, legende, liste, zeile } from "./Satzbild.ts";
import type { Gruppe, Rolle } from "./Satzbild.ts";

const rolle = (id: string, frage: string): Rolle => ({
  id,
  name: id,
  kurz: id,
  frage,
  farbe: "#000000",
  farbeDunkel: "#ffffff",
  linie: "einfach",
});
const rollen = [
  rolle("praedikat", "Was wird ausgesagt?"),
  rolle("subjekt", "Wer oder was?"),
  rolle("akkobjekt", "Wen oder was?"),
  rolle("adverbiale", "Wo?"),
  rolle("praedikatsnomen", "Was ist …?"),
  rolle("attribut", "Was für ein …?"),
  rolle("subjunktion", "–"),
];

test("the predicate is the core, the others dock at it (UC subjekt-und-praedikat)", () => {
  const satz: Gruppe[] = [
    { text: "Mercātōrem", rolle: "akkobjekt" },
    { text: "nauta", rolle: "subjekt" },
    { text: "salūtat", rolle: "praedikat" },
  ];
  const b = baum(satz, rollen);
  expect(b.kern.map((k) => k.teil.text)).toEqual(["salūtat"]);
  expect(b.bausteine.map((k) => [k.teil.text, k.frage])).toEqual([
    ["Mercātōrem", "Wen oder was?"],
    ["nauta", "Wer oder was?"],
  ]);
  expect(zeile(satz)).toBe("Mercātōrem nauta salūtat");
});

test("a predicate noun without an belongs to the core (UC praedikatsnomen)", () => {
  const b = baum(
    [
      { text: "Titus", rolle: "subjekt" },
      { text: "amīcus", rolle: "praedikatsnomen" },
      { text: "est", rolle: "praedikat" },
    ],
    rollen,
  );
  expect(b.kern.map((k) => k.teil.text)).toEqual(["amīcus", "est"]);
  expect(b.bausteine).toHaveLength(1);
});

test("an attribute hangs at its block, also far away (UC attribut, kng-kongruenz)", () => {
  const satz: Gruppe[] = [
    { text: "Magnam", rolle: "attribut", an: [2] },
    { text: "mercātor", rolle: "subjekt" },
    { text: "amphoram", rolle: "akkobjekt" },
    { text: "portat", rolle: "praedikat" },
  ];
  const b = baum(satz, rollen);
  expect(b.bausteine.map((k) => k.teil.text)).toEqual(["mercātor", "amphoram"]);
  expect(b.bausteine[1]?.kinder.map((k) => [k.teil.text, k.frage])).toEqual([["Magnam", "Was für ein …?"]]);
  expect(liste(satz, rollen)[0]).toBe("attribut: Magnam (hängt an amphoram) – Was für ein …?");
});

test("a subordinate clause docks as one block with its own core (UC hauptsatz-und-nebensatz)", () => {
  const satz: Gruppe[] = [
    { text: "Titus", rolle: "subjekt" },
    { text: "gaudet", rolle: "praedikat" },
    {
      text: "quod nāvis adest",
      rolle: "adverbiale",
      frage: "Warum?",
      nebensatz: [
        { text: "quod", rolle: "subjunktion" },
        { text: "nāvis", rolle: "subjekt" },
        { text: "adest", rolle: "praedikat" },
      ],
    },
  ];
  const b = baum(satz, rollen);
  const ns = b.bausteine[1];
  expect(ns?.frage).toBe("Warum?");
  expect(ns?.nebensatz?.kern.map((k) => k.teil.text)).toEqual(["adest"]);
  expect(zeile(satz)).toBe("Titus gaudet quod nāvis adest");
  expect(legende(satz, rollen).map((r) => r.id)).toEqual(["praedikat", "subjekt", "adverbiale", "subjunktion"]);
});

test("a hidden subject is no word of the line but a block (UC subjekt-und-praedikat)", () => {
  const satz: Gruppe[] = [
    { text: "Nāvem", rolle: "akkobjekt" },
    { text: "exspectat", rolle: "praedikat" },
    { text: "-t: er/sie", rolle: "subjekt", verborgen: true },
  ];
  expect(zeile(satz)).toBe("Nāvem exspectat");
  expect(baum(satz, rollen).bausteine).toHaveLength(2);
});

test("an unknown role is a mistake of the data", () => {
  expect(() => baum([{ text: "x", rolle: "unbekannt" }], rollen)).toThrow(/unbekannte Rolle/);
});
