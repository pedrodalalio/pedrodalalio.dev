"use client";

import { useRef, useState } from "react";
import s from "./PrTracker.module.css";
import { numberLocale } from "@/content/i18n";
import { useLocale } from "../locale";
import { useLoop } from "./useLoop";

// Treinos registrados sem internet entram no gráfico; quando a conexão volta,
// tudo sincroniza e o recorde aparece. Passe o mouse nas barras; clique para
// recomeçar.
const loads = [60, 62.5, 62.5, 65, 67.5, 67.5, 70, 72.5];
const STEPS = loads.length + 4;
const text = {
  pt: {
    title: "Supino reto",
    offline: (n: number) => `Offline, ${n} no aparelho`,
    syncing: "Sincronizando",
    synced: "Sincronizado",
  },
  en: {
    title: "Bench press",
    offline: (n: number) => `Offline, ${n} on device`,
    syncing: "Syncing",
    synced: "Synced",
  },
};

export function PrTrackerVisual() {
  const locale = useLocale();
  const t = text[locale];
  const kg = (n: number) => n.toLocaleString(numberLocale[locale]);
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useLoop(ref, STEPS, 650);
  const [hover, setHover] = useState<number | null>(null);

  const shown = Math.min(step + 1, loads.length);
  const state = step < loads.length ? "offline" : step === loads.length ? "syncing" : "synced";
  const label = state === "offline" ? t.offline(shown) : state === "syncing" ? t.syncing : t.synced;

  return (
    <div
      ref={ref}
      className={s.root}
      onClick={() => setStep(0)}
      onPointerLeave={() => setHover(null)}
    >
      <div className={s.head}>
        <span className={s.title}>{t.title}</span>
        <span className={s.pill} data-state={state}>
          <i />
          {label}
        </span>
      </div>
      <div className={s.chart}>
        {loads.map((load, i) => (
          <div key={i} className={s.col} onPointerEnter={() => setHover(i)}>
            <span
              className={s.bar}
              data-on={i < shown || undefined}
              data-hover={hover === i || undefined}
              data-pending={(i < shown && state !== "synced") || undefined}
              style={{ "--h": (load - 50) / 25 } as React.CSSProperties}
            >
              {hover === i && i < shown && <span className={s.tip}>{kg(load)} kg</span>}
              {i === loads.length - 1 && state === "synced" && hover !== i && (
                <span className={s.pr}>PR</span>
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
