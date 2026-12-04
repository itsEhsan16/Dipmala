"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { RUNWAY_URL } from "@/data/event";

type Props = {
  /** Element id; the button appears once this element has scrolled above the viewport. */
  afterId: string;
  /** Element id; the button hides while this element is on screen. */
  hideOnId: string;
};

/** Floating "BUY TICKETS" pill that fades and slides in after the teaser video. */
export default function StickyBuyButton({ afterId, hideOnId }: Props) {
  const [pastTrigger, setPastTrigger] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const trigger = document.getElementById(afterId);
    const footer = document.getElementById(hideOnId);
    const observers: IntersectionObserver[] = [];

    if (trigger) {
      const io = new IntersectionObserver(([entry]) => {
        // Visible once the trigger has fully left through the top of the viewport.
        setPastTrigger(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      });
      io.observe(trigger);
      observers.push(io);
    }
    if (footer) {
      const io = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting));
      io.observe(footer);
      observers.push(io);
    }
    return () => observers.forEach((io) => io.disconnect());
  }, [afterId, hideOnId]);

  const visible = pastTrigger && !footerVisible;

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 bottom-[max(24px,env(safe-area-inset-bottom))] z-50 flex justify-center px-4 transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
      aria-hidden={!visible}
    >
      <a
        href={RUNWAY_URL}
        target="_blank"
        rel="noopener"
        tabIndex={visible ? 0 : -1}
        className={`group flex h-[52px] items-center gap-[14px] rounded-full bg-ink px-[34px] text-[14px] tracking-[1.68px] text-white shadow-[0_10px_30px_rgba(20,15,13,0.25)] transition-colors duration-300 hover:bg-[#333] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
          visible ? "pointer-events-auto" : ""
        }`}
      >
        BUY TICKETS
        <Image
          src="/icons/arrow-up-right.svg"
          alt=""
          width={9}
          height={9}
          className="invert transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </a>
    </div>
  );
}
