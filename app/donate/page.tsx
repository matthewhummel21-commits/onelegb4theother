import type { Metadata } from "next";
import { DonateForm } from "@/components/donate-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { pageMetadata } from "@/lib/seo";
import { PROCEEDS_STATEMENT } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Donate | One Leg B4 the Other",
  description: "Donate to One Leg B4 the Other, a veteran-led nonprofit in Sioux Falls that gives new pants to veterans.",
  path: "/donate",
});

export default async function DonatePage({
  searchParams,
}: {
  searchParams: Promise<{ donated?: string }>;
}) {
  const params = await searchParams;
  const thanked = params.donated === "1";

  return (
    <main className="bg-[#F7F4ED] text-[#171A1D]">
      <SiteHeader />
      <section className="mx-auto max-w-[640px] px-5 py-14 md:px-8 md:py-20">
        <h1 className="font-heading text-[40px] leading-tight md:text-[48px]">Donate</h1>
        <p className="mt-4 text-lg leading-relaxed text-[#3d4654]">
          They gave their time, their health, their years. We show up so they come home to dignity.
        </p>
        <p className="mt-3 text-base text-[#3d4654]">{PROCEEDS_STATEMENT}</p>
        {thanked && (
          <p className="mt-6 border border-[#1C2E4A]/15 bg-white px-5 py-4 text-base" role="status">
            Thank you. Your donation was received.
          </p>
        )}
        <div className="mt-8 rounded-[5px] border border-[#1C2E4A]/10 bg-white p-6 md:p-8">
          <DonateForm />
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
