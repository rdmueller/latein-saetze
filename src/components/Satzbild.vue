<script setup lang="ts">
// The Satzbild: a Latin sentence with a line under each group (colour and line kind of its role), then the core (the
// predicate) with the blocks docked at it, each with its question; attributes hang indented under their block, a
// subordinate clause docks as one framed block with its own core. Then the German sentence and the legend. Only a
// figure, no exercise; its model is in Satzbild.ts.
import { computed } from "vue";
import { baum, legende, rolleVon, sichtbar } from "./Satzbild.ts";
import type { Rolle, Teil } from "./Satzbild.ts";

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
  /** The word groups of the sentence. */
  satz: {
    text: string;
    rolle: string;
    an?: number[];
    frage?: string;
    verborgen?: boolean;
    nebensatz?: { text: string; rolle: string; an?: number[]; frage?: string; verborgen?: boolean }[];
  }[];
  /** The German sentence. */
  deutsch: string;
  /** The labels: kern ("Kern: Prädikat"), deutsch ("Deutsch:"), legende ("Legende"), nebensatz ("Nebensatz"). */
  texte: { kern: string; deutsch: string; legende: string; nebensatz: string };
}>();

const bild = computed(() => baum(props.satz, props.rollen));
const zeichen = computed(() => legende(props.satz, props.rollen));

/** The colours and the line kind of a role, as CSS variables and a class. */
function stil(id: string): { class: string; style: Record<string, string> } {
  const rolle: Rolle = rolleVon(props.rollen, id);
  return {
    class: `satzbild-linie-${rolle.linie}`,
    style: { "--rolle-hell": rolle.farbe, "--rolle-dunkel": rolle.farbeDunkel },
  };
}

const teileVon = <T extends Teil>(teile: readonly T[]): T[] => sichtbar(teile);
</script>

<template>
  <div class="satzbild">
    <p class="satzbild-zeile" lang="la">
      <template v-for="(g, i) in teileVon(satz)" :key="`z-${i}`">
        <span v-if="g.nebensatz" class="satzbild-rahmen">
          <span
            v-for="(t, j) in teileVon(g.nebensatz)"
            :key="`n-${j}`"
            class="satzbild-wort"
            :class="stil(t.rolle).class"
            :style="stil(t.rolle).style"
            >{{ t.text }}</span
          >
        </span>
        <span v-else class="satzbild-wort" :class="stil(g.rolle).class" :style="stil(g.rolle).style">{{ g.text }}</span>
      </template>
    </p>
    <div class="satzbild-bild">
      <p class="satzbild-kern">
        <span class="satzbild-kern-name">{{ texte.kern }}</span>
        <span lang="la">
          <span
            v-for="k in bild.kern"
            :key="`k-${k.index}`"
            class="satzbild-wort"
            :class="stil(k.teil.rolle).class"
            :style="stil(k.teil.rolle).style"
            >{{ k.teil.text }}</span
          >
        </span>
      </p>
      <ul class="satzbild-bausteine">
        <li
          v-for="b in bild.bausteine"
          :key="`b-${b.index}`"
          class="satzbild-baustein"
          :style="stil(b.teil.rolle).style"
        >
          <span class="satzbild-frage">{{ b.frage }}</span>
          <span v-if="b.nebensatz" class="satzbild-nebensatz">
            <span class="satzbild-kern-name">{{ texte.nebensatz }}</span>
            <span class="satzbild-kern satzbild-kern-klein">
              <span class="satzbild-kern-name">{{ texte.kern }}</span>
              <span lang="la">
                <span
                  v-for="k in b.nebensatz.kern"
                  :key="`nk-${k.index}`"
                  class="satzbild-wort"
                  :class="stil(k.teil.rolle).class"
                  :style="stil(k.teil.rolle).style"
                  >{{ k.teil.text }}</span
                >
              </span>
            </span>
            <span v-for="n in b.nebensatz.bausteine" :key="`nb-${n.index}`" class="satzbild-teil">
              <span class="satzbild-frage">{{ n.frage }}</span>
              <span
                class="satzbild-wort"
                :class="[stil(n.teil.rolle).class, { 'satzbild-verborgen': n.teil.verborgen }]"
                :style="stil(n.teil.rolle).style"
                :lang="n.teil.verborgen ? 'de' : 'la'"
                >{{ n.teil.text }}</span
              >
            </span>
          </span>
          <span
            v-else
            class="satzbild-wort"
            :class="[stil(b.teil.rolle).class, { 'satzbild-verborgen': b.teil.verborgen }]"
            :style="stil(b.teil.rolle).style"
            :lang="b.teil.verborgen ? 'de' : 'la'"
            >{{ b.teil.text }}</span
          >
          <span v-for="a in b.kinder" :key="`a-${a.index}`" class="satzbild-attribut">
            <span class="satzbild-frage">{{ a.frage }}</span>
            <span class="satzbild-wort" :class="stil(a.teil.rolle).class" :style="stil(a.teil.rolle).style" lang="la">{{
              a.teil.text
            }}</span>
          </span>
        </li>
      </ul>
    </div>
    <p class="satzbild-deutsch">{{ texte.deutsch }} {{ deutsch }}</p>
    <p class="satzbild-legende">
      <span class="satzbild-legende-name">{{ texte.legende }}:</span>
      <span v-for="r in zeichen" :key="r.id" class="satzbild-legende-eintrag">
        <span
          class="satzbild-wort satzbild-muster"
          :class="stil(r.id).class"
          :style="stil(r.id).style"
          aria-hidden="true"
          >Abc</span
        >
        {{ r.name }}
      </span>
    </p>
  </div>
