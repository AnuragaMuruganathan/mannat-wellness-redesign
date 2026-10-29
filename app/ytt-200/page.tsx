import type { Metadata } from "next";
import Image from "next/image";
import { Award, BookOpen, CalendarDays, Flower2, Salad, Users, MapPin } from "lucide-react";
import { ytt } from "@/lib/content";
import { whatsappUrl } from "@/lib/whatsapp";
import { DetailHero } from "@/components/DetailHero";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { ListCard } from "@/components/ui/ListCard";
import { Digits } from "@/components/ui/Digits";
import { PackageButton } from "@/components/PackageButton";
import { BookContact } from "@/components/sections/BookContact";

export const metadata: Metadata = {
  title: "200 Hour Yoga Teacher Training in Ubud, Bali",
  description: "Yoga Alliance accredited 200 hour YTT in Ubud, Bali. 21 days, vegetarian meals and Balinese culture. From $2,800.",
};

const icons = { award: Award, calendar: CalendarDays, salad: Salad, book: BookOpen, flower: Flower2, users: Users };

const stayImages = [
  { src: "/images/locations/rcg-1.webp", alt: "Bamboo entrance pavilion at Royal Casa Ganesha" },
  { src: "/images/locations/rcg-2.webp", alt: "Aerial view of the resort among rice fields" },
  { src: "/images/locations/rcg-pool.webp", alt: "Pool with loungers at sunset" },
];

