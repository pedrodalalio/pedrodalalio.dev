"use client";

import { useRef, useState } from "react";
import s from "./MyFinances.module.css";
import { useLoop } from "./useLoop";

// Uma compra parcelada vira parcelas mês a mês nas faturas futuras.
// Clique no "12x" para trocar o parcelamento; passe o mouse nos meses.
const months = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const base = [0.42, 0.55, 0.38, 0.5, 0.46, 0.6, 0.4, 0.52, 0.44, 0.58, 0.48, 0.62];
const options = [3, 6, 12];
const TOTAL = 3600;
const brl = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

export function MyFinancesVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useLoop(ref, months.length + 6, 240);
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
          Notebook <b>{brl(TOTAL)}</b>
        </span>
        <button type="button" className={s.chip} onClick={cycle} tabIndex={-1}>
          {n}x de {brl(parcel)}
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
                  {i < revealed ? `${brl(parcel)} de parcela` : "sem parcela"}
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
