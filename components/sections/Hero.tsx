import Image from "next/image";
import { Flower2, Sparkles, Waves } from "lucide-react";
import { Section } from "../Section";
import { Button } from "../ui/Button";

const practices = [
  { icon: Flower2, label: "Yoga" },
  { icon: Sparkles, label: "Meditation" },
  { icon: Waves, label: "Sound healing" },
];

export function Hero() {
  return (
    <Section id="home" label="Welcome" className="overflow-hidden">
      <Image
        src="/images/decor/background-2.webp"
        alt=""
        aria-hidden="true"
        width={512}
        height={512}
        className="pointer-events-none absolute -right-24 -top-20 hidden w-[min(46vw,640px)] opacity-70 sm:block"
      />
      <div className="relative grid min-h-0 flex-1 gap-tight py-tight lg:grid-cols-[1.1fr_1fr]">
        <div className="flex min-h-0 flex-col gap-tight">
          <div className="flex flex-col gap-tight">
            <h1 className="text-[clamp(2.4rem,5.4vw,5.4rem)] leading-[1.02] text-leaf-800">
              Welcome to{" "}
              <span translate="no" className="bg-gradient-to-b from-leaf via-leaf-600 to-[#173b3a] bg-clip-text text-transparent">
                Mannat Wellness
              </span>
            </h1>
            <p className="max-w-[34rem] text-lg leading-relaxed text-muted lg:text-xl">
              A holistic healing sanctuary in Ubud, Bali, inside the 5-star Kenran Resort.
            </p>
            <div className="flex flex-wrap gap-tight">
              <Button href="#contact">Book a Retreat</Button>
              <Button href="/ytt-200" variant="outline">
                YTT 200
              </Button>
            </div>
            <ul className="flex flex-wrap items-center gap-tight">
              {practices.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex h-10 items-center gap-tight rounded-full border border-line bg-white/70 px-4 text-sm font-medium text-ink"
                >
                  <Icon aria-hidden="true" className="size-4 text-leaf-600" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
          <figure className="relative hidden min-h-0 flex-1 overflow-hidden rounded-[var(--radius-blob)] shadow-soft lg:block">
            <Image
              src="/images/locations/kenran-3.webp"
              alt="Floating breakfast in the jungle infinity pool"
              fill
              sizes="(min-width: 1024px) 52vw, 0px"
              className="object-cover object-[50%_62%]"
            />
          </figure>
        </div>

        <div className="mx-auto grid h-[min(72svh,540px)] w-full max-w-[640px] grid-cols-[1.45fr_1fr] gap-tight lg:mr-0 lg:h-full">
          <figure className="arch relative min-h-0 overflow-hidden shadow-lift">
            <Image
              src="/images/locations/kenran-1.webp"
              alt="Bamboo arch walkway at Kenran Resort, Ubud"
              fill
              priority
              sizes="(min-width: 1024px) 28vw, 56vw"
              className="object-cover"
            />
            <figcaption className="absolute inset-x-tight bottom-tight flex flex-col rounded-[var(--radius-blob)] bg-white/90 p-tight shadow-soft backdrop-blur-md">
              <span className="truncate font-display text-sm text-leaf-800">Kenran Resort</span>
              <span className="truncate text-[0.8125rem] text-muted">5-star · Ubud, Bali</span>
            </figcaption>
          </figure>
          <figure className="relative min-h-0 overflow-hidden rounded-[var(--radius-blob)] shadow-soft">
            <Image
              src="/images/locations/kenran-pool-dusk.webp"
              alt="Villa infinity pool at dusk"
              fill
              sizes="(min-width: 1024px) 18vw, 40vw"
              loading="eager"
              className="object-cover"
            />
          </figure>
        </div>
      </div>
    </Section>
  );
}
