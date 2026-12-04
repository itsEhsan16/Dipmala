"use client";

import { useEffect, useState } from "react";

type Parts = { days: number; hours: number; minutes: number };

function partsUntil(target: number): Parts {
  const diff = Math.max(0, target - Date.now());
  const totalMinutes = Math.floor(diff / 60000);
  return {
    days: Math.floor(totalMinutes / 1440),
    hours: Math.floor((totalMinutes % 1440) / 60),
    minutes: totalMinutes % 60,
  };
}

function Unit({ value, unit }: { value: string; unit: string }) {
  return (
    <span className="flex items-baseline gap-[7px] whitespace-nowrap">
      <span className="text-[30px] font-light tabular-nums text-ink">{value}</span>
      <span className="text-[13.5px] tracking-[1.6px] text-muted">{unit}</span>
    </span>
  );
}

/** Live DAYS / HRS / MIN countdown to the show. Renders dashes until mounted. */
export default function Countdown({ to }: { to: string }) {
  const [parts, setParts] = useState<Parts | null>(null);

  useEffect(() => {
    const target = new Date(to).getTime();
    const tick = () => setParts(partsUntil(target));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, [to]);

  const fmt = (n: number | undefined) => (n === undefined ? "--" : String(n).padStart(2, "0"));

  return (
    <div className="flex items-center gap-[22px]" role="timer" aria-label="Time until the show">
      <Unit value={parts ? String(parts.days) : "--"} unit="DAYS" />
      <Unit value={fmt(parts?.hours)} unit="HRS" />
      <Unit value={fmt(parts?.minutes)} unit="MIN" />
    </div>
  );
}