</template>

<style scoped>
.satzbild {
  margin: 1rem 0;
  padding: 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
  color: var(--page-text);
}

.satzbild-wort,
.satzbild-baustein,
.satzbild-legende-eintrag {
  --rolle: var(--rolle-hell);
}

@media (prefers-color-scheme: dark) {
  .satzbild-wort,
  .satzbild-baustein,
  .satzbild-legende-eintrag {
    --rolle: var(--rolle-dunkel);
  }
}

.satzbild-zeile {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem 0.75rem;
  margin: 0 0 1rem;
  font-size: 1.3rem;
  line-height: 1.8;
}

.satzbild-wort {
  padding-bottom: 0.15rem;
  text-underline-offset: 0.3em;
  text-decoration-thickness: 3px;
  text-decoration-color: var(--rolle);
}

.satzbild-linie-doppelt {
  text-decoration-line: underline;
  text-decoration-style: double;
  font-weight: 700;
}

.satzbild-linie-einfach {
  text-decoration-line: underline;
  text-decoration-style: solid;
}

.satzbild-linie-gestrichelt {
  text-decoration-line: underline;
  text-decoration-style: dashed;
}

.satzbild-linie-gepunktet {
  text-decoration-line: underline;
  text-decoration-style: dotted;
}

.satzbild-linie-gewellt {
  text-decoration-line: underline;
  text-decoration-style: wavy;
  text-decoration-thickness: 2px;
}

.satzbild-linie-strichpunktiert {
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

.satzbild-linie-gestrichelt-doppelt {
  background-image:
    repeating-linear-gradient(90deg, var(--rolle) 0 9px, transparent 9px 14px),
    repeating-linear-gradient(90deg, var(--rolle) 0 9px, transparent 9px 14px);
  background-position:
    0 100%,
    0 calc(100% - 6px);
  background-size:
    100% 3px,
    100% 3px;
  background-repeat: no-repeat;
  padding-bottom: 0.5rem;
  font-weight: 700;
}

.satzbild-linie-rahmen {
  padding: 0 0.3rem;
  border: 2px solid var(--rolle);
  border-radius: 0.3rem;
  font-weight: 700;
}

.satzbild-rahmen {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0.6rem 0.75rem;
  padding: 0 0.5rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-background);
}

.satzbild-bild {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.satzbild-kern {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.5rem;
  margin: 0;
  padding: 0.5rem 0.9rem;
  border: 3px double var(--page-text);
  border-radius: 0.5rem;
  background: var(--page-background);
  font-size: 1.2rem;
}

.satzbild-kern-klein {
  font-size: 1.05rem;
}

.satzbild-kern-name {
  color: var(--page-muted);
  font-size: 0.85rem;
}

.satzbild-kern span[lang="la"] {
  display: inline-flex;
  gap: 0.5rem;
}

.satzbild-bausteine {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
  margin: 1rem 0 0;
  padding: 1rem 0 0;
  border-top: 2px solid var(--page-muted);
  list-style: none;
}

.satzbild-baustein {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.3rem;
  padding: 0.5rem 0.75rem;
  border: 2px solid var(--rolle);
  border-radius: 0.5rem;
  background: var(--page-background);
  font-size: 1.15rem;
}

.satzbild-baustein::before {
  position: absolute;
  top: calc(-1rem - 2px);
  left: 50%;
  width: 2px;
  height: 1rem;
  background: var(--page-muted);
  content: "";
}

.satzbild-frage {
  color: var(--page-muted);
  font-size: 0.85rem;
}

.satzbild-verborgen {
  font-style: italic;
  text-decoration: none;
}

.satzbild-attribut,
.satzbild-teil {
  display: flex;
  flex-direction: column;
  margin-left: 1rem;
  padding-left: 0.5rem;
  border-left: 2px solid var(--page-muted);
}

.satzbild-nebensatz {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  padding: 0.4rem;
  border-radius: 0.4rem;
  background: var(--page-surface);
}

.satzbild-deutsch {
  margin: 1rem 0 0.5rem;
}

.satzbild-legende {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  margin: 0;
  color: var(--page-muted);
  font-size: 0.9rem;
}

.satzbild-muster {
  color: var(--page-text);
}

@media (max-width: 520px) {
  .satzbild-bausteine {
    flex-direction: column;
    align-items: stretch;
    margin-left: 1rem;
    padding: 0 0 0 1rem;
    border-top: none;
    border-left: 2px solid var(--page-muted);
  }

  .satzbild-bild {
    align-items: flex-start;
  }

  .satzbild-baustein::before {
    top: 50%;
    left: calc(-1rem - 2px);
    width: 1rem;
    height: 2px;
  }
}
</style>
