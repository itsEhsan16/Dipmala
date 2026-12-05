import { feesNote, hotel, HOTEL_URL, ticket, ticketsNote } from "@/data/event";
import BookPill from "./BookPill";

type CardProps = {
  eyebrow: string;
  name: string;
  description: string;
  priceNote: string;
  cta: string;
  href?: string;
};

function BookingCard({ eyebrow, name, description, priceNote, cta, href }: CardProps) {
  return (
    <article className="flex min-h-[300px] flex-col justify-between bg-panel pb-[26px] pl-[25.5px] pr-[24px] pt-[30px] md:min-h-[380px] lg:px-[36px] lg:pt-[34px]">
      <div className="flex flex-col gap-[12px]">
        <p className="text-[15.3px] tracking-[1.53px] text-ink">{eyebrow}</p>
        <h3 className="font-display text-[clamp(40px,3.3vw,48px)] leading-[1.05] font-normal text-ink">{name}</h3>
        <p className="max-w-[480px] text-[17.2px] font-light leading-[24px] text-muted">{description}</p>
      </div>
      <div className="mt-8 flex flex-col gap-3">
        <p className="text-[14px] tracking-[1.2px] text-muted">{priceNote}</p>
        <BookPill label={cta} href={href} />
      </div>
    </article>
  );
}

export default function TicketsSection() {
  return (
    <section id="tickets" aria-labelledby="tickets-title" className="w-full px-4 pb-[88px] pt-[72px] sm:px-8 lg:px-[54px] lg:pr-[47px]">
      <div className="grid gap-[17px] md:grid-cols-2 lg:grid-cols-[270px_repeat(2,minmax(0,1fr))]">
        <div className="mb-6 md:col-span-2 lg:col-span-1 lg:mb-0 lg:mr-[37px]">
          <h2 id="tickets-title" className="font-display text-[clamp(40px,3.83vw,55.2px)] leading-none font-normal text-ink">
            TICKETS
          </h2>
          <p className="mt-[34px] max-w-[270px] text-[17.2px] font-light leading-[25px] text-muted">{ticketsNote}</p>
        </div>
        <BookingCard {...ticket} priceNote="PRICES ON RUNWAY" cta="BOOK ON RUNWAY" />
        <BookingCard {...hotel} cta="BOOK A ROOM" href={HOTEL_URL} />
      </div>
      <p className="mt-6 text-[14px] leading-[22px] text-muted lg:ml-[324px]">{feesNote}</p>
    </section>
  );
}
