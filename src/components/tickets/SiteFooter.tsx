"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { footerColumns, navLeft, SHOWS_ONLY } from "@/data/event";

export default function SiteFooter() {
  const [joined, setJoined] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: connect to the newsletter provider (Resend) in Phase 1 backend work.
    setJoined(true);
  }

  return (
    <footer id="site-footer" className="w-full">
      <div className="flex flex-col gap-10 px-4 pb-8 pt-[10px] sm:px-8 lg:flex-row lg:justify-between lg:pl-[58.6px] lg:pr-[90px]">
        <div className="lg:w-[545px] lg:shrink-0">
          <h2 className="font-display text-[35px] leading-none font-normal text-ink">JOIN THE LIST</h2>
          <p className="mt-[14px] text-[16px] text-muted">New drops, private previews and show invitations.</p>
          {joined ? (
            <p className="mt-[18px] text-[17.2px] font-light text-ink">Thank you — you&rsquo;re on the list.</p>
          ) : (
            <form onSubmit={onSubmit} className="mt-[14px] flex flex-wrap items-end gap-[21px] lg:flex-nowrap">
              <label className="sr-only" htmlFor="footer-email">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                placeholder="Email address"
                className="h-[32px] w-[min(351.4px,100%)] border-b border-ink bg-transparent px-[6.4px] text-[17px] text-ink placeholder:text-muted focus:outline-none"
              />
              <button type="submit" className="group flex h-[30.6px] items-center gap-[10.2px] border-b border-ink text-ink">
                <span className="font-display text-[19px]">SUBSCRIBE</span>
                <span className="text-[16.6px] transition-transform duration-300 group-hover:translate-x-1">→</span>
              </button>
            </form>
          )}
        </div>

        {!SHOWS_ONLY && (
        <div className="grid grid-cols-2 gap-8 pt-[9px] sm:grid-cols-4 sm:gap-0">
          {footerColumns.map((col, i) => (
            <div
              key={col.title}
              className={`flex flex-col gap-[6.4px] sm:px-[clamp(16px,2.3vw,34px)] ${
                i > 0 ? "sm:border-l sm:border-divider" : "sm:pl-0"
              }`}
            >
              <p className="text-[14.5px] font-medium tracking-[0.8px] text-ink">{col.title}</p>
              <ul className="flex flex-col gap-[4px] text-[15.5px] leading-[20px] text-muted">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="whitespace-nowrap hover:text-ink">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        )}
      </div>

      <div className="flex min-h-[76.4px] flex-col justify-between gap-4 bg-panel px-4 py-[10px] sm:px-8 lg:flex-row lg:items-start lg:pl-[56px] lg:pr-[48px]">
        <div>
          <Link href="/" aria-label="DIPMALA home" className="inline-block pt-[6px]">
            <Image src="/brand/dipmala-logo.svg" alt="DIPMALA" width={1725} height={184} className="h-auto w-[190px]" />
          </Link>
          <p className="mt-[12px] text-[14px] text-muted">© 2026 Dipmala. All rights reserved.</p>
        </div>
        <nav aria-label="Footer" className="lg:pt-[6px]">
          <ul className="flex flex-wrap items-center gap-x-[38.2px] gap-y-2">
            {!SHOWS_ONLY && (<li>
              <a href="#" className="flex items-center gap-[7.6px] font-display text-[19.5px] text-ink">
                COLLECTIONS
                <Image src="/icons/chevron-down.svg" alt="" width={11} height={11} />
              </a>
            </li>)}
            {navLeft.filter((item) => !SHOWS_ONLY || item === "SHOWS").map((item) => (
              <li key={item}>
                <Link href={item === "SHOWS" ? "/tickets" : "#"} className="font-display text-[19.5px] text-ink">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
