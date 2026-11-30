<script setup lang="ts">
// Bestimme die Satzglieder: a Latin sentence in given word groups. Under each group the learner chooses its role, the
// word it hangs at, or main/subordinate clause (radio groups, arrow keys). It is the input of the task: it emits the
// answer at each change, and the explainer draws "Prüfen", checks it and gives the feedback. Nothing before "Prüfen"
// says whether a choice is right. Once a checked answer is right, the Satzbild (or the indented view) appears below.
import { computed, ref, useId, watch } from "vue";
import Satzbild from "./Satzbild.vue";
import { rolleVon } from "./Satzbild.ts";
import { check, generate, label, optionen, satzbild, subjektLoesung, vollstaendig, waehlbar } from "./Satzglieder.ts";
import type { Answer } from "./Satzglieder.ts";

const props = defineProps<{
  /** The roles of src/data/rollen.yaml. */
  rollen: {
    id: string;
    name: string;
    kurz: string;
    frage: string;
    farbe: string;
    farbeDunkel: string;
    linie: string;
  }[];
  /** The sentences of the block, one per task number in turn. */
  tasks: {
    modus: "rolle" | "andocken" | "ebene";
    auftrag: string;
    gruppen: { text: string; rolle?: string; loesung?: string; ziel?: number }[];
    wahl?: string[];
    subjektFrage?: boolean;
    steckt?: string;
    falsch?: { gruppe: number; wahl: string; message: string }[];
    regel: string;
    deutsch: string;
  }[];
  texte: {
    subjektFrage: string;
    subjektWort: string;
    subjektPraedikat: string;
    hs: string;
    ns: string;
    andocken: string;
    stand: string;
    offen: string;
    tastatur: string;
    ohne: string;
    kern: string;
    deutsch: string;
    legende: string;
    nebensatz: string;
    eingerueckt: string;
  };
  /** The task number, which the explainer gives. */
  seed: number;
  /** Whether the explainer checked the answer given now. */
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const id = useId();
const task = computed(() => generate(props.seed, props));
const wahl = ref<(string | undefined)[]>([]);
const subjekt = ref<string | undefined>(undefined);

watch(
  () => props.seed,
  () => {
    wahl.value = task.value.gruppen.map(() => undefined);
    subjekt.value = undefined;
  },
  { immediate: true },
);

const antwort = computed<Answer>(() => {
  const answer: Answer = { wahl: [...wahl.value] };
  if (subjektLoesung(task.value) !== undefined && subjekt.value !== undefined) answer.subjekt = subjekt.value;
  return answer;
});

// Only a complete answer goes to the explainer: "Prüfen" with a group open then asks to choose for every group.
function melde(): void {
  emit("answer", vollstaendig(task.value, antwort.value) ? antwort.value : undefined);
}

function waehle(index: number, wert: string): void {
  const neu = [...wahl.value];
  neu[index] = wert;
  wahl.value = neu;
  melde();
}

function waehleSubjekt(wert: string): void {
  subjekt.value = wert;
  melde();
}

const fuellen = (text: string, werte: Record<string, string>) =>
  text.replace(/\{(\w+)\}/g, (_, k: string) => werte[k] ?? "");

/** The legend of a group: its words, and in mode andocken the question. */
const frage = (index: number) => {
  const text = (task.value.gruppen[index]?.text ?? "").replace(/[.,!?;:]+$/, "");
  return task.value.modus === "andocken" ? fuellen(props.texte.andocken, { wort: text }) : text;
};

/** The look of a group in the sentence line: the chosen role's line (mode rolle), else its own role. */
function stil(index: number): { class: string; style: Record<string, string> } {
  const g = task.value.gruppen[index];
  const rid = task.value.modus === "rolle" ? wahl.value[index] : task.value.modus === "andocken" ? g?.rolle : undefined;
  if (!rid || ["hs", "ns"].includes(rid)) return { class: "", style: {} };
  const rolle = rolleVon(props.rollen, rid);
  return {
    class: `satzglieder-linie-${rolle.linie}`,
    style: { "--rolle-hell": rolle.farbe, "--rolle-dunkel": rolle.farbeDunkel },
  };
}

const stand = computed(() => {
  const teile = task.value.gruppen
    .map((g, i) => {
      if (!waehlbar(task.value, i)) return undefined;
      const w = wahl.value[i];
      return `${g.text.replace(/[.,!?;:]+$/, "")}: ${w === undefined ? props.texte.offen : label(task.value, w, props)}`;
    })
    .filter(Boolean) as string[];
  if (subjektLoesung(task.value) !== undefined) {
    teile.push(
      `${props.texte.subjektFrage} ${subjekt.value === undefined ? props.texte.offen : label(task.value, subjekt.value, props)}`,
    );
  }
  return fuellen(props.texte.stand, { liste: teile.join("; ") });
});

const richtig = computed(() => props.checked && check(task.value, antwort.value));
const bild = computed(() => satzbild(task.value, antwort.value));

/** The indented view (mode ebene): consecutive groups of one level make a line. */
const zeilen = computed(() => {
  const liste: { ebene: string; text: string }[] = [];
  task.value.gruppen.forEach((g, i) => {
    const ebene = wahl.value[i] ?? g.loesung ?? "hs";
    const letzte = liste[liste.length - 1];
    if (letzte && letzte.ebene === ebene) letzte.text += ` ${g.text}`;
    else liste.push({ ebene, text: g.text });
  });
  return liste;
});
</script>

<template>
  <div class="satzglieder">
    <p>{{ task.auftrag }}</p>
    <p class="satzglieder-satz" lang="la">
      <span
        v-for="(g, i) in task.gruppen"
        :key="`${seed}-s-${i}`"
        class="satzglieder-gruppe"
        :class="[stil(i).class, { 'satzglieder-fest': !waehlbar(task, i) }]"
        :style="stil(i).style"
        >{{ g.text }}</span
      >
    </p>
    <template v-for="(_, i) in task.gruppen" :key="`${seed}-f-${i}`">
      <fieldset v-if="waehlbar(task, i)" class="satzglieder-feld">
        <legend :lang="task.modus === 'andocken' ? 'de' : 'la'">{{ frage(i) }}</legend>
        <div class="satzglieder-optionen">
          <label v-for="o in optionen(task, i)" :key="o" class="satzglieder-option">
            <input type="radio" :name="`${id}-${i}`" :value="o" :checked="wahl[i] === o" @change="waehle(i, o)" /><span
              aria-hidden="true"
              class="satzglieder-punkt"
              >{{ wahl[i] === o ? "●" : "○" }}</span
            ><span :lang="task.modus === 'andocken' ? 'la' : 'de'">{{ label(task, o, $props) }}</span>
          </label>
        </div>
      </fieldset>
    </template>
    <fieldset v-if="subjektLoesung(task) !== undefined" class="satzglieder-feld">
      <legend>{{ texte.subjektFrage }}</legend>
      <div class="satzglieder-optionen">
        <label v-for="o in ['wort', 'steckt']" :key="o" class="satzglieder-option">
          <input
            type="radio"
            :name="`${id}-subjekt`"
            :value="o"
            :checked="subjekt === o"
            @change="waehleSubjekt(o)"
          /><span aria-hidden="true" class="satzglieder-punkt">{{ subjekt === o ? "●" : "○" }}</span
          ><span>{{ label(task, o, $props) }}</span>
        </label>
      </div>
    </fieldset>
    <p class="satzglieder-stand" aria-live="polite">{{ stand }}</p>
    <p class="satzglieder-tastatur">{{ texte.tastatur }}</p>
    <div v-if="richtig" class="satzglieder-belohnung">
      <template v-if="task.modus === 'ebene'">
        <p class="satzglieder-eingerueckt-titel">{{ texte.eingerueckt }}</p>
        <p
          v-for="(z, j) in zeilen"
          :key="`${seed}-z-${j}`"
          class="satzglieder-zeile"
          :class="{ 'satzglieder-zeile-ns': z.ebene === 'ns' }"
        >
          <span class="satzglieder-ebene">{{ z.ebene === "ns" ? texte.ns : texte.hs }}</span>
          <span lang="la">{{ z.text }}</span>
        </p>
        <p>{{ texte.deutsch }} {{ task.deutsch }}</p>
      </template>
      <Satzbild
        v-else
        :rollen="rollen"
        :satz="bild"
        :deutsch="task.deutsch"
        :texte="{ kern: texte.kern, deutsch: texte.deutsch, legende: texte.legende, nebensatz: texte.nebensatz }"
      />
    </div>
  </div>
</template>

<style scoped>
.satzglieder {
  position: relative;
}

.satzglieder-gruppe {
  --rolle: var(--rolle-hell);
}

@media (prefers-color-scheme: dark) {
  .satzglieder-gruppe {
    --rolle: var(--rolle-dunkel);
  }
}

.satzglieder-satz {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin: 0.5rem 0 1rem;
  font-size: 1.3rem;
  line-height: 1.9;
}

.satzglieder-gruppe {
  padding: 0 0.4rem 0.15rem;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-background);
  text-underline-offset: 0.3em;
  text-decoration-thickness: 3px;
  text-decoration-color: var(--rolle);
}

