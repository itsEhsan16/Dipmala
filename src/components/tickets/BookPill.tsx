import Image from "next/image";
import { RUNWAY_URL } from "@/data/event";

type BookPillProps = {
  label?: string;
  href?: string;
  className?: string;
};

/** Outline "BOOK ON RUNWAY ↗" pill from the design; fills dark on hover. */
export default function BookPill({ label = "BOOK ON RUNWAY", href = RUNWAY_URL, className = "" }: BookPillProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className={`group inline-flex h-[35.6px] w-[211.4px] shrink-0 items-center justify-center gap-[12.7px] rounded-full border border-ink px-[25.5px] text-[14px] tracking-[0.84px] text-ink transition-colors duration-300 hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${className}`}
    >
      <span className="whitespace-nowrap">{label}</span>
      <Image
        src="/icons/arrow-up-right.svg"
        alt=""
        width={9}
        height={9}
        className="transition-[filter] duration-300 group-hover:invert"
      />
    </a>
  );
}
