import { Fragment } from "react";
import { event } from "@/data/event";
import Countdown from "./Countdown";
import { withNums } from "./Num";

export default function FactsBand() {
  const facts = [event.dateLong, `${event.venue.name}, ${event.venue.city}`, `Show ${event.showTime}`];

  return (
    <section
      aria-label="Show details"
      className="flex min-h-[96px] w-full flex-wrap items-center justify-center gap-x-[44px] gap-y-3 bg-panel px-4 py-5 lg:py-0"
    >
      {facts.map((fact) => (
        <Fragment key={fact}>
          <p className="font-display text-[clamp(20px,1.74vw,25px)] text-ink">{withNums(fact)}</p>
          <span aria-hidden className="hidden text-[13.4px] text-[#a19c95] md:inline">
            |
          </span>
        </Fragment>
      ))}
      <Countdown to={event.startsAt} />
    </section>
  );
}
