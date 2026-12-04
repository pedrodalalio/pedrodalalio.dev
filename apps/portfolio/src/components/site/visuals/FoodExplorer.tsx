"use client";

import { useRef, useState } from "react";
import s from "./FoodExplorer.module.css";
import { numberLocale } from "@/content/i18n";
import { useLocale } from "../locale";
import { useLoop } from "./useLoop";

// O pedido sai do carrinho e anda pelos status até ser entregue.
// Use o + e o − para mudar a quantidade.
const PRICE = 49.9;
const text = {
  pt: { dish: "Risoto de cogumelos", statuses: ["Pendente", "Preparando", "Entregue"] },
  en: { dish: "Mushroom risotto", statuses: ["Pending", "Preparing", "Delivered"] },
};

export function FoodExplorerVisual() {
  const locale = useLocale();
  const { dish, statuses } = text[locale];
  const brl = (n: number) =>
    n.toLocaleString(numberLocale[locale], { style: "currency", currency: "BRL" });
  const ref = useRef<HTMLDivElement>(null);
  // 0 = no carrinho; 1 pendente; 2-3 preparando; 4-5 entregue
  const [step] = useLoop(ref, 6, 1000);
  const [qty, setQty] = useState(2);
  const status = step === 0 ? -1 : step === 1 ? 0 : step <= 3 ? 1 : 2;

  return (
    <div ref={ref} className={s.root}>
      <div className={s.item}>
        <span className={s.plate} aria-hidden />
        <span className={s.name}>
          {dish}
          <small>{brl(PRICE * qty)}</small>
        </span>
        <span className={s.qty}>
          <button type="button" tabIndex={-1} onClick={() => setQty((q) => Math.max(1, q - 1))}>
            −
          </button>
          <b key={qty}>{qty}</b>
          <button type="button" tabIndex={-1} onClick={() => setQty((q) => Math.min(9, q + 1))}>
            +
          </button>
        </span>
      </div>
      <div className={s.steps} style={{ "--s": Math.max(0, status) / 2 } as React.CSSProperties}>
        <span className={s.track} data-on={status >= 0 || undefined} />
        {statuses.map((label, i) => (
          <div
            key={label}
            data-done={i <= status || undefined}
            data-now={i === status || undefined}
          >
            <i />
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