.satzglieder-fest {
  border-style: dashed;
  color: var(--page-muted);
}

.satzglieder-linie-doppelt {
  text-decoration-line: underline;
  text-decoration-style: double;
  font-weight: 700;
}

.satzglieder-linie-einfach {
  text-decoration-line: underline;
}

.satzglieder-linie-gestrichelt {
  text-decoration-line: underline;
  text-decoration-style: dashed;
}

.satzglieder-linie-gepunktet {
  text-decoration-line: underline;
  text-decoration-style: dotted;
}

.satzglieder-linie-gewellt {
  text-decoration-line: underline;
  text-decoration-style: wavy;
  text-decoration-thickness: 2px;
}

.satzglieder-linie-strichpunktiert {
  background-image: repeating-linear-gradient(
    90deg,
    var(--rolle) 0 12px,
    transparent 12px 16px,
    var(--rolle) 16px 19px,
    transparent 19px 23px
  );
  background-position: 0 100%;
  background-size: 100% 3px;
  background-repeat: no-repeat;
}

.satzglieder-linie-gestrichelt-doppelt {
  text-decoration-line: underline overline;
  text-decoration-style: dashed;
  font-weight: 700;
}

.satzglieder-linie-rahmen {
  border: 2px solid var(--rolle);
  font-weight: 700;
}

