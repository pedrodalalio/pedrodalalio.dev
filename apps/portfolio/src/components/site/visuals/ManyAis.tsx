"use client";

import { useRef, useState } from "react";
import s from "./ManyAis.module.css";
import { useLocale } from "../locale";
import { useLoop } from "./useLoop";

// Uma pergunta vai para três modelos; eles rascunham em paralelo, criticam
// uns aos outros e um agregador consolida. Passe o mouse num modelo para ver
// as conexões dele; clique para fazer outra pergunta.
const models = [
  { id: "a", name: "Google", y: 34 },
  { id: "b", name: "Groq", y: 90 },
  { id: "c", name: "Mistral", y: 146 },
];
const phaseNames = {
  pt: ["pergunta", "rascunhos", "crítica", "revisão", "síntese", "pronto"],
  en: ["question", "drafts", "critique", "revision", "synthesis", "done"],
};
const PHASES = 6;

export function ManyAisVisual() {
  const names = phaseNames[useLocale()];
  const ref = useRef<HTMLDivElement>(null);
  // fase 0 limpa a tela; 1..6 seguem PHASES (a última é o estado completo)
  const [phase, setPhase] = useLoop(ref, PHASES + 1, 1100);
  const [hover, setHover] = useState<string | null>(null);

  const lit = (id: string) => (hover === null || hover === id ? undefined : "");

  return (
    <div
      ref={ref}
      className={s.root}
      data-phase={phase}
      onClick={() => setPhase(0)}
      onPointerLeave={() => setHover(null)}
    >
      <svg viewBox="0 0 320 180" className={s.svg}>
        {/* pergunta para cada modelo */}
        {models.map((m) => (
          <path
            key={`in-${m.id}`}
            className={`${s.link} ${s.in}`}
            data-dim={lit(m.id)}
            d={`M62 90 C 90 90, 92 ${m.y}, 120 ${m.y}`}
            pathLength={1}
          />
        ))}
        {/* crítica entre modelos */}
        {[
          ["a", "b", "M196 40 C 214 52, 214 78, 196 88"],
          ["b", "c", "M196 96 C 214 108, 214 134, 196 144"],
          ["a", "c", "M200 34 C 236 60, 236 120, 200 146"],
        ].map(([from, to, d]) => (
          <path
            key={`cr-${from}${to}`}
            className={`${s.link} ${s.critique}`}
            data-dim={hover && hover !== from && hover !== to ? "" : undefined}
            d={d}
            pathLength={1}
          />
        ))}
        {/* modelos para o agregador */}
        {models.map((m) => (
          <path
            key={`out-${m.id}`}
            className={`${s.link} ${s.out}`}
            data-dim={lit(m.id)}
            d={`M196 ${m.y} C 230 ${m.y}, 236 90, 262 90`}
            pathLength={1}
          />
        ))}

        <g className={s.question}>
          <rect x="6" y="74" width="56" height="32" rx="8" />
          <text x="34" y="94">
            ?
          </text>
        </g>

        {models.map((m, i) => (
          <g
            key={m.id}
            className={s.model}
            data-dim={lit(m.id)}
            onPointerEnter={() => setHover(m.id)}
            style={{ "--i": i } as React.CSSProperties}
          >
            <rect x="120" y={m.y - 20} width="76" height="40" rx="8" />
            <text x="130" y={m.y - 5} className={s.name}>
              {m.name}
            </text>
            <rect className={s.line} x="130" y={m.y + 3} width="56" height="3" rx="1.5" />
            <rect
              className={`${s.line} ${s.line2}`}
              x="130"
              y={m.y + 10}
              width="40"
              height="3"
              rx="1.5"
            />
            <circle className={s.check} cx="186" cy={m.y - 9} r="4" />
          </g>
        ))}

        <g className={s.final}>
          <rect x="262" y="66" width="52" height="48" rx="8" />
          <rect className={s.fline} x="270" y="80" width="36" height="3" rx="1.5" />
          <rect className={s.fline} x="270" y="88" width="30" height="3" rx="1.5" />
          <rect className={s.fline} x="270" y="96" width="34" height="3" rx="1.5" />
        </g>
      </svg>
      <p className={s.caption}>{phase > 0 ? names[phase - 1] : ""}</p>
    </div>
  );
}
