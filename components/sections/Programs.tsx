import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { programs } from "@/lib/content";
import { whatsappUrl } from "@/lib/whatsapp";
import { Section } from "../Section";
import { Reveal } from "../Reveal";
import { Button } from "../ui/Button";
import { Digits } from "../ui/Digits";

export function Programs() {
  return (
    <Section id="programs" label="Programs">
      <div className="flex min-h-0 flex-1 flex-col gap-tight py-tight">
        <Reveal className="flex flex-col gap-tight md:flex-row md:items-end md:justify-between">
          <h2 className="text-[clamp(1.75rem,3.2vw,3rem)] leading-[1.08] text-leaf-800">Trainings &amp; retreats</h2>
          <p className="max-w-sm text-balance text-muted md:text-right">Deepen your practice, or simply rest. Both in the heart of Bali.</p>
        </Reveal>

        <div className="grid min-h-0 flex-1 gap-tight lg:grid-cols-2">
          {programs.map((p, i) => (
            <Reveal key={p.href} delay={i * 0.1} className="h-full min-h-0">
              <Link
                href={p.href}
                className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-blob)] bg-white shadow-soft transition-shadow duration-300 hover:shadow-lift"
              >
                <div className="relative h-64 shrink-0 overflow-hidden sm:h-80 fit:h-auto fit:min-h-0 fit:flex-1">
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    className="object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-tight top-tight flex h-9 items-center gap-tight rounded-full bg-white/90 px-3.5 font-display text-[0.8125rem] text-leaf-800 backdrop-blur">
                    <BadgeCheck aria-hidden="true" className="size-4 text-leaf-600" />
                    {p.badge}
                  </span>
                  <span className="absolute bottom-tight right-tight flex size-12 items-center justify-center rounded-full bg-leaf-600 text-white shadow-soft transition-transform duration-300 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    <ArrowUpRight aria-hidden="true" className="size-5" />
                  </span>
                </div>
                <div className="flex flex-col gap-tight p-tight">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-[clamp(1.25rem,1.8vw,1.75rem)] leading-tight text-leaf-800">
                      <Digits>{p.title}</Digits>
                    </h3>
                    <p className="text-muted">{p.line}</p>
                  </div>
                  <dl className="grid grid-cols-3 divide-x divide-line rounded-[var(--radius-blob)] bg-cream">
                    {p.facts.map((f) => (
                      <div key={f.k} className="flex flex-col p-tight">
                        <dt className="text-[0.8125rem] text-muted">{f.k}</dt>
                        <dd className="whitespace-nowrap font-semibold tabular-nums text-ink">{f.v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="flex flex-col items-start gap-tight rounded-[var(--radius-blob)] bg-mint-50 p-tight sm:flex-row sm:items-center">
          <span className="relative h-16 w-[8.5rem] shrink-0 overflow-hidden rounded-[var(--radius-blob)] bg-white">
            <Image
              src="/images/brand/certificates.webp"
              alt="Yoga Alliance and RYS 200 accreditation"
              fill
              sizes="136px"
              className="object-contain p-1"
            />
          </span>
          <p className="flex-1 text-ink/80">
            <span className="font-display text-sm text-leaf-800">Yoga Alliance registered school.</span>{" "}
            Classes, private yoga and custom retreats on request.
          </p>
          <Button href={whatsappUrl("Hello Mannat Wellness, I’d like to know more about your classes.")} variant="outline">
            Ask us
          </Button>
        </Reveal>
      </div>
    </Section>
  );
}
