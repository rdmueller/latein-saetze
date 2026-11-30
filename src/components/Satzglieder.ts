// The logic of Satzglieder.vue: a Latin sentence in given word groups; for each group the learner chooses one thing.
// Mode "rolle": its role (Prädikat, Subjekt, …), and, where asked, whether the subject is a word or in the predicate.
// Mode "andocken": the group an attribute hangs at. Mode "ebene": main clause or subordinate clause. A task is one
// sentence of the block's list; an answer holds one choice per group. Pure functions, which the build tests over fixed
// seeds and every task number (the exercise contract).
import { rolleVon } from "./Satzbild.ts";
import type { Gruppe, Rolle } from "./Satzbild.ts";

/** A message for one wrong choice of one group. */
export interface Falsch {
  /** The index of the group. */
  gruppe: number;
  /** The wrong choice: a role id, "hs"/"ns", the index of a group as text, or "wort"/"steckt" for the subject. */
  wahl: string;
  /** What does not fit, with the rule and an example of another sentence; never the solution. */
  message: string;
}

/** One word group of a task. */
export interface Feld {
  /** The Latin words. */
  text: string;
  /** Its role, for the Satzbild (needed for every group in modes andocken and ebene where it shows). */
  rolle?: string;
  /** Mode rolle and ebene: the right choice; a group without it is fixed, not to choose. */
  loesung?: string;
  /** Mode andocken: the index of the group it hangs at; a group without it is fixed. */
  ziel?: number;
}

/** One sentence. */
export interface Aufgabe {
  modus: "rolle" | "andocken" | "ebene";
  /** The task, e.g. "Bestimme jedes Satzglied." */
  auftrag: string;
  /** The word groups in the order of the sentence. */
  gruppen: Feld[];
  /** Mode rolle: the role ids to choose from. */
  wahl?: string[];
  /** Mode rolle: ask whether the subject is a word of the sentence. */
  subjektFrage?: boolean;
  /** The subject in the predicate, e.g. "-t: er/sie/es"; set: the right answer is "steckt". */
  steckt?: string;
  /** Messages for typical wrong choices. */
  falsch?: Falsch[];
  /** The rule, for a wrong choice without its own message. */
  regel: string;
  /** The German sentence, shown with the Satzbild once the answer is right. */
  deutsch: string;
}

export interface Texte {
  /** The question of the subject line. */
  subjektFrage: string;
  /** The two choices of the subject line. */
  subjektWort: string;
  subjektPraedikat: string;
  /** Main clause and subordinate clause (mode ebene). */
  hs: string;
  ns: string;
  /** The question per group in mode andocken, with {wort}: "An welchem Wort hängt {wort}?" */
  andocken: string;
  /** The state, with {liste}: "Deine Wahl: {liste}". */
  stand: string;
  /** A group not chosen yet. */
  offen: string;
  /** How to use it with the keyboard. */
  tastatur: string;
  /** The message when the learner checks with a group not chosen. */
  ohne: string;
  /** The labels of the Satzbild shown when right. */
  kern: string;
  deutsch: string;
  legende: string;
  nebensatz: string;
  /** The heading line of the indented view (mode ebene). */
  eingerueckt: string;
}

export interface Props {
  rollen: Rolle[];
  tasks: Aufgabe[];
  texte: Texte;
}

/** One choice per group (undefined: open; fixed groups stay undefined), and the subject line. */
export interface Answer {
  wahl: (string | undefined)[];
  subjekt?: string;
}

/** The task of a task number: the block's sentences in turn. */
export function generate(seed: number, props: Pick<Props, "tasks">): Aufgabe {
  const n = props.tasks.length;
  const i = (((Math.trunc(seed) - 1) % n) + n) % n;
  const task = props.tasks[i] ?? props.tasks[0];
  if (!task) throw new Error("Satzglieder braucht mindestens eine Aufgabe.");
  return task;
}

/** The right choice of a group, or undefined for a fixed group. */
export function richtig(task: Aufgabe, index: number): string | undefined {
  const feld = task.gruppen[index];
  if (!feld) return undefined;
  if (task.modus === "andocken") return feld.ziel === undefined ? undefined : String(feld.ziel);
  return feld.loesung;
}

