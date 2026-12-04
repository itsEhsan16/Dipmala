import { feesNote, ticketsNote, tiers, type Tier } from "@/data/event";
import BookPill from "./BookPill";

function TicketTier({ tier }: { tier: Tier }) {
  return (
    <article className="flex min-h-[340px] flex-col md:min-h-[440px] justify-between bg-panel pb-[26px] pl-[25.5px] pr-[24px] pt-[30px] transition-transform duration-500 ease-out hover:-translate-y-1">
      <div className="flex flex-col gap-[12px]">
        <p className="flex items-center gap-[14px] whitespace-nowrap">
          <span className="text-[15.3px] tracking-[1.53px] text-ink">{tier.note ?? "VIP"}</span>
          {tier.limited && <span className="text-[14px] tracking-[1.2px] text-muted">*LIMITED</span>}
        </p>
        <h3 className="font-display text-[clamp(40px,3.3vw,48px)] leading-[1.05] font-normal text-ink">
          {tier.name.split(" ").map((word) => (
            <span key={word} className="block">
              {word.length <= 3 ? word : word.charAt(0) + word.slice(1).toLowerCase()}
            </span>
          ))}
        </h3>
        <p className="text-[17.2px] font-light leading-[24px] text-muted">{tier.description}</p>
      </div>
      <div className="mt-8 flex flex-col gap-3">
        <p className="text-[14px] tracking-[1.2px] text-muted">PRICES ON RUNWAY</p>
        <BookPill />
      </div>
    </article>
  );
}

export default function TicketsSection() {
  return (
    <section id="tickets" aria-labelledby="tickets-title" className="w-full px-4 pb-[88px] pt-[72px] sm:px-8 lg:px-[54px] lg:pr-[47px]">
      <div className="grid gap-[17px] md:grid-cols-3 lg:grid-cols-[270px_repeat(3,minmax(0,1fr))]">
        <div className="mb-6 md:col-span-3 lg:col-span-1 lg:mb-0 lg:mr-[37px]">
          <h2 id="tickets-title" className="font-display text-[clamp(40px,3.83vw,55.2px)] leading-none font-normal text-ink">
            TICKETS
          </h2>
          <p className="mt-[34px] max-w-[270px] text-[17.2px] font-light leading-[25px] text-muted">{ticketsNote}</p>
          <p className="mt-[24px] text-[14px] tracking-[0.56px] text-ink">*VIP TABLE — LIMITED</p>
        </div>
        {tiers.map((tier) => (
          <TicketTier key={tier.name} tier={tier} />
        ))}
      </div>
      <p className="mt-6 text-[14px] leading-[22px] text-muted lg:ml-[324px]">{feesNote}</p>
    </section>
  );
}
