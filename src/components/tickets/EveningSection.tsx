import Image from "next/image";
import { event, schedule } from "@/data/event";
import { withNums } from "./Num";

// Times are not confirmed yet; set to true to show them again.
const SHOW_TIMES = false;

export default function EveningSection() {
  return (
    <section aria-labelledby="evening-title" className="grid w-full lg:min-h-[624px] lg:grid-cols-[686fr_754fr]">
      <div className="bg-panel px-4 pb-14 pt-[56px] sm:px-8 lg:pl-[53.5px] lg:pr-8">
        <h2 id="evening-title" className="font-display text-[clamp(40px,3.83vw,55.2px)] leading-none font-normal text-ink">
          THE EVENING
        </h2>
        <ol className="mt-[60px] w-full max-w-[560px] lg:ml-[2.5px]">
          {schedule.map((row) => (
            <li
              key={row.event}
              className="flex items-center gap-[clamp(14px,1.95vw,28px)] border-b border-line py-[20px] text-ink"
            >
              <span aria-hidden className="w-[23px] text-[clamp(22px,1.95vw,28px)] font-light">
                +
              </span>
              {SHOW_TIMES && (
                <span className="w-[clamp(110px,9.7vw,140px)] font-display text-[clamp(26px,2.3vw,33px)]">{withNums(row.time)}</span>
              )}
              <span className="text-[clamp(20px,1.95vw,28px)] font-light">{row.event}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="relative min-h-[520px] overflow-hidden">
        <Image
          src="/images/tickets/runway7-stage-2k.png"
          alt="Models on the Runway 7 stage at Sony Hall, New York, with the audience in front"
          fill
          sizes="(min-width: 1024px) 53vw, 100vw"
          className="object-cover object-[50%_55%] grayscale brightness-[0.8] contrast-[1.1]"
        />
        <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-b from-[rgba(20,22,26,0)] to-[rgba(20,22,26,0.75)]" />
        <div className="absolute left-1/2 top-[17%] w-[min(357.8px,70%)] -translate-x-1/2">
          <div className="relative aspect-[357.8/350.1] w-full overflow-hidden border-[1.5px] border-white">
            {/* Same photo in colour, zoomed in on the lit catwalk. */}
            <Image
              src="/images/tickets/runway7-stage-2k.png"
              alt=""
              fill
              sizes="(min-width: 1024px) 1280px, 120vw"
              className="origin-[50%_62%] scale-[1.7] object-cover object-[50%_60%]"
            />
          </div>
          <div className="mt-[16px] flex flex-col gap-[2.5px] text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.55)]">
            <p className="text-[17.8px]">{event.showTime} — RUNWAY SHOW</p>
            <p className="whitespace-nowrap text-[clamp(17px,4.6vw,21.6px)]">{event.collectionLine}</p>
            <p className="font-display text-[34.4px]">{withNums(event.dateShort)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