/** Whether a group is to choose. */
export const waehlbar = (task: Aufgabe, index: number) => richtig(task, index) !== undefined;

/** The right answer of the subject line, or undefined where it is not asked. */
export const subjektLoesung = (task: Aufgabe): string | undefined =>
  task.modus === "rolle" && task.subjektFrage ? (task.steckt ? "steckt" : "wort") : undefined;

/** The choices of a group: role ids, "hs"/"ns", or the indices of the other groups. */
export function optionen(task: Aufgabe, index: number): string[] {
  if (task.modus === "rolle") return task.wahl ?? [];
  if (task.modus === "ebene") return ["hs", "ns"];
  return task.gruppen.map((_, i) => String(i)).filter((i) => i !== String(index));
}

export function check(task: Aufgabe, answer: Answer): boolean {
  if (!answer || !Array.isArray(answer.wahl)) return false;
  const gruppen = task.gruppen.every((_, i) => !waehlbar(task, i) || answer.wahl[i] === richtig(task, i));
  const subjekt = subjektLoesung(task);
  return gruppen && (subjekt === undefined || answer.subjekt === subjekt);
}

export function solution(task: Aufgabe): Answer {
  const wahl = task.gruppen.map((_, i) => richtig(task, i));
  const subjekt = subjektLoesung(task);
  return subjekt === undefined ? { wahl } : { wahl, subjekt };
}

/** A wrong answer: the first typical wrong choice, else the first group with another choice. */
export function wrong(task: Aufgabe): Answer {
  const answer = solution(task);
  const typisch = task.falsch?.[0];
  if (typisch && typisch.gruppe >= 0) {
    answer.wahl[typisch.gruppe] = typisch.wahl;
    return answer;
  }
  if (typisch && typisch.gruppe === -1) return { ...answer, subjekt: typisch.wahl };
  const i = task.gruppen.findIndex((_, j) => waehlbar(task, j));
  const andere = optionen(task, i).find((o) => o !== richtig(task, i));
  answer.wahl[i] = andere ?? "?";
  return answer;
}

/** The message for a wrong answer: the first wrong group's own message, else the rule; group -1 is the subject line. */
export function reason(task: Aufgabe, answer: Answer, _props?: unknown, _lang?: string): string | undefined {
  if (check(task, answer)) return undefined;
  const wahl = answer?.wahl ?? [];
  for (let i = 0; i < task.gruppen.length; i++) {
    if (!waehlbar(task, i) || wahl[i] === richtig(task, i)) continue;
    const eigene = task.falsch?.find((f) => f.gruppe === i && f.wahl === wahl[i]);
    const wort = (task.gruppen[i]?.text ?? "").replace(/[.,!?;:]+$/, "");
    return `Schau noch einmal auf „${wort}“. ${eigene?.message ?? task.regel}`;
  }
  const eigene = task.falsch?.find((f) => f.gruppe === -1 && f.wahl === answer?.subjekt);
  return eigene?.message ?? task.regel;
}

/** The message when "Prüfen" comes before every group is chosen. */
export function unanswered(props: Pick<Props, "texte">, _lang?: string): string {
  return props.texte.ohne;
}

/** Whether every group (and the subject line) has a choice. */
export function vollstaendig(task: Aufgabe, answer: Answer): boolean {
  const gruppen = task.gruppen.every((_, i) => !waehlbar(task, i) || answer.wahl[i] !== undefined);
  return gruppen && (subjektLoesung(task) === undefined || answer.subjekt !== undefined);
}

/** The label of a choice: the role's short name, "Hauptsatz"/"Nebensatz", or the text of a group. */
export function label(task: Aufgabe, wahl: string, props: Pick<Props, "rollen" | "texte">): string {
  if (task.modus === "rolle") {
    if (wahl === "wort") return props.texte.subjektWort;
    if (wahl === "steckt") return props.texte.subjektPraedikat;
    return rolleVon(props.rollen, wahl).kurz;
  }
  if (task.modus === "ebene") return wahl === "hs" ? props.texte.hs : props.texte.ns;
  return task.gruppen[Number(wahl)]?.text ?? wahl;
}

/** A group's words without the punctuation at its end. */
const rein = (text: string) => text.replace(/[.,!?;:]+$/, "");

/** The sentence as text, each group in brackets. */
export const satz = (task: Aufgabe) => task.gruppen.map((g) => `[${g.text}]`).join(" ");

