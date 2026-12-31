import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PhoneLink, PhoneNote } from "@/components/site-contact";
import { VeteranRequestForm } from "@/components/ui/veteran-request-form";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Request Pants | One Leg B4 the Other",
  description:
    "Veterans can request new pants at no charge from One Leg B4 the Other. Every request is reviewed by a person.",
  path: "/request",
});

export default function RequestPage() {
  return (
    <main className="bg-[#F7F4ED] text-[#171A1D]">
      <SiteHeader />
      <section className="mx-auto max-w-[760px] px-5 py-14 md:px-8 md:py-20">
        <h1 className="font-heading text-[40px] leading-tight md:text-[48px]">Request Pants – No Cost to You</h1>
        <p className="mt-4 text-lg font-semibold leading-relaxed text-[#171A1D]">Here, let us help.</p>
        <p className="mt-3 text-lg leading-relaxed text-[#3d4654]">
          If you&apos;re a veteran facing hardship, we&apos;ll ship pants to you at no charge. Know a vet who needs help? Fill this out on their behalf. Every request is reviewed by a person.
        </p>
        <p className="mt-3 text-base">
          Questions? Call <PhoneLink className="font-semibold underline underline-offset-4" />.
        </p>
        <PhoneNote className="mt-1 text-sm text-[#3d4654]" />
        <div className="mt-8 rounded-[5px] border border-[#1C2E4A]/10 bg-white p-6 md:p-8">
          <VeteranRequestForm />
        </div>
        <p className="mt-4 text-center text-sm text-[#3d4654]">
          <a href="/privacy" className="font-semibold underline">
            Privacy policy
          </a>{" "}
          — what this form collects, who sees it, and how to ask us to delete it.
        </p>
      </section>
      <SiteFooter />
    </main>
  );
}
