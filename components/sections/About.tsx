import Image from "next/image";
import { Check } from "lucide-react";
import { about, type Photo } from "@/lib/content";
import { whatsappUrl } from "@/lib/whatsapp";
import { Section } from "../Section";
import { Reveal } from "../Reveal";
import { Button } from "../ui/Button";

type CardProps = {
  title: string;
  text: string;
  points: string[];
  image: Photo;
  heading: "h2" | "h3";
};

function ImageCard({ title, text, points, image, heading: H }: CardProps) {
  return (
    <article className="relative flex h-full min-h-[440px] flex-col justify-end overflow-hidden rounded-[var(--radius-blob)] shadow-soft fit:min-h-0">
      <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0b2a14]/85 via-[#0b2a14]/25 to-transparent" />
      <div className="relative flex flex-col gap-tight p-tight text-white">
        <H className="text-[clamp(1.5rem,2.2vw,2.25rem)] leading-tight">{title}</H>
        <p className="max-w-md text-base leading-relaxed text-white/85">{text}</p>
        <ul className="flex flex-wrap gap-tight">
          {points.map((p) => (
            <li key={p} className="flex h-9 items-center gap-tight rounded-full bg-white/15 px-3.5 text-sm backdrop-blur-sm">
              <Check aria-hidden="true" className="size-3.5 text-mint" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function About() {
  return (
    <Section id="about" label="About Mannat Wellness">
      <div className="grid min-h-0 flex-1 gap-tight py-tight lg:grid-cols-12">
        <Reveal className="h-full lg:col-span-4 xl:col-span-5">
          <ImageCard heading="h2" {...about.mission} />
        </Reveal>
        <Reveal className="h-full lg:col-span-4" delay={0.08}>
          <ImageCard heading="h3" {...about.why} />
        </Reveal>
        <div className="grid gap-tight lg:col-span-4 lg:grid-rows-[auto_1fr_auto] xl:col-span-3">
          <Reveal delay={0.16}>
            <div className="relative flex flex-col gap-tight overflow-hidden rounded-[var(--radius-blob)] bg-leaf-800 p-tight text-white shadow-soft">
              <Image
                src="/images/decor/background-1.webp"
                alt=""
                aria-hidden="true"
                width={512}
                height={512}
                className="pointer-events-none absolute -bottom-16 -right-16 w-72 opacity-25"
              />
              <h3 className="relative text-[clamp(1.35rem,1.7vw,1.75rem)] leading-tight">Host your retreat</h3>
              <p className="relative leading-relaxed text-white/80">
                Custom retreats for individuals and groups, with stays across Bali for every budget.
              </p>
              <ul className="relative flex flex-col gap-1 text-[0.95rem] text-white/90">
                {["Shalas & villas", "Ayurvedic meals", "Ceremonies & excursions"].map((x) => (
                  <li key={x} className="flex items-center gap-tight">
                    <Check aria-hidden="true" className="size-3.5 text-mint" />
                    {x}
                  </li>
                ))}
              </ul>
              <Button href={whatsappUrl("Hello Mannat Wellness, I’d like to host a retreat.")} variant="light" className="relative self-start">
                Plan with us
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.2} className="hidden h-full min-h-0 lg:block">
            <figure className="relative h-full overflow-hidden rounded-[var(--radius-blob)] shadow-soft">
              <Image src="/images/retreat/canopy-bed.webp" alt="Canopy bed scattered with flower petals" fill sizes="25vw" className="object-cover" />
            </figure>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="flex items-center gap-tight rounded-[var(--radius-blob)] bg-sand p-tight shadow-soft">
              <span className="flex shrink-0">
                {about.avatars.map((src, i) => (
                  <span
                    key={src}
                    className={
                      "relative block aspect-square w-16 overflow-hidden rounded-full border-4 border-sand sm:w-[4.5rem] " +
                      (i ? "-ml-5" : "")
                    }
                  >
                    <Image src={src} alt="" fill sizes="88px" className="object-cover" />
                  </span>
                ))}
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="text-[clamp(1.2rem,1.5vw,1.5rem)] leading-tight text-leaf-800">Online &amp; on-site</h3>
                <p className="leading-snug text-ink/75">Trainings, retreats and courses, wherever you are.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
