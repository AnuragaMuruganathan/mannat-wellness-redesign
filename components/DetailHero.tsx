import Image from "next/image";
import type { Photo } from "@/lib/content";
import { Section } from "./Section";
import { Button } from "./ui/Button";
import { Digits } from "./ui/Digits";

type Props = {
  title: string;
  line: string;
  chips: string[];
  price?: { label: string; value: string };
  image: Photo;
  circle: Photo;
  /** Fills the space under the text on desktop. */
  aside: Photo;
  badge: { src: string; label: string; sub: string; wide?: boolean };
  secondary: { label: string; href: string };
};

export function DetailHero({ title, line, chips, price, image, circle, aside, badge, secondary }: Props) {
  return (
    <Section id="top" label={title} className="overflow-hidden">
      <Image
        src="/images/decor/background-1.webp"
        alt=""
        aria-hidden="true"
        width={512}
        height={512}
        className="pointer-events-none absolute -right-20 -top-24 hidden w-[min(44vw,600px)] opacity-60 sm:block"
      />
      <div className="relative grid min-h-0 flex-1 gap-tight py-tight lg:grid-cols-[1.1fr_1fr]">
        <div className="flex min-h-0 flex-col gap-tight">
          <h1 className="text-[clamp(2.2rem,4.6vw,4.6rem)] leading-[1.04] text-leaf-800">
            <Digits>{title}</Digits>
          </h1>
          <p className="max-w-[32rem] text-lg leading-relaxed text-muted lg:text-xl">{line}</p>
          <ul className="flex flex-wrap gap-tight">
            {chips.map((c) => (
              <li key={c} className="flex h-10 items-center rounded-full border border-line bg-white/70 px-4 text-sm font-medium text-ink">
                {c}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-tight">
            <Button href="#book">Book Now</Button>
            <Button href={secondary.href} variant="outline">
              {secondary.label}
            </Button>
            {price && (
              <span className="ml-1 flex flex-col leading-tight">
                <span className="text-[0.8125rem] text-muted">{price.label}</span>
                <span className="text-xl font-bold tabular-nums text-leaf-600">{price.value}</span>
              </span>
            )}
          </div>
          <figure className="relative hidden min-h-0 flex-1 overflow-hidden rounded-[var(--radius-blob)] shadow-soft lg:block">
            <Image src={aside.src} alt={aside.alt} fill sizes="(min-width: 1024px) 52vw, 0px" className="object-cover" />
          </figure>
        </div>

        <div className="mx-auto flex w-full max-w-[640px] flex-col gap-tight lg:mr-0 lg:h-full">
          <figure className="arch-wide relative aspect-[4/3] overflow-hidden shadow-lift lg:aspect-auto lg:min-h-0 lg:flex-1">
            <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
          </figure>
          <div className="grid grid-cols-[auto_1fr] gap-tight">
            <figure className="relative size-36 overflow-hidden rounded-full shadow-soft sm:size-44 fit:size-[clamp(9rem,24svh,13rem)]">
              <Image src={circle.src} alt={circle.alt} fill loading="eager" sizes="208px" className="object-cover" />
            </figure>
            <div className="flex min-w-0 flex-col justify-center gap-tight rounded-[var(--radius-blob)] border border-line bg-white p-tight shadow-soft sm:flex-row sm:items-center">
              <span className={"relative block " + (badge.wide ? "h-14 w-32 shrink-0 sm:h-20 sm:w-44" : "size-20 shrink-0 sm:size-28")}>
                <Image src={badge.src} alt="" fill sizes="144px" className="object-contain object-left" />
              </span>
              <span className="leading-tight">
                <span className="block font-display text-[clamp(1rem,1.6vw,1.4rem)] text-leaf-800">
                  <Digits>{badge.label}</Digits>
                </span>
                <span className="mt-1 block text-sm text-muted">{badge.sub}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
