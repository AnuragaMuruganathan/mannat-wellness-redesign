import Image from "next/image";
import { experiences, contact } from "@/lib/content";
import { cn } from "@/lib/cn";
import { Section } from "../Section";
import { Reveal } from "../Reveal";
import { Button } from "../ui/Button";

export function Experiences() {
  return (
    <Section id="experiences" label="Experiences">
      <div className="flex min-h-0 flex-1 flex-col gap-tight py-tight">
        <Reveal className="flex flex-col gap-tight md:flex-row md:items-end md:justify-between">
          <h2 className="text-[clamp(1.75rem,3.2vw,3rem)] leading-[1.08] text-leaf-800">Experiences</h2>
          <div className="flex flex-col gap-tight md:items-end">
            <p className="max-w-sm text-balance text-muted md:text-right">Healing, rituals and days out, every week at Mannat.</p>
            <Button href={contact.instagram} variant="outline">
              Follow on Instagram
            </Button>
          </div>
        </Reveal>

        <Reveal className="min-h-0 min-w-0 flex-1" delay={0.08}>
          {/* Phones swipe a row; larger screens get the mosaic. */}
          <ul
            aria-label="Experiences"
            className="scrollbar-none -mx-tight flex snap-x snap-mandatory gap-tight overflow-x-auto px-tight md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0 fit:h-full fit:grid-rows-2"
          >
            {experiences.map((e, i) => (
              <li
                key={e.title}
                className={cn(
                  "relative w-[72%] shrink-0 snap-start overflow-hidden rounded-[var(--radius-blob)] bg-ink/5 shadow-soft md:w-auto",
                  i === 0 ? "aspect-[4/5] md:col-span-2 md:row-span-2 md:aspect-square fit:aspect-auto" : "aspect-[4/5] md:aspect-square fit:aspect-auto",
                )}
              >
                <Image
                  src={e.image}
                  alt={e.alt}
                  fill
                  sizes={i === 0 ? "(min-width: 768px) 46vw, 72vw" : "(min-width: 768px) 23vw, 72vw"}
                  className="object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0b2a14]/75 to-transparent"
                />
                <span className={cn("absolute bottom-tight left-tight font-display text-white", i === 0 ? "text-xl" : "text-base")}>
                  {e.title}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
