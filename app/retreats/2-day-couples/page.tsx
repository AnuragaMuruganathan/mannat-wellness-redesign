import type { Metadata } from "next";
import Image from "next/image";
import { BedDouble, Flower2, Minus, Moon, Plus, Salad, Sparkles, Sun } from "lucide-react";
import { retreat } from "@/lib/content";
import { whatsappUrl } from "@/lib/whatsapp";
import { DetailHero } from "@/components/DetailHero";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { ListCard } from "@/components/ui/ListCard";
import { Digits } from "@/components/ui/Digits";
import { BookContact } from "@/components/sections/BookContact";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "2 Day Couple’s Yoga & Meditation Retreat in Ubud, Bali",
  description: "Two days of yoga, meditation and deep relaxation for couples at the 5-star Kenran Resort, Ubud. 1 night villa and 3 Ayurvedic meals.",
};

const icons = { yoga: Flower2, meditation: Sparkles, villa: BedDouble, meals: Salad };

export default function RetreatPage() {
  return (
    <>
      <DetailHero
        title={retreat.title}
        line={retreat.line}
        chips={["Beginner", "1 night villa", "3 Ayurvedic meals"]}
        price={{ label: "Price", value: "On request" }}
        image={{ src: "/images/retreat/petal-bed.webp", alt: "Villa bed decorated with flower petals and towel swans" }}
        circle={{ src: "/images/retreat/flower-bath.webp", alt: "Flower bath overlooking the jungle" }}
        aside={{ src: "/images/retreat/canopy-bed.webp", alt: "Canopy bed with flower petals and jungle view" }}
        badge={{ src: "/images/brand/kenran-logo.webp", label: "Kenran Resort", sub: "5-star · Ubud, Bali" }}
        secondary={{ label: "Ask a question", href: whatsappUrl("Hello Mannat Wellness, I have a question about the Couple’s Retreat.") }}
      />

      {/* Program + itinerary */}
      <Section id="program" label="Program and itinerary">
        <div className="grid min-h-0 flex-1 gap-tight py-tight lg:grid-cols-12">
          <div className="flex min-h-0 flex-col gap-tight lg:col-span-7">
            <Reveal className="flex flex-col gap-1">
              <h2 className="text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.08] text-leaf-800">Two days, just for you two</h2>
              <p className="max-w-xl text-muted">An exclusive retreat with ample time to unwind, integrate and reconnect.</p>
            </Reveal>
            <Reveal delay={0.06}>
              <ul className="grid grid-cols-2 gap-tight md:grid-cols-4">
                {retreat.highlights.map((h, i) => {
                  const Icon = icons[h.icon as keyof typeof icons];
                  return (
                    <li
                      key={h.title}
                      className={"flex items-center gap-tight rounded-[var(--radius-blob)] p-tight shadow-soft " + (i % 2 ? "bg-mint-50" : "bg-white")}
                    >
                      <span className={"flex size-11 shrink-0 items-center justify-center rounded-full " + (i % 2 ? "bg-white" : "bg-mint-50")}>
                        <Icon aria-hidden="true" className="size-5 text-leaf-600" />
                      </span>
                      <span className="font-display text-[clamp(0.85rem,1vw,1rem)] leading-snug text-leaf-800">
                        <Digits>{h.title}</Digits>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
            <Reveal delay={0.08} className="min-h-0 flex-1">
              <div className="relative h-56 overflow-hidden rounded-[var(--radius-blob)] shadow-soft fit:h-full">
                <Image
                  src="/images/locations/kenran-veranda.webp"
                  alt="Private villa veranda overlooking the jungle"
                  fill
                  sizes="(min-width: 1024px) 56vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <dl className="grid grid-cols-2 gap-tight sm:grid-cols-4">
                {retreat.stay.map((s) => (
                  <div key={s.k} className="flex flex-col rounded-[var(--radius-blob)] bg-white p-tight shadow-soft">
                    <dt className="text-[0.8125rem] text-muted">{s.k}</dt>
                    <dd className="text-[0.95rem] leading-snug tabular-nums text-ink">{s.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
          <div className="grid gap-tight lg:col-span-5">
            {retreat.days.map((d, i) => {
              const Icon = i === 0 ? Moon : Sun;
              const dark = i === 0;
              return (
                <Reveal key={d.day} delay={0.1 + i * 0.06} className="h-full">
                  <div
                    className={
                      "relative flex h-full flex-col gap-tight overflow-hidden rounded-[var(--radius-blob)] p-tight shadow-soft " +
                      (dark ? "bg-leaf-800 text-white" : "bg-sand text-ink")
                    }
                  >
                    {dark && <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-chakra" />}
                    <div className="flex items-center justify-between pt-1">
                      <h3 className={"text-[clamp(1.3rem,1.8vw,1.75rem)] " + (dark ? "" : "text-leaf-800")}>
                        <Digits>{d.day}</Digits>
                      </h3>
                      <Icon aria-hidden="true" className={"size-6 " + (dark ? "text-mint" : "text-leaf-600")} />
                    </div>
                    <ul className="flex flex-1 flex-col justify-around gap-tight">
                      {d.items.map((it) => (
                        <li key={it} className="flex items-center gap-tight">
                          <span aria-hidden="true" className={"size-2 shrink-0 rounded-full " + (dark ? "bg-mint" : "bg-leaf-600")} />
                          <span className={dark ? "text-white/90" : "text-ink/85"}>{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Section>

      {/* What's included */}
      <Section id="included" label="What's included">
        <div className="grid min-h-0 flex-1 gap-tight py-tight lg:grid-cols-12">
          <Reveal className="h-full min-h-0 lg:col-span-5">
            <div className="grid h-[420px] grid-cols-2 grid-rows-[1.3fr_1fr] gap-tight fit:h-full">
              {retreat.gallery.map((img, j) => (
                <div key={img.src} className={"relative overflow-hidden " + (j === 0 ? "col-span-2 rounded-[var(--radius-blob)] rounded-tl-[6rem]" : "rounded-[var(--radius-blob)]")}>
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 36vw, 100vw" className="object-cover" />
                </div>
              ))}
            </div>
          </Reveal>
          <div className="flex min-h-0 flex-col gap-tight lg:col-span-7">
            <Reveal className="flex flex-col gap-tight md:flex-row md:items-end md:justify-between">
              <h2 className="text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.08] text-leaf-800">What&rsquo;s included</h2>
              <p className="max-w-xs text-sm text-muted md:text-right">Everything for two days of deep rest.</p>
            </Reveal>
            <Reveal delay={0.04}>
              <ListCard title="Included" items={retreat.included} columns wide />
            </Reveal>
            <Reveal delay={0.08}>
              <div className="grid gap-tight rounded-[var(--radius-blob)] bg-peach-50 p-tight shadow-soft sm:grid-cols-[1fr_1.6fr]">
                <div className="flex flex-col gap-tight">
                  <h3 className="text-[clamp(1.05rem,1.3vw,1.3rem)] text-leaf-800">Not included</h3>
                  <ul className="flex flex-col gap-1">
                    {retreat.excluded.map((x) => (
                      <li key={x} className="flex items-start gap-tight text-[0.95rem] leading-snug text-ink/80">
                        <Minus aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-ink/40" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-tight">
                  <h3 className="text-[clamp(1.05rem,1.3vw,1.3rem)] text-leaf-800">Optional extras</h3>
                  <ul className="grid grid-cols-2 gap-x-tight gap-y-1">
                    {retreat.extras.map((x) => (
                      <li key={x} className="flex items-start gap-tight text-[0.95rem] leading-snug text-ink/80">
                        <Plus aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-leaf-600" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.12} className="flex-1">
              <div className="relative flex h-full flex-col justify-center gap-tight overflow-hidden rounded-[var(--radius-blob)] bg-leaf-800 p-tight text-white shadow-soft sm:flex-row sm:items-center sm:justify-between">
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-chakra" />
                <div className="flex flex-col gap-1">
                  <h3 className="text-[clamp(1.3rem,2vw,2rem)]">Ready to reconnect?</h3>
                  <p className="text-white/80">Reserve with a 15% deposit. Pay the rest on arrival.</p>
                </div>
                <Button href="#book" variant="light">
                  Book your dates
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <BookContact
        id="book"
        title="Book your retreat"
        line="Choose your dates. We reply within 24 hours."
        defaultProgram="Couple’s Retreat"
      />
    </>
  );
}
