import Image from "next/image";
import { event } from "@/data/event";

const embedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  `${event.venue.name}, ${event.venue.address}`,
)}&z=16&output=embed`;

export default function VenueSection() {
  return (
    <section aria-labelledby="venue-title" className="w-full px-4 pb-[64px] pt-[40px] sm:px-8">
      <div className="flex items-center justify-center gap-[clamp(16px,3.9vw,56px)] font-display text-ink">
        <span aria-hidden className="text-[clamp(80px,11.5vw,165.5px)] leading-none">
          (
        </span>
        <h2 id="venue-title" className="text-center text-[clamp(28px,3.82vw,55px)] leading-[1.09] font-normal">
          <span className="block">VENUE</span>
          <span className="block">
            <span className="whitespace-nowrap">{event.venue.name.toUpperCase()},</span>{" "}
            <span className="whitespace-nowrap">{event.venue.city.toUpperCase()}</span>
          </span>
        </h2>
        <span aria-hidden className="text-[clamp(80px,11.5vw,165.5px)] leading-none">
          )
        </span>
      </div>

      {/* Real Google map, toned down to the page's warm greys. */}
      <div className="relative mx-auto mt-[clamp(24px,2.8vw,40px)] h-[360px] w-full overflow-hidden bg-map md:h-auto md:aspect-[1100/380] lg:w-[76.4%]">
        <iframe
          title={`Map showing ${event.venue.name}, ${event.venue.address}`}
          src={embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0 [filter:grayscale(1)_sepia(0.18)_contrast(0.92)_brightness(1.04)]"
        />
      </div>

      <p className="mt-[20px] flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center text-[14px] tracking-[1.12px] text-ink">
        <span>
          {event.venue.address.toUpperCase()} · SHOW {event.showTime}
        </span>
        <a
          href={event.venue.mapUrl}
          target="_blank"
          rel="noopener"
          className="group inline-flex items-center gap-[8px] underline underline-offset-4"
        >
          OPEN IN MAPS
          <Image
            src="/icons/arrow-up-right.svg"
            alt=""
            width={9}
            height={9}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      </p>
    </section>
  );
}
