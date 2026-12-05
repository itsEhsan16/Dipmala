"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { navLeft } from "@/data/event";

// For now only SHOWS is live; flip to false to bring back the full menu.
const SHOWS_ONLY = true;

const navText =
  "font-display text-[clamp(17px,1.63vw,23.5px)] leading-none text-white whitespace-nowrap [text-shadow:0_1px_8px_rgba(0,0,0,0.3)]";

/** The DIPMALA wordmark (white, for use over the hero photo). */
function Logo({ className }: { className: string }) {
  return (
    <Link href="/" aria-label="DIPMALA home" className="block shrink-0">
      <Image
        src="/brand/dipmala-logo-white.svg"
        alt="DIPMALA"
        width={1725}
        height={184}
        priority
        className={`h-auto drop-shadow-[0_1px_8px_rgba(0,0,0,0.3)] ${className}`}
      />
    </Link>
  );
}

/** Overlay navigation that sits on top of the hero image. */
export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-20">
      {/* Desktop */}
      <nav
        aria-label="Main"
        className="hidden items-center justify-between px-[clamp(24px,3.33vw,48px)] pt-[24px] lg:flex"
      >
        {SHOWS_ONLY && <Logo className="w-[clamp(170px,14vw,230px)]" />}
        <ul className="flex items-center gap-[clamp(16px,2.9vw,42px)]">
          {!SHOWS_ONLY && (
            <li>
              <button
                type="button"
                className={`${navText} flex items-center gap-[7.6px]`}
              >
                COLLECTIONS
                <Image
                  src="/icons/chevron-down-white.svg"
                  alt=""
                  width={13}
                  height={13}
                />
              </button>
            </li>
          )}
          {navLeft
            .filter((item) => !SHOWS_ONLY || item === "SHOWS")
            .map((item) => (
              <li key={item}>
                <Link
                  href={item === "SHOWS" ? "/tickets" : "#"}
                  aria-current={item === "SHOWS" ? "page" : undefined}
                  className={`${navText} relative block pb-[8px] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-white after:transition-[width] after:duration-300 ${
                    item === "SHOWS"
                      ? "after:w-full"
                      : "after:w-0 hover:after:w-full"
                  }`}
                >
                  {item}
                </Link>
              </li>
            ))}
        </ul>
        {!SHOWS_ONLY && (
          <ul className="flex items-center gap-[clamp(16px,2.9vw,42px)] pb-[8px]">
            <li>
              <button type="button" className={navText}>
                SEARCH
              </button>
            </li>
            <li>
              <Link href="#" className={navText}>
                ACCOUNT
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className={`${navText} block rounded-full border border-white px-[17.8px] py-[5.1px] transition-colors hover:bg-white hover:text-ink`}
              >
                BAG (0)
              </Link>
            </li>
          </ul>
        )}
      </nav>

      {/* Mobile / tablet */}
      <div className="flex items-center justify-between px-4 pt-5 sm:px-8 lg:hidden">
        <Logo className="w-[150px] sm:w-[170px]" />
        {SHOWS_ONLY ? (
          <Link
            href="/tickets"
            aria-current="page"
            className="font-display text-[18px] text-white underline underline-offset-8"
          >
            SHOWS
          </Link>
        ) : (
          <div className="flex items-center gap-4">
            <Link href="#" className="font-display text-[18px] text-white">
              BAG (0)
            </Link>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="font-display text-[18px] text-white"
            >
              {open ? "CLOSE" : "MENU"}
            </button>
          </div>
        )}
      </div>
      <div
        id="mobile-menu"
        hidden={SHOWS_ONLY || !open}
        className="mx-4 mt-4 rounded-sm bg-[rgba(20,15,13,0.85)] p-6 backdrop-blur sm:mx-8 lg:hidden"
      >
        <ul className="flex flex-col gap-4">
          {["COLLECTIONS", ...navLeft, "SEARCH", "ACCOUNT"].map((item) => (
            <li key={item}>
              <Link
                href={item === "SHOWS" ? "/tickets" : "#"}
                onClick={() => setOpen(false)}
                className={`font-display text-[22px] text-white ${item === "SHOWS" ? "underline underline-offset-8" : ""}`}
              >
                {item}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
