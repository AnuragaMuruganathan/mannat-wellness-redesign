import Image from "next/image";
import { team } from "@/lib/content";
import { Section } from "../Section";
import { Reveal } from "../Reveal";

export function Team() {
  return (
    <Section id="team" size="half" label="Our instructors">
      <div className="grid min-h-0 flex-1 gap-tight pt-tight lg:grid-cols-[minmax(0,19rem)_1fr]">
        <Reveal className="flex flex-col justify-center gap-tight">
          <h2 className="text-[clamp(1.75rem,3.2vw,3rem)] leading-[1.08] text-leaf-800">Our instructors</h2>
          <p className="text-lg leading-relaxed text-muted">Certified teachers and healers from Bali, India and beyond.</p>
        </Reveal>
        <Reveal delay={0.08} className="min-h-0 min-w-0">
          <ul
            aria-label="Instructors"
            className="scrollbar-none -mx-tight flex h-full snap-x snap-mandatory gap-tight overflow-x-auto px-tight lg:mx-0 lg:grid lg:grid-cols-7 lg:overflow-visible lg:px-0"
          >
            {team.map((t) => (
              <li key={t.name} className="flex w-40 shrink-0 snap-start flex-col gap-tight lg:w-auto">
                <span className="arch relative block aspect-[3/4] w-full overflow-hidden bg-white shadow-soft fit:aspect-auto fit:min-h-0 fit:flex-1">
                  <Image
                    src={t.image}
                    alt={t.name}
                    fill
                    sizes="(min-width: 1024px) 12vw, 160px"
                    className="object-cover object-[50%_20%]"
                  />
                </span>
                {/* Fixed height: one name line + two role lines, so every photo ends on the same line. */}
                <span className="flex h-14 shrink-0 flex-col overflow-hidden px-1">
                  <span className="truncate font-display text-sm leading-5 text-leaf-800">{t.name}</span>
                  <span className="line-clamp-2 text-[0.8125rem] leading-snug text-muted">{t.role}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
