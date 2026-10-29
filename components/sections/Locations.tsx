import Image from "next/image";
import { MapPin, Check } from "lucide-react";
import { locations } from "@/lib/content";
import { Section } from "../Section";
import { Reveal } from "../Reveal";
import { Button } from "../ui/Button";

export function Locations() {
  return (
    <Section id="locations" label="Our locations">
      <div className="flex min-h-0 flex-1 flex-col gap-tight py-tight">
        <Reveal className="flex flex-col gap-tight md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-3xl text-[clamp(1.75rem,3.2vw,3rem)] leading-[1.08] text-leaf-800">
            Located on the magical Kenran Resort
          </h2>
          <p className="max-w-sm text-balance text-muted md:text-right">
            Rice paddies, jungle and the Petanu River, minutes from Ubud.
          </p>
        </Reveal>

        <div className="grid min-h-0 flex-1 gap-tight lg:grid-cols-[1.35fr_1fr]">
          {locations.map((loc, i) => (
            <Reveal key={loc.name} delay={i * 0.1} className="h-full min-h-0">
              <article className="flex h-full flex-col gap-tight rounded-[var(--radius-blob)] bg-white p-tight shadow-soft">
                <div className="grid h-[340px] min-h-0 grid-cols-[1.5fr_1fr] grid-rows-2 gap-tight sm:h-[420px] fit:h-auto fit:flex-1">
                  {loc.images.map((img, j) => (
                    <div
                      key={img.src}
                      className={
                        "relative overflow-hidden " +
                        (j === 0 ? "row-span-2 rounded-[var(--radius-blob)] rounded-tl-[6rem]" : "rounded-[var(--radius-blob)]")
                      }
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes={j === 0 ? "(min-width: 1024px) 30vw, 60vw" : "(min-width: 1024px) 18vw, 40vw"}
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
                <div className="flex flex-col gap-tight sm:flex-row sm:items-end sm:justify-between">
                  <div className="flex flex-col gap-tight">
                    <div className="flex flex-wrap items-baseline gap-x-tight gap-y-1">
                      <h3 className="text-[clamp(1.2rem,1.6vw,1.6rem)] text-leaf-800">{loc.name}</h3>
                      <span className="flex items-center gap-1 text-sm text-muted">
                        <MapPin aria-hidden="true" className="size-3.5 text-leaf-600" />
                        {loc.place}
                      </span>
                    </div>
                    <ul className="grid grid-cols-2 gap-x-tight gap-y-1">
                      {loc.facts.map((f) => (
                        <li key={f} className="flex items-center gap-tight text-sm text-ink/80">
                          <Check aria-hidden="true" className="size-3.5 shrink-0 text-leaf-600" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {loc.cta && (
                    <Button href={loc.cta.href} variant="outline">
                      {loc.cta.label}
                    </Button>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
