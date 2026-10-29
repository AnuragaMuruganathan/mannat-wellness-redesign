import Image from "next/image";
import { MapPin } from "lucide-react";
import { contact, type BookingOption, type Photo } from "@/lib/content";
import { whatsappUrl } from "@/lib/whatsapp";
import { Section } from "../Section";
import { Reveal } from "../Reveal";
import { BookingForm } from "../BookingForm";
import { Footer } from "../Footer";
import { InstagramIcon, WhatsAppIcon } from "../ui/Icons";

type Props = {
  id?: string;
  title?: string;
  line?: string;
  defaultProgram?: BookingOption;
  image?: Photo;
  note?: string;
};

export function BookContact({
  id = "contact",
  title = "Book your stay",
  line = "Tell us your dates. We reply within 24 hours.",
  defaultProgram,
  image = { src: "/images/locations/kenran-aerial.webp", alt: "Kenran Resort above the jungle, Ubud" },
  note = "Stay at the 5-star Kenran Resort while you practise.",
}: Props) {
  const rows = [
    { Icon: WhatsAppIcon, k: "WhatsApp · 24/7", v: contact.whatsappDisplay, href: whatsappUrl() },
    { Icon: InstagramIcon, k: "Instagram", v: contact.instagramHandle, href: contact.instagram },
    { Icon: MapPin, k: "Retreat centre", v: contact.kenranAddress, href: contact.kenranMaps },
  ];

  return (
    <Section id={id} label="Book and contact">
      <div className="grid min-h-0 flex-1 gap-tight pt-tight lg:grid-cols-[1.3fr_1fr]">
        <Reveal className="h-full min-h-0">
          <div className="flex h-full flex-col gap-tight rounded-[var(--radius-blob)] bg-white p-tight shadow-soft">
            <div className="flex flex-col gap-1">
              <h2 className="text-[clamp(1.6rem,2.6vw,2.5rem)] leading-tight text-leaf-800">{title}</h2>
              <p className="text-muted">{line}</p>
            </div>
            <BookingForm defaultProgram={defaultProgram} />
            <div className="relative flex flex-col justify-center gap-tight overflow-hidden rounded-[var(--radius-blob)] bg-leaf-800 p-tight text-white fit:flex-1">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-chakra" />
              <h2 className="pt-1 text-[clamp(1.3rem,1.8vw,1.75rem)] leading-tight">Talk to us</h2>
              <ul className="grid gap-tight sm:grid-cols-3">
                {rows.map(({ Icon, k, v, href }) => (
                  <li key={k} className="min-w-0">
                    <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-tight rounded-[var(--radius-blob)] transition-colors hover:text-mint">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                        <Icon aria-hidden="true" className="size-[1.1rem] text-mint" />
                      </span>
                      <span className="flex min-w-0 flex-col">
                        <span className="text-[0.8125rem] text-white/75">{k}</span>
                        <span className="leading-snug">{v}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="h-full min-h-0">
          <figure className="relative h-64 overflow-hidden rounded-[var(--radius-blob)] shadow-soft sm:h-80 lg:h-full">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 z-10 h-1 bg-chakra" />
            <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            <figcaption className="absolute inset-x-tight bottom-tight rounded-[var(--radius-blob)] bg-white/90 p-tight text-sm leading-snug text-ink backdrop-blur">
              {note}
            </figcaption>
          </figure>
        </Reveal>
      </div>
      <Footer />
    </Section>
  );
}
