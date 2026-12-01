import { MapPin, Navigation } from "lucide-react";
const mapPreview = "https://media.invitestory.in/sage-parchment/src/assets/map-preview.jpg";
import { invitation } from "@/config/invitation";
import { directionsUrl, mapsUrl } from "@/lib/wedding";
import { Reveal } from "./Reveal";

export function Venue() {
  const { ceremonies, venue } = invitation;

  return (
    <section className="px-5 py-16">
      <Reveal className="mx-auto max-w-3xl text-center">
        <h2 className="font-display text-3xl tracking-[0.14em] text-pine uppercase">The Venues</h2>
        <div className="mx-auto mt-4 w-24 gold-rule" />

        <a
          href={mapsUrl(venue.url)}
          target="_blank"
          rel="noreferrer"
          className="group mx-auto mt-8 block max-w-lg overflow-hidden rounded-t-[3rem] border border-gold/50 shadow-[0_24px_50px_-40px_var(--color-ink)]"
        >
          <div className="relative">
            <img
              src={mapPreview}
              alt={`Illustrated map showing the location of ${venue.name}`}
              loading="lazy"
              width={1200}
              height={800}
              className="h-52 w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-105 sm:h-60"
            />
            <span className="absolute inset-0 bg-pine/0 transition-colors group-hover:bg-pine/10" />
            <span className="absolute bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-parchment/90 px-4 py-2 text-[0.6rem] tracking-[0.24em] text-ink/80 uppercase">
              <Navigation className="size-3.5 text-gold" aria-hidden />
              Wedding venue in maps
            </span>
          </div>
        </a>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {ceremonies.map((ceremony) => (
            <div
              key={ceremony.id}
              className="flex flex-col justify-between rounded-2xl border border-gold/40 bg-parchment-deep/55 p-6 text-center"
            >
              <div>
                <p className="text-[0.6rem] tracking-[0.3em] text-gold uppercase">
                  {ceremony.title}
                </p>
                <p className="mt-1 text-xs text-ink/60">{ceremony.fullDate}</p>
                <h3 className="mt-3 font-display text-xl text-pine">{ceremony.venueName}</h3>
                <p className="mt-2 flex items-start justify-center gap-1.5 text-xs leading-relaxed text-ink/70">
                  <MapPin className="mt-0.5 size-3.5 shrink-0 text-gold" aria-hidden />
                  <span>{ceremony.venueAddress}</span>
                </p>
              </div>

              <a
                href={directionsUrl(ceremony.mapUrl)}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-gold/60 px-5 py-2.5 text-[0.62rem] tracking-[0.22em] text-ink/80 uppercase transition-colors hover:bg-gold/10 active:scale-95"
              >
                <Navigation className="size-3 text-gold" aria-hidden />
                Get directions
              </a>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