export default function YttPage() {
  return (
    <>
      <DetailHero
        title={ytt.title}
        line={ytt.line}
        chips={[ytt.dates, "21 days", "Yoga Alliance"]}
        price={{ label: "From", value: "$2,800" }}
        image={{ src: "/images/retreat/villa-1.webp", alt: "Trainees meditating in the jungle shala" }}
        circle={{ src: "/images/experiences/vibe-and-flow.webp", alt: "Two trainees stretching on the shala deck" }}
        aside={{ src: "/images/experiences/arm-balance.webp", alt: "Trainees practising crow pose on a jungle deck" }}
        badge={{ src: "/images/brand/certificates.webp", label: "RYS 200", sub: "Yoga Alliance school", wide: true }}
        secondary={{ label: "Ask a question", href: whatsappUrl("Hello Mannat Wellness, I have a question about YTT 200.") }}
      />

      {/* Program: highlights + daily rhythm */}
      <Section id="program" label="Program">
        <div className="grid min-h-0 flex-1 gap-tight py-tight lg:grid-cols-12">
          <div className="flex min-h-0 flex-col gap-tight lg:col-span-8">
            <Reveal className="flex flex-col gap-1">
              <h2 className="text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.08] text-leaf-800">Become a yoga teacher in Bali</h2>
              <p className="max-w-2xl text-muted">Deepen your practice, learn to teach and live Balinese spiritual life, guided by expert teachers.</p>
            </Reveal>
            <Reveal delay={0.06} className="min-h-0 flex-1">
              <ul className="grid h-full grid-cols-2 gap-tight lg:grid-cols-3 fit:grid-rows-2">
                {ytt.highlights.map((h, i) => {
                  const Icon = icons[h.icon as keyof typeof icons];
                  const dark = i === 0;
                  return (
                    <li
                      key={h.title}
                      className={
                        "flex flex-col justify-between gap-tight rounded-[var(--radius-blob)] p-tight shadow-soft " +
                        (dark ? "bg-leaf-800 text-white" : i === 4 ? "bg-sand" : "bg-white")
                      }
                    >
                      <span className={"flex size-14 items-center justify-center rounded-full " + (dark ? "bg-white/10" : "bg-mint-50")}>
                        <Icon aria-hidden="true" className={"size-7 " + (dark ? "text-mint" : "text-leaf-600")} />
                      </span>
                      <span className="flex flex-col gap-1">
                        <span className={"font-display text-[clamp(1.05rem,1.5vw,1.45rem)] leading-snug " + (dark ? "text-white" : "text-leaf-800")}>
                          <Digits>{h.title}</Digits>
                        </span>
                        <span className={"min-h-[2lh] text-base leading-snug " + (dark ? "text-white/80" : "text-muted")}>{h.text}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="rounded-[var(--radius-blob)] border border-line bg-white p-tight text-[0.95rem] leading-snug text-ink/80">
                <span className="font-display text-sm text-leaf-800">Included workshops: </span>
                {ytt.workshops.join(" · ")}
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.12} className="h-full lg:col-span-4">
            <div className="relative flex h-full flex-col gap-tight overflow-hidden rounded-[var(--radius-blob)] bg-leaf-800 p-tight text-white shadow-soft">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-chakra" />
              <div className="flex items-baseline justify-between gap-tight pt-1">
                <h2 className="text-[clamp(1.25rem,1.7vw,1.65rem)]">A day of training</h2>
                <span className="text-[0.8125rem] text-white/75">Sample</span>
              </div>
              <ol className="flex flex-1 flex-col justify-between">
                {ytt.schedule.map((s, i) => (
                  <li key={s.t + s.v} className="relative flex items-center gap-tight py-1">
                    <span className="w-[4.5rem] shrink-0 text-right text-[0.9rem] font-semibold tabular-nums text-mint">{s.t}</span>
                    <span aria-hidden="true" className="relative flex size-3 shrink-0 items-center justify-center">
                      <span className="size-2.5 rounded-full border-2 border-mint bg-leaf-800" />
                      {i < ytt.schedule.length - 1 && <span className="absolute top-3 h-[calc(100%+0.5rem)] w-px bg-white/20" />}
                    </span>
                    <span className="text-[0.95rem] text-white/90">{s.v}</span>
                  </li>
                ))}
              </ol>
              <p className="text-[0.8125rem] text-white/75">Topics change weekly; the rhythm stays the same.</p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Stay */}
      <Section id="stay" label="Location and accommodation">
        <div className="grid min-h-0 flex-1 gap-tight py-tight lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="h-full min-h-0">
            <div className="grid h-[420px] grid-cols-[1.4fr_1fr] grid-rows-2 gap-tight fit:h-full">
              {stayImages.map((img, j) => (
                <div key={img.src} className={"relative overflow-hidden " + (j === 0 ? "arch row-span-2" : "rounded-[var(--radius-blob)]")}>
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 30vw, 60vw" className="object-cover" />
                </div>
              ))}
            </div>
          </Reveal>
          <div className="flex min-h-0 flex-col gap-tight">
            <Reveal className="flex flex-col gap-tight rounded-[var(--radius-blob)] bg-white p-tight shadow-soft">
              <span className="flex items-center gap-1 text-sm text-muted">
                <MapPin aria-hidden="true" className="size-4 text-leaf-600" /> Near Ubud centre
              </span>
              <h2 className="text-[clamp(1.5rem,2.3vw,2.25rem)] leading-tight text-leaf-800">{ytt.stay.name}</h2>
              <p className="text-muted">{ytt.stay.text}</p>
              <ul className="grid grid-cols-2 gap-tight sm:grid-cols-3">
                {ytt.stay.amenities.map((a) => (
                  <li key={a} className="flex h-9 items-center rounded-full bg-mint-50 px-3.5 text-sm text-leaf-800">
                    {a}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.06}>
              <dl className="grid grid-cols-2 gap-tight sm:grid-cols-4">
                {ytt.stay.arrival.map((a) => (
                  <div key={a.k} className="flex flex-col rounded-[var(--radius-blob)] bg-white p-tight shadow-soft">
                    <dt className="text-[0.8125rem] text-muted">{a.k}</dt>
                    <dd className="font-semibold tabular-nums text-ink">{a.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.1} className="flex-1">
              <div className="grid h-full overflow-hidden rounded-[var(--radius-blob)] bg-peach-50 shadow-soft sm:grid-cols-[1fr_0.75fr] lg:grid-cols-[1fr_0.55fr]">
                <div className="flex flex-col justify-center gap-tight p-tight">
                  <span className="flex items-center gap-tight">
                    <span className="relative block size-12 shrink-0 overflow-hidden rounded-full bg-white shadow-soft tall:size-16">
                      <Image src="/images/brand/nattis-logo.webp" alt="Natti’s" fill sizes="64px" className="object-contain p-1" />
                    </span>
                    <h3 className="text-[clamp(1.05rem,1.4vw,1.35rem)] text-leaf-800">Meals by Natti&rsquo;s</h3>
                  </span>
                  <p className="text-[0.95rem] text-muted fit:hidden tall:block">Breakfast, lunch, dinner, coffee, tea and water, from Ubud&rsquo;s top-rated Indian kitchen.</p>
                  <ul className="flex flex-wrap gap-tight">
                    {ytt.stay.diets.map((d) => (
                      <li key={d} className="rounded-full bg-white px-3 py-1 text-[0.8125rem] text-ink/80">
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="relative hidden min-h-0 sm:block">
                  <Image src="/images/retreat/nattis-thali.webp" alt="Indian thali from Natti’s" fill sizes="(min-width: 1024px) 18vw, 40vw" className="object-cover" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Packages */}
      <Section id="packages" label="Packages and pricing">
        <div className="flex min-h-0 flex-1 flex-col gap-tight py-tight">
          <Reveal className="flex flex-col gap-tight md:flex-row md:items-end md:justify-between">
            <div className="flex items-center gap-tight">
              <h2 className="text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.08] text-leaf-800">Packages</h2>
              <span className="hidden items-center gap-tight rounded-full bg-white py-1 pl-1 pr-4 shadow-soft lg:flex xl:hidden">
                <span className="relative size-9 overflow-hidden rounded-full">
                  <Image src={ytt.teacher.image} alt="" fill sizes="36px" className="object-cover" />
                </span>
                <span className="text-sm leading-tight">
                  <span className="block text-ink">{ytt.teacher.name}</span>
                  <span className="block text-[0.8125rem] text-muted">Lead teacher · {ytt.teacher.role}</span>
                </span>
              </span>
            </div>
            <p className="max-w-md text-balance text-sm text-muted md:text-right">{ytt.deposit}</p>
          </Reveal>
          <div className="grid min-h-0 flex-1 gap-tight lg:grid-cols-12">
            <div className="grid gap-tight lg:col-span-6 xl:col-span-4">
              {ytt.packages.map((p, i) => (
                <Reveal key={p.name} delay={i * 0.06} className="h-full">
                  <div className={"flex h-full flex-col justify-between gap-tight rounded-[var(--radius-blob)] p-tight shadow-soft " + (i === 0 ? "bg-white" : "bg-mint-50")}>
                    <div className="flex flex-col">
                      <span className="text-sm text-muted">Package {i + 1} · Royal Casa Ganesha</span>
                      <h3 className="text-[clamp(1.2rem,1.5vw,1.5rem)] text-leaf-800">{p.name}</h3>
                    </div>
                    <ul className="flex flex-wrap gap-tight">
                      {p.features.map((f) => (
                        <li key={f} className={"rounded-full px-3 py-1 text-[0.8125rem] text-ink/80 " + (i === 0 ? "bg-cream" : "bg-white")}>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap items-end justify-between gap-tight">
                      <span className="flex flex-col">
                        <span className="text-[clamp(1.8rem,2.6vw,2.6rem)] font-bold leading-none tabular-nums text-leaf-600">{p.price}</span>
                        <span className="pt-1 text-[0.8125rem] text-muted">per person · {ytt.dates}</span>
                      </span>
                      <PackageButton option={p.option}>Choose</PackageButton>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="grid gap-tight lg:col-span-6 xl:col-span-5">
              <Reveal className="h-full">
                <ListCard title="Included" items={ytt.included} columns className="h-full justify-center" />
              </Reveal>
              <Reveal delay={0.06} className="h-full">
                <ListCard title="Not included" items={ytt.excluded} kind="no" tone="sand" columns className="h-full justify-center" />
              </Reveal>
              <Reveal delay={0.1} className="h-full">
                <ListCard title="Optional extras" items={ytt.extras} kind="extra" tone="mint" columns className="h-full justify-center" />
              </Reveal>
            </div>
            <Reveal delay={0.12} className="h-full lg:hidden xl:col-span-3 xl:block">
              <article className="flex h-full flex-col overflow-hidden rounded-[var(--radius-blob)] bg-white shadow-soft">
                <div className="relative h-56 fit:h-auto fit:min-h-0 fit:flex-1">
                  <Image
                    src="/images/experiences/sunrise-practice.webp"
                    alt="Students in crow pose on the shala deck"
                    fill
                    sizes="(min-width: 1280px) 22vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-start gap-tight p-tight">
                  <span className="relative size-20 shrink-0 overflow-hidden rounded-full shadow-soft">
                    <Image src={ytt.teacher.image} alt={ytt.teacher.name} fill sizes="80px" className="object-cover object-top" />
                  </span>
                  <div className="flex min-w-0 flex-col">
                    <span className="text-[0.8125rem] text-muted">Lead teacher</span>
                    <h3 className="text-[1.05rem] leading-snug text-leaf-800">{ytt.teacher.name}</h3>
                    <span className="text-[0.8125rem] font-semibold text-leaf-600">{ytt.teacher.role}</span>
                  </div>
                </div>
                <p className="px-tight pb-tight text-sm leading-snug text-muted">{ytt.teacher.text}</p>
              </article>
            </Reveal>
          </div>
        </div>
      </Section>

      <BookContact
        id="book"
        title="Book your training"
        line="Pick a package and your arrival date. We reply within 24 hours."
        defaultProgram="YTT 200 · Private room"
        image={{ src: "/images/locations/rice-terrace.webp", alt: "Tegallalang rice terraces near the training resort" }}
        note="Train minutes from Ubud’s rice terraces."
      />
    </>
  );
}
