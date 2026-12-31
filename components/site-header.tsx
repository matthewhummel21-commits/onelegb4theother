"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

const LINKS = [
  { href: "/about", label: "Our Story" },
  { href: "/#team", label: "Team" },
  { href: "/shop", label: "Shop" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#1C2E4A]/10 bg-[#F7F4ED]">
      <div className="mx-auto flex h-[76px] max-w-[1200px] items-center justify-between gap-4 px-5 md:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-2.5 text-[#171A1D]">
          <Image src="/logo.png" alt="" width={40} height={40} className="h-10 w-10 object-contain" />
          <span className="truncate text-[15px] font-semibold tracking-tight sm:text-base">{SITE_NAME}</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="text-[15px] font-medium text-[#1C2E4A] hover:text-[#B22234]">
              {link.label}
            </Link>
          ))}
          <Link href="/request" className="btn btn-outline">
            Request Pants
          </Link>
          <Link href="/donate" className="btn btn-primary">
            Donate
          </Link>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <Link href="/donate" className="btn btn-primary h-11 px-4 text-sm">
            Donate
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[5px] border border-[#1C2E4A]/30 text-[#1C2E4A]"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="flex flex-col gap-1.5">
              <span className="block h-0.5 w-5 bg-current" />
              <span className="block h-0.5 w-5 bg-current" />
              <span className="block h-0.5 w-5 bg-current" />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-[#1C2E4A]/10 bg-[#F7F4ED] px-5 py-4 lg:hidden">
          <nav className="mx-auto flex max-w-[1200px] flex-col gap-2" aria-label="Mobile">
            <Link href="/request" className="btn btn-primary w-full" onClick={() => setOpen(false)}>
              Request Pants
            </Link>
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-[5px] px-3 py-3 text-base font-medium text-[#1C2E4A]"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/about" className="rounded-[5px] px-3 py-3 text-base font-medium text-[#1C2E4A]" onClick={() => setOpen(false)}>
              Accountability
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
