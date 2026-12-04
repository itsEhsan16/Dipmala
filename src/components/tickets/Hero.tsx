import Image, { getImageProps } from "next/image";
import { event } from "@/data/event";
import SiteHeader from "./SiteHeader";
import { withNums } from "./Num";

const heroAlt = "A model wrapped in flowing ivory fabric, looking into the camera";

/** Art-directed hero photo: 2:1 crop on laptop/desktop, 2:3 crop on phones and tablets. */
function HeroPicture() {
  const common = { alt: heroAlt, fill: true, priority: true, sizes: "100vw" } as const;
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ ...common, src: "/images/tickets/hero-web.jpg" });
  const {
    props: { srcSet: mobileSrcSet, ...rest },
  } = getImageProps({ ...common, src: "/images/tickets/hero-mobile.jpg" });

  return (
    <picture>
      <source media="(min-width: 1024px)" srcSet={desktopSrcSet} />
      <source media="(max-width: 1023px)" srcSet={mobileSrcSet} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
      <img {...rest} className="object-cover object-[75%_center] lg:object-right" />
    </picture>
  );
}

export default function Hero() {
  return (
    <section className="relative h-[100svh] max-h-[860px] min-h-[600px] w-full overflow-hidden lg:h-[clamp(600px,50vw,960px)] lg:max-h-none">
      <HeroPicture />

      {/* Scrims: from the left on laptop/desktop, from the bottom on phones and tablets. */}
      <div className="absolute inset-0 hidden bg-gradient-to-r from-[rgba(20,15,13,0.55)] via-[rgba(20,15,13,0.2)] via-40% to-[rgba(20,15,13,0)] to-65% lg:block" />
      <div className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[rgba(20,15,13,0.82)] via-[rgba(20,15,13,0.5)] via-55% to-[rgba(20,15,13,0)] lg:hidden" />
      <div className="absolute inset-x-0 top-0 h-[150px] bg-gradient-to-b from-[rgba(20,15,13,0.4)] to-[rgba(20,15,13,0)]" />

      <SiteHeader />

      <div className="absolute bottom-[96px] left-4 right-4 flex flex-col gap-[14px] font-display text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.3)] sm:left-8 lg:bottom-auto lg:left-[6.67vw] lg:top-[27%] lg:gap-[18px]">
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
