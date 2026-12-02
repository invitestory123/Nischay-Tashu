import { invitation } from "@/config/invitation";
import { Reveal } from "./Reveal";

export function Blessing() {
  const { blessing } = invitation;

  return (
    <section className="px-5 py-20">
      <Reveal className="mx-auto max-w-md text-center">
        <div className="mx-auto w-20 gold-rule" />
        <p className="mt-8 font-display text-2xl leading-relaxed text-pine">{blessing.line}</p>
        <p className="mt-5 font-display text-lg leading-relaxed italic text-ink/75">
          “{blessing.translation}”
        </p>
        <p className="mt-5 font-display text-lg italic text-gold">{blessing.sourceLead}</p>
        <p className="mt-1 text-[0.72rem] font-medium tracking-[0.24em] text-pine uppercase">
          {blessing.source}
        </p>
        <div className="mx-auto mt-8 w-20 gold-rule" />
      </Reveal>
    </section>
  );
}
