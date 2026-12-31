import Image from "next/image";
import Link from "next/link";
import NewsletterSignup from "@/components/NewsletterSignup";
import { ContactEmail, PhoneLink, PhoneNote, SocialLinks } from "@/components/site-contact";
import { EIN, IRS_TEOS_URL, MISSION_LINE, SITE_NAME, formatAddressLine } from "@/lib/site";

const LINKS = [
  { href: "/about", label: "Our Story" },
  { href: "/#team", label: "Team" },
  { href: "/request", label: "Request Pants" },
  { href: "/donate", label: "Donate" },
  { href: "/shop", label: "Shop" },
  { href: "/advertise", label: "Become a Sponsor" },
];

export function SiteFooter() {
  return (
    <footer className="bg-[#142033] text-[#F7F4ED]">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-16 md:grid-cols-3 md:px-8">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <Image src="/logo.png" alt="" width={48} height={48} className="h-12 w-12 object-contain" />
            <p className="font-heading text-2xl leading-tight">{SITE_NAME}</p>
          </div>
          <p className="max-w-xs text-base leading-relaxed text-[#F7F4ED]/85">{MISSION_LINE}</p>
        </div>
        <nav aria-label="Footer">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-[#F7F4ED]/70">Visit</p>
          <ul className="space-y-2">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-base text-[#F7F4ED] underline-offset-4 hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-[#F7F4ED]/70">Contact</p>
          <p className="text-base leading-relaxed">{formatAddressLine()}</p>
          <p className="mt-2">
            <PhoneLink className="text-base text-[#F7F4ED] underline-offset-4 hover:underline" />
          </p>
          <PhoneNote className="mt-1 text-sm text-[#F7F4ED]/80" />
          <p className="mt-2">
            <ContactEmail className="text-base text-[#F7F4ED] underline-offset-4 hover:underline" />
          </p>
          <SocialLinks className="mt-3 flex flex-wrap gap-4 text-sm text-[#F7F4ED]/85" />
        </div>
      </div>
      <div id="newsletter" className="border-t border-white/10">
        <div className="mx-auto max-w-[1200px] px-5 py-10 md:px-8">
          <NewsletterSignup />
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-5 py-6 text-sm text-[#F7F4ED]/75 md:flex-row md:items-center md:justify-between md:px-8">
          <p>
            501(c)(3) · EIN{" "}
            <a href={IRS_TEOS_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
              {EIN}
            </a>
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
            <Link href="/donation-policy" className="hover:underline">Donation Refund Policy</Link>
            <Link href="/about" className="hover:underline">Accountability</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
