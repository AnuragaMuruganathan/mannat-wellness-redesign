import Image from "next/image";
import { logoStory, contact } from "@/lib/content";
import { Section } from "../Section";
import { Reveal } from "../Reveal";
import { Button } from "../ui/Button";

export function Story() {
  return (
    <Section id="story" size="half" label="Our logo and restaurant">
      <div className="grid min-h-0 flex-1 gap-tight py-tight lg:grid-cols-[1.25fr_1fr]">
        <Reveal className="h-full">
          <div className="flex h-full flex-col justify-center gap-tight rounded-[var(--radius-blob)] bg-white p-tight shadow-soft sm:flex-row sm:items-center">
            <span className="relative block aspect-[294/267] w-36 shrink-0 sm:w-[min(15rem,30svh)]">
              <Image src="/images/brand/logo-mark.webp" alt="Mannat Wellness emblem" fill sizes="240px" className="object-contain" />
            </span>
            <div className="flex flex-col gap-tight">
              <h2 className="text-[clamp(1.4rem,2vw,2rem)] leading-tight text-leaf-800">The meaning of our logo</h2>
              <ul className="grid gap-tight sm:grid-cols-3">
                {logoStory.map((s, i) => (
                  <li key={s.title} className="flex flex-col gap-1">
                    <span aria-hidden="true" className="h-1 w-10 rounded-full bg-chakra" style={{ opacity: 1 - i * 0.2 }} />
                    <span className="font-display text-sm text-ink">{s.title}</span>
                    <span className="text-[0.95rem] leading-snug text-muted">{s.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="h-full">
          <div className="relative grid h-full overflow-hidden rounded-[var(--radius-blob)] bg-peach-50 shadow-soft sm:grid-cols-[1fr_1fr]">
            <div className="flex flex-col items-start justify-center gap-tight p-tight">
              <span className="relative block aspect-square w-20 overflow-hidden rounded-full bg-white shadow-soft lg:w-[min(6.5rem,12svh)]">
                <Image src="/images/brand/nattis-logo.webp" alt="Natti's Indian restaurant" fill sizes="104px" className="object-contain p-1" />
              </span>
              <h2 className="text-[clamp(1.3rem,1.8vw,1.85rem)] leading-tight text-leaf-800">Natti&rsquo;s, on site</h2>
              <p className="leading-relaxed text-ink/75">The best Indian food in Bali, top-rated in Ubud.</p>
              <Button href={contact.nattis} variant="outline">
                Visit Natti&rsquo;s
              </Button>
            </div>
            <div className="relative hidden min-h-0 sm:block">
              <Image
                src="/images/retreat/nattis-restaurant.webp"
                alt="Natti's open bamboo dining hall"
                fill
                sizes="(min-width: 1024px) 22vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
