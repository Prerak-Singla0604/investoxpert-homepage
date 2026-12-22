import Link from "next/link";

import { Logo } from "@/components/ui/Logo";
import { contact } from "@/data/homepage";

interface FooterLink {
  label: string;
  // Pages outside this assignment have no href, so they are shown as plain text.
  href?: string;
}

const quickLinks: FooterLink[] = [
  { label: "Home", href: "/" },
  { label: "Careers" },
  { label: "About Us", href: "#about" },
  { label: "Contact Us", href: "#contact" },
];

const resources: FooterLink[] = [{ label: "Privacy Policy" }, { label: "Blog" }];

export function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-16 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.3fr_1.3fr_1fr_1fr] lg:gap-8 xl:grid-cols-[330px_324px_235px_223px] xl:justify-between xl:gap-6 lg:py-[154px] xl:px-0">
        <div>
          <Logo className="inline-block w-[142px]" />
          <p className="mt-8 text-base leading-6">
            InvestoXpert is one of the fastest growing companies in the real estate arena, offering comprehensive real
            estate solutions to fulfil the myriad requirements of customers.
          </p>
        </div>

        <div>
          <h2 className="text-lg leading-[27px] font-semibold">Contact Us</h2>
          <address className="mt-3 flex flex-col gap-3 text-base leading-6 not-italic">
            <span>{contact.address}</span>
            <a href={contact.phoneHref} className="hover:text-brand">
              CALL US: {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`} className="hover:text-brand">
              MAIL US: {contact.email}
            </a>
          </address>
        </div>

        <FooterLinks title="Quick Links" links={quickLinks} />
        <FooterLinks title="Resources" links={resources} />
      </div>
    </footer>
  );
}

function FooterLinks({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-lg leading-[27px] font-semibold">{title}</h2>
      <ul className="mt-3 flex flex-col gap-3 text-base leading-6">
        {links.map((link) => (
          <li key={link.label}>
            {link.href ? (
              <Link href={link.href} className="hover:text-brand">
                {link.label}
              </Link>
            ) : (
              <span>{link.label}</span>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
