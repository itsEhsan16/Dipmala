"use client";

import { useState } from "react";
import { faqs } from "@/data/event";

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section aria-labelledby="faq-title" className="w-full px-4 pb-[64px] pt-[24px] sm:px-8 lg:px-[51px]">
      <h2 id="faq-title" className="font-display text-[clamp(32px,2.9vw,42px)] leading-none font-normal text-ink lg:pl-px">
        QUESTIONS
      </h2>
      <ul className="mt-[38px] border-t border-line">
        {faqs.map((faq, i) => {
          const isOpen = open === i;
          return (
            <li key={faq.question} className="border-b border-line">
              <button
                type="button"
                id={`faq-q-${i}`}
                aria-expanded={isOpen}
                aria-controls={`faq-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-[24px] text-left font-light text-ink"
              >
                <span className="text-[clamp(18px,1.67vw,24px)]">{faq.question}</span>
                <span
                  aria-hidden
                  className={`text-[28px] leading-none transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                >
                  +
                </span>
              </button>
              <div
                id={`faq-a-${i}`}
                role="region"
                aria-labelledby={`faq-q-${i}`}
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden">
                  <p className="max-w-[760px] pb-[24px] text-[17px] font-light leading-[26px] text-muted">{faq.answer}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
