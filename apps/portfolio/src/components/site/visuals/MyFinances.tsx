"use client";

import { useRef, useState } from "react";
import s from "./MyFinances.module.css";
import { numberLocale } from "@/content/i18n";
import { useLocale } from "../locale";
import { useLoop } from "./useLoop";

// Uma compra parcelada vira parcelas mês a mês nas faturas futuras.
// Clique no "12x" para trocar o parcelamento; passe o mouse nos meses.
const base = [0.42, 0.55, 0.38, 0.5, 0.46, 0.6, 0.4, 0.52, 0.44, 0.58, 0.48, 0.62];
const options = [3, 6, 12];
const TOTAL = 3600;
const text = {
  pt: {
    item: "Notebook",
    months: ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"],
    plan: (n: number, v: string) => `${n}x de ${v}`,
    parcel: (v: string) => `${v} de parcela`,
    none: "sem parcela",
  },
  en: {
    item: "Laptop",
    months: ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"],
    plan: (n: number, v: string) => `${n}x ${v}`,
    parcel: (v: string) => `${v} installment`,
    none: "no installment",
  },
};
const MONTHS = 12;

export function MyFinancesVisual() {
  const locale = useLocale();
  const t = text[locale];
  const months = t.months;
  const brl = (n: number) =>
    n.toLocaleString(numberLocale[locale], {
      style: "currency",
      currency: "BRL",
      maximumFractionDigits: 0,
    });
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useLoop(ref, MONTHS + 6, 240);
  const [n, setN] = useState(12);
  const [hover, setHover] = useState<number | null>(null);

  const revealed = Math.min(step, n);
  const parcel = TOTAL / n;

  function cycle() {
    setN((current) => options[(options.indexOf(current) + 1) % options.length]);
    setStep(0);
  }

  return (
    <div ref={ref} className={s.root} onPointerLeave={() => setHover(null)}>
      <div className={s.head}>
        <span>
          {t.item} <b>{brl(TOTAL)}</b>
        </span>
        <button type="button" className={s.chip} onClick={cycle} tabIndex={-1}>
          {t.plan(n, brl(parcel))}
        </button>
      </div>
      <div className={s.chart}>
        {months.map((m, i) => (
          <div key={m} className={s.col} onPointerEnter={() => setHover(i)}>
            <span className={s.stack}>
              <span
                className={s.parcel}
                data-on={i < revealed || undefined}
                style={{ "--p": 0.9 / n + 0.12 } as React.CSSProperties}
              />
              <span className={s.base} style={{ "--b": base[i] } as React.CSSProperties} />
              {hover === i && (
                <span className={s.tip} data-edge={i < 2 ? "start" : i > 9 ? "end" : undefined}>
                  {i < revealed ? t.parcel(brl(parcel)) : t.none}
                </span>
              )}
            </span>
            <span className={s.month} data-hover={hover === i || undefined}>
              {m}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
