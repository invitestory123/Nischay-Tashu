import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
const heroArch = "https://media.invitestory.in/sage-parchment/src/assets/hero-arch.jpg";
import { invitation } from "@/config/invitation";
import { AuroraBackdrop } from "./AuroraBackdrop";
import { useOpened } from "./OpenGate";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const { couple, invite, event, venue } = invitation;
  const opened = useOpened();

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] flex-col items-center justify-end overflow-hidden bg-parchment"
    >
      <AuroraBackdrop />

      <motion.div
        style={{ y: imgY }}
        className="absolute inset-x-0 top-0 h-[62svh] sm:h-[65svh]"
      >
        <img
          src={heroArch}
          alt="Illustrated Mughal arch with an Indian bride and groom surrounded by lotus flowers"
          width={1024}
          height={1536}
          className="h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-pine/20 via-transparent via-45% to-parchment" />
      </motion.div>

      <motion.div
        style={{ y: textY }}
        className="relative z-20 mt-[44svh] w-full bg-gradient-to-t from-parchment via-parchment via-80% to-transparent px-6 pt-20 pb-4 text-center sm:mt-[46svh]"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={opened ? { opacity: 1, y: 0 } : false}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-[0.72rem] font-medium tracking-[0.28em] text-pine uppercase"
        >
          {invite.kicker}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={opened ? { opacity: 1 } : false}
          transition={{ duration: 1, delay: 0.3 }}
          className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-ink/85"
        >
          {invite.line}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24, letterSpacing: "0.32em" }}
          animate={opened ? { opacity: 1, y: 0, letterSpacing: "0.14em" } : false}
          transition={{ duration: 1.4, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-4 max-w-lg text-4xl leading-tight font-light text-pine uppercase sm:text-5xl"
        >
          {couple.groomShort}
          <span className="mx-3 inline-block font-display text-2xl lowercase italic text-gold">
            weds
          </span>
          {couple.brideShort}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={opened ? { opacity: 1 } : false}
          transition={{ duration: 1, delay: 0.6 }}
          className="mx-auto mt-3 max-w-md space-y-0.5 text-xs text-ink/80"
        >
          <p>{couple.groomGrandparents}</p>
          <p>{couple.brideParents}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.4 }}
          animate={opened ? { opacity: 1, scaleX: 1 } : false}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="mx-auto mt-5 w-52 gold-rule"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={opened ? { opacity: 1 } : false}
          transition={{ duration: 1, delay: 1.05 }}
          className="mt-4 font-display text-3xl tracking-[0.18em] text-pine"
        >
          {event.dateLabel}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={opened ? { opacity: 1 } : false}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-1.5 text-[0.72rem] tracking-[0.26em] text-ink/80 uppercase"
        >
          {venue.name}, Greater Noida
        </motion.p>
      </motion.div>

      <motion.div style={{ opacity: fade }} className="relative z-20 pb-6 text-center">
        <span className="text-[0.6rem] tracking-[0.3em] text-ink/60 uppercase">scroll</span>
        <motion.div
          animate={{ scaleY: [0.2, 1, 0.2], originY: 0 }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="mx-auto mt-2 h-8 w-px bg-gold"
        />
      </motion.div>
    </section>
  );
}
