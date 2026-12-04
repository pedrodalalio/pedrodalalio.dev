"use client";

import { useRef, useState } from "react";
import s from "./NestForum.module.css";
import { useLocale } from "../locale";
import { useLoop } from "./useLoop";

// Clean Architecture em camadas: a requisição entra pela borda, passa pelos
// casos de uso, chega ao domínio e volta com a resposta. Passe o mouse numa
// camada para ver o que ela faz; clique para mandar outra requisição.
const C = 205; // centro dos anéis
const rings = [
  { id: "infra", r: 80 },
  { id: "app", r: 54 },
  { id: "domain", r: 28 },
];
const text = {
  pt: {
    infra: ["Infra", "NestJS e Prisma ficam na borda e podem ser trocados."],
    app: ["Casos de uso", "Perguntar, responder, votar, escolher a melhor resposta."],
    domain: ["Domínio", "As regras do fórum, sem depender de framework."],
  },
  en: {
    infra: ["Infra", "NestJS and Prisma sit at the edge and can be swapped out."],
    app: ["Use cases", "Ask, answer, vote, choose the best answer."],
    domain: ["Domain", "The forum's rules, independent of any framework."],
  },
} as const;
// posição x do pacote em cada fase (0 = fora, antes de entrar)
const path = [40, 138, 164, C, 164, 40, 40];
const active = ["", "infra", "app", "domain", "app", "infra", ""];

export function NestForumVisual() {
  const t = text[useLocale()];
  const layers = rings.map((l) => ({
    ...l,
    label: t[l.id as keyof typeof t][0],
    note: t[l.id as keyof typeof t][1],
  }));
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useLoop(ref, path.length, 900);
  const [hover, setHover] = useState<string | null>(null);
  const note = layers.find((l) => l.id === hover)?.note;

  return (
    <div
      ref={ref}
      className={s.root}
      onClick={() => setPhase(0)}
      onPointerLeave={() => setHover(null)}
    >
      <svg viewBox="0 0 320 180" className={s.svg}>
        <path className={s.wire} d={`M8 90 H${C - 80}`} />
        {layers.map((l) => (
          <g
            key={l.id}
            className={s.layer}
            data-on={active[phase] === l.id || hover === l.id || undefined}
            onPointerEnter={() => setHover(l.id)}
          >
            <circle cx={C} cy={90} r={l.r} />
            <text x={C} y={l.id === "domain" ? 93 : 90 - l.r + 14}>
              {l.label}
            </text>
          </g>
        ))}
        <text className={s.req} x="8" y="80" data-on={phase >= 1 && phase <= 4 ? "" : undefined}>
          POST /questions
        </text>
        <text className={s.res} x="8" y="110" data-on={phase >= 5 ? "" : undefined}>
          201 Created
        </text>
        <circle
          className={s.packet}
          cx={0}
          cy={90}
          r={4.5}
          data-back={phase >= 4 || undefined}
          style={{ transform: `translateX(${path[phase]}px)` }}
        />
      </svg>
      <p className={s.note}>{note ?? " "}</p>
    </div>
  );
}
