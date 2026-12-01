import { CalendarPlus, Clock, MapPin } from "lucide-react";
import jaali from "@/assets/jaali.jpg";
import { invitation } from "@/config/invitation";
import { directionsUrl, googleCalendarUrl } from "@/lib/wedding";
import { Reveal } from "./Reveal";

export function Details() {
  const { ceremonies } = invitation;

  return (
    <section className="relative overflow-hidden px-5 py-20">
      <div
        aria-hidden
        className="absolute inset-0 opacity-25"
        style={{ backgroundImage: `url(${jaali})`, backgroundSize: "260px" }}
      />
      <div aria-hidden className="absolute inset-0 bg-parchment/70" />

      <div className="relative mx-auto max-w-5xl">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl tracking-[0.14em] text-pine uppercase">
            Wedding Itinerary
          </h2>
          <div className="mx-auto mt-4 w-24 gold-rule" />
        </Reveal>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {ceremonies.map((ceremony, i) => (
            <Reveal key={ceremony.id} delay={i * 0.08}>
              <div className="relative flex h-full flex-col justify-between rounded-t-[9rem] border border-gold/50 bg-parchment px-7 pt-16 pb-10 text-center shadow-[0_30px_60px_-45px_var(--color-ink)] paper-grain">
                <div className="pointer-events-none absolute inset-x-3 top-3 bottom-3 rounded-t-[8.4rem] border border-gold/30" />

                <div>
                  <p className="text-[0.65rem] tracking-[0.36em] text-ink/65 uppercase">
                    {ceremony.title}
                  </p>
                  <p className="mt-4 font-display text-3xl tracking-[0.12em] text-gold">
                    {ceremony.dateLabel}
                  </p>
                  <p className="mt-1 font-display text-lg italic text-pine">
                    {ceremony.dayLabel}, {ceremony.fullDate}
                  </p>
                  <div className="mx-auto mt-5 w-24 gold-rule" />

                  <ul className="mt-6 space-y-3 text-sm text-ink/80">
                    <li className="flex flex-col items-center gap-1">
                      <Clock className="size-4 text-gold" aria-hidden />
                      {ceremony.timings.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </li>

                    {ceremony.note && (
                      <li className="pt-1 text-xs leading-relaxed italic text-ink/65">
                        {ceremony.note}
                      </li>
                    )}

                    <li className="flex flex-col items-center gap-1 pt-2">
                      <MapPin className="size-4 text-gold" aria-hidden />
                      <span className="font-medium text-pine">{ceremony.venueName}</span>
                      <span className="text-xs leading-relaxed text-ink/65">
                        {ceremony.venueAddress}
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="relative z-10 mt-8 flex flex-col gap-3">
                  <a
                    href={googleCalendarUrl(ceremony)}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-pine px-6 py-3.5 text-[0.68rem] tracking-[0.22em] text-parchment uppercase transition-transform duration-200 active:scale-95"
                  >
                    <CalendarPlus className="size-4 transition-transform group-hover:rotate-6" />
                    Add to calendar
                  </a>
                  <a
                    href={directionsUrl(ceremony.mapUrl)}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-gold/60 py-3 text-[0.65rem] tracking-[0.2em] text-ink/75 uppercase transition-colors hover:bg-gold/10"
                  >
                    Directions
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
