import Image from "next/image";
import Link from "next/link";
import { contact, footerLinks } from "@/lib/content";
import { whatsappUrl } from "@/lib/whatsapp";
import { InstagramIcon, FacebookIcon, WhatsAppIcon } from "./ui/Icons";

const socials = [
  { label: "Facebook", href: contact.facebook, Icon: FacebookIcon },
  { label: "Instagram", href: contact.instagram, Icon: InstagramIcon },
  { label: "WhatsApp", href: whatsappUrl(), Icon: WhatsAppIcon },
];

const linkCls = "inline-flex h-8 items-center whitespace-nowrap px-1.5 text-sm text-muted hover:text-leaf-600";

export function Footer() {
  return (
    <footer className="shrink-0 border-t border-line">
      <div className="flex flex-col gap-tight py-tight lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-tight">
          <Link href="/" aria-label="Mannat Wellness home">
            <Image src="/images/brand/logo-horizontal.webp" alt="Mannat Wellness" width={256} height={105} className="h-9 w-auto" />
          </Link>
          <ul className="flex">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-11 items-center justify-center rounded-full text-leaf-600 transition-colors hover:bg-mint-50"
                >
                  <Icon className="size-[1.15rem]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center gap-x-tight">
            {footerLinks.map((l) => (
              <li key={l.label}>
                {/^https?:/.test(l.href) ? (
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkCls}>
                    {l.label}
                  </a>
                ) : (
                  <Link href={l.href} className={linkCls}>
                    {l.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-[0.8125rem] leading-snug text-muted lg:max-w-[26rem] lg:text-right">
          © {new Date().getFullYear()} Mannat Wellness · Ubud, Bali
          <br />
          {contact.office}
        </p>
      </div>
    </footer>
  );
}
