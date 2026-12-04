import Image from "next/image";
import { moreShows } from "@/data/event";
import BookPill from "./BookPill";

export default function MoreShows() {
  return (
    <section aria-labelledby="more-title" className="w-full px-4 pt-2 sm:px-8 lg:px-[51px]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="more-title" className="font-display text-[clamp(32px,2.9vw,42px)] leading-none font-normal text-ink">
            MORE SHOWS
          </h2>
          <p className="mt-[12px] text-[15.9px] font-light text-muted">
            Runway presentations, trunk shows and exhibitions. Tickets are booked securely through Runway.
          </p>
        </div>
        <a href="#" className="group flex items-center gap-[10.2px] text-ink">
          <span className="text-[14px] font-medium tracking-[1.68px] underline">VIEW ALL SHOWS</span>
          <span className="text-[15.3px] transition-transform duration-300 group-hover:translate-x-1">→</span>
        </a>
      </div>

      <ul className="mt-[24px] border-b border-line">
        {moreShows.map((show, i) => (
          <li
            key={show.title}
            className="grid grid-cols-[96px_1fr] items-center gap-x-4 gap-y-3 py-[3px] lg:grid-cols-[158px_163px_1px_380px_1px_214px_1fr] lg:gap-x-0"
          >
            <div className="relative row-span-3 aspect-[157.9/78.9] w-full lg:row-span-1 lg:w-[158px]">
              <Image src={show.image} alt="" fill sizes="158px" className="object-cover" />
            </div>
            <p className="font-display text-[clamp(28px,2.6vw,37.5px)] text-ink lg:pl-[56px] lg:whitespace-nowrap">{show.date}</p>
            <span aria-hidden className="hidden h-[30.6px] bg-divider lg:block" />
            <div className="lg:pl-[66px]">
              <p className="text-[17.8px] text-ink lg:whitespace-nowrap">{show.title}</p>
              <p className="mt-[3.8px] text-[15.3px] font-light text-soft">{show.detail}</p>
            </div>
            <span aria-hidden className="hidden h-[30.6px] bg-divider lg:block" />
            <p className="col-start-2 font-display text-[23px] text-ink lg:col-start-auto lg:pl-[66px] lg:whitespace-nowrap">{show.price}</p>
            <div className="col-start-2 lg:col-start-auto lg:flex lg:justify-end lg:pr-[24px]">
              <BookPill />
            </div>
            {i < moreShows.length - 1 && (
              <span aria-hidden className="col-span-2 mt-[2px] h-px bg-line lg:col-span-6 lg:col-start-2 lg:ml-[15px]" />
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