/** The groups of the Satzbild of an answer (modes rolle and andocken). */
export function satzbild(task: Aufgabe, answer: Answer): Gruppe[] {
  const gruppen: Gruppe[] = task.gruppen.map((g, i) => {
    const wahl = answer.wahl[i];
    if (task.modus === "rolle") return { text: g.text, rolle: wahl ?? g.rolle ?? "praedikat" };
    const an = task.modus === "andocken" && wahl !== undefined ? [Number(wahl)] : undefined;
    return an ? { text: g.text, rolle: g.rolle ?? "attribut", an } : { text: g.text, rolle: g.rolle ?? "praedikat" };
  });
  if (task.steckt && answer.subjekt === "steckt") {
    gruppen.push({ text: task.steckt, rolle: "subjekt", verborgen: true });
  }
  return gruppen;
}

/** The task as a learner sees it, and its solution. */
export function describe(task: Aufgabe, props: Pick<Props, "rollen" | "texte">, _lang: string) {
  const loesung = solution(task);
  const teile = task.gruppen
    .map((g, i) => {
      const wahl = loesung.wahl[i];
      if (wahl === undefined) return undefined;
      return task.modus === "andocken"
        ? `${rein(g.text)} hängt an ${rein(label(task, wahl, props))}`
        : `${rein(g.text)}: ${label(task, wahl, props)}`;
    })
    .filter(Boolean)
    .join("; ");
  const subjekt =
    loesung.subjekt === undefined
      ? ""
      : loesung.subjekt === "steckt"
        ? ` Subjekt: ${task.steckt ?? ""}.`
        : " Das Subjekt steht als eigenes Wort im Satz.";
  return {
    task: `${task.auftrag} ${satz(task)}`,
    solution: `${teile}.${subjekt} ${task.deutsch}`,
  };
}

/** The task once, for the tutor. */
export function template(_props: unknown, _lang: string): string {
  return "Satz in Wortgruppen: {Satz} – {Auftrag}";
}

export function params(task: Aufgabe, _props: unknown, _lang: string): Record<string, string> {
  return { Satz: satz(task), Auftrag: task.auftrag };
}

/** Per about.mistakes the answer it gives: the task's first typical wrong choice. */
export function mistakes(task: Aufgabe, _props?: unknown): (Answer | undefined)[] {
  return [task.falsch && task.falsch.length > 0 ? wrong(task) : undefined];
}

export function show(answer: Answer, task: Aufgabe, props: Pick<Props, "rollen" | "texte">, _lang?: string): string {
  const teile = task.gruppen
    .map((g, i) => {
      const wahl = answer?.wahl?.[i];
      if (!waehlbar(task, i)) return undefined;
      return `${rein(g.text)} → ${wahl === undefined ? "?" : label(task, wahl, props)}`;
    })
    .filter(Boolean);
  if (answer?.subjekt !== undefined) teile.push(label(task, answer.subjekt, props));
  return teile.join(", ");
}

/** What the exercise is, for a tutor. */
export const about = {
  task: "Ein lateinischer Satz steht in Wortgruppen da. Unter jeder Gruppe wählt das Kind eine Rolle (Prädikat, Subjekt, Objekt …), das Wort, an dem ein Attribut hängt, oder Hauptsatz/Nebensatz, und drückt „Prüfen“. Ist alles richtig, erscheint das Satzbild.",
  answer: "Je Wortgruppe eine Wahl, manchmal dazu: Steht das Subjekt als eigenes Wort da oder steckt es im Prädikat?",
  correct:
    "Richtig, wenn jede Gruppe die Rolle hat, die ihre Endung und die Frage an das Prädikat zeigen (Wer oder was? Nominativ; Wen oder was? Akkusativ; Wem? Dativ; Wo, wann, wie, warum? adverbiale Bestimmung), ein Attribut an dem Wort mit gleichem Kasus, Numerus und Genus hängt, und ein Nebensatz mit einer Subjunktion beginnt.",
  mistakes: [
    "Die typische Verwechslung der Aufgabe, etwa das erste Nomen für das Subjekt gehalten, ein Akkusativ für das Subjekt oder ein Prädikatsnomen für ein Objekt.",
  ],
};