.satzglieder-feld {
  margin: 0 0 0.75rem;
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
}

.satzglieder-feld legend {
  padding: 0 0.3rem;
  font-weight: 700;
}

.satzglieder-optionen {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.satzglieder-option {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-height: 44px;
  padding: 0.25rem 0.7rem;
  border: 1px solid var(--page-border);
  border-radius: 1.5rem;
  background: var(--page-background);
  cursor: pointer;
}

.satzglieder-option input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}

.satzglieder-option:has(input:checked) {
  border: 3px solid var(--page-accent);
  font-weight: 700;
}

.satzglieder-option:has(input:focus-visible) {
  outline: 3px solid var(--page-accent);
  outline-offset: 2px;
}

.satzglieder-punkt {
  color: var(--page-accent);
}

.satzglieder-stand {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

@media (pointer: coarse) {
  .satzglieder-tastatur {
    display: none;
  }
}

.satzglieder-tastatur {
  margin: 0.25rem 0 0;
  color: var(--page-muted);
  font-size: 0.875rem;
}

.satzglieder-belohnung {
  margin-top: 1rem;
}

.satzglieder-eingerueckt-titel {
  margin: 0 0 0.5rem;
  font-weight: 700;
}

.satzglieder-zeile {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0 0 0.4rem;
  font-size: 1.2rem;
}

.satzglieder-zeile-ns {
  margin-left: 2rem;
  padding-left: 0.5rem;
  border-left: 3px solid var(--page-muted);
}

.satzglieder-ebene {
  color: var(--page-muted);
  font-size: 0.85rem;
}
</style>
