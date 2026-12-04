import Image from "next/image";
import { event } from "@/data/event";
import SiteHeader from "./SiteHeader";
import { withNums } from "./Num";

export default function Hero() {
  return (
    <section className="relative h-[clamp(600px,50vw,960px)] w-full overflow-hidden">
      <Image
        src="/images/tickets/hero.png"
        alt="A model in a gold-embroidered ivory jacket on the runway"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[70%_center] lg:object-center"
      />
      {/* Scrims */}
      <div className="absolute inset-0 bg-gradient-to-r from-[rgba(20,15,13,0.62)] via-[rgba(20,15,13,0.28)] via-45% to-[rgba(20,15,13,0)] to-70% max-lg:from-[rgba(20,15,13,0.7)] max-lg:via-[rgba(20,15,13,0.45)] max-lg:to-[rgba(20,15,13,0.15)] max-lg:to-100%" />
      <div className="absolute inset-x-0 top-0 h-[150px] bg-gradient-to-b from-[rgba(20,15,13,0.4)] to-[rgba(20,15,13,0)]" />

      <SiteHeader />

      <div className="absolute left-4 right-4 top-[27%] flex flex-col gap-[18px] font-display text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.3)] sm:left-8 lg:left-[6.67vw]">
        <p className="text-[clamp(18px,1.875vw,27px)] tracking-[0.14em]">{withNums(event.eyebrow)}</p>
        <h1 className="text-[clamp(54px,8.9vw,128px)] leading-[0.92] font-normal">
          {event.titleLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
        <p className="text-[clamp(22px,2.5vw,36px)]">{event.subtitle}</p>
      </div>

      <div className="absolute bottom-[40px] left-4 flex items-center gap-[19px] sm:left-8 lg:left-[6.67vw]">
        <div className="relative h-[15.3px] w-[clamp(120px,15.2vw,219px)]">
          <div className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-white opacity-90" />
          <Image src="/icons/dot.svg" alt="" width={15.3} height={15.3} className="absolute left-0 top-0" />
        </div>
        <p className="text-[clamp(16px,1.42vw,20.4px)] text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.4)]">{event.dateShort}</p>
      </div>
    </section>
  );
}
