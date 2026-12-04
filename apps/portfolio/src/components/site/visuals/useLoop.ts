"use client";

import { useEffect, useState } from "react";

// Avança um passo a cada `interval` ms, em loop, enquanto o elemento está na tela.
// Com movimento reduzido fica parado no último passo (o estado "completo").
// Devolve também o setter, para a interação poder reiniciar ou pular passos.
export function useLoop(ref: React.RefObject<HTMLElement | null>, count: number, interval: number) {
  const [step, setStep] = useState(count - 1);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer = 0;
    const tick = () => {
      setStep((s) => (s + 1) % count);
      timer = window.setTimeout(tick, interval);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        if (entry.isIntersecting) {
          setStep(0);
          timer = window.setTimeout(tick, interval);
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);

    return () => {
      clearTimeout(timer);
      io.disconnect();
    };
  }, [ref, count, interval]);

  return [step, setStep] as const;
}
