import type { Metadata } from "next";
import Image from "next/image";
import { InnerPage } from "@/components/inner-page";
import { NewsCoverage } from "@/components/news-coverage";
import { SponsorsSection } from "@/components/sponsors-section";
import { ContactEmail, PhoneLink, PhoneNote, SocialLinks } from "@/components/site-contact";
import { pageMetadata } from "@/lib/seo";
import {
  ADDRESS,
  EIN,
  FOUNDED_YEAR,
  IRS_TEOS_URL,
  LEADERSHIP,
  MISSION_DETAIL,
  MISSION_LINE,
  PANT_OPTIONS_LABEL,
  PROCEEDS_STATEMENT,
  PROCEEDS_STAT_LABEL,
  PROCEEDS_STAT_VALUE,
  SITE_NAME,
  STATES_SERVED,
  formatAddressLine,
} from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About & Accountability | One Leg B4 the Other",
  description:
    "One Leg B4 the Other is a veteran-led 501(c)(3) in Sioux Falls, South Dakota (EIN 99-3332965). Mission, leadership, and how gifts provide pants to veterans.",
  path: "/about",
});

const IMPACT = [
  { value: String(STATES_SERVED), label: "States and Counting" },
  { value: PROCEEDS_STAT_VALUE, label: PROCEEDS_STAT_LABEL },
];

export default function AboutPage() {
  return (
    <InnerPage>
      <article className="px-6 py-16">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">About & Accountability</p>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            A veteran-led nonprofit in Sioux Falls, South Dakota.
          </h1>
          <p className="text-xl font-semibold leading-relaxed mb-4">{MISSION_LINE}</p>
          <p className="text-muted-foreground leading-relaxed mb-8">{MISSION_DETAIL}</p>

          <div className="rounded-2xl border border-border bg-card p-6 mb-10 text-sm leading-relaxed">
            <p className="font-bold text-foreground mb-2">
              501(c)(3) · Established {FOUNDED_YEAR} · Veteran-led
            </p>
            <p className="mb-2">
              EIN{" "}
              <a
                href={IRS_TEOS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary underline underline-offset-2"
              >
                {EIN}
              </a>
              . Look this number up in the IRS Tax Exempt Organization Search.
            </p>
            <p className="mb-2">{formatAddressLine()}</p>
            <p className="mb-1">
              <PhoneLink className="font-semibold text-primary" />
              {" · "}
              <ContactEmail />
            </p>
            <PhoneNote className="mb-2 text-muted-foreground" />
            <p className="text-muted-foreground">
              Pants offered through the request form: {PANT_OPTIONS_LABEL}. No cost to the veteran.
            </p>
          </div>

          <h2 className="text-2xl font-bold mb-4">Published impact figures</h2>
          <p className="text-sm text-muted-foreground mb-4">
            These are the figures currently shown on our home page.
          </p>
          <dl className="grid grid-cols-2 gap-3 mb-8">
            {IMPACT.map((item) => (
              <div key={item.label} className="rounded-2xl border border-border p-4">
                <dt className="text-xs text-muted-foreground">{item.label}</dt>
                <dd className="text-2xl font-extrabold text-primary mt-1">{item.value}</dd>
              </div>
            ))}
          </dl>
          <p className="text-sm text-muted-foreground mb-12">{PROCEEDS_STATEMENT}</p>

          <h2 className="text-2xl font-bold mb-4">A Message from the President</h2>
          <blockquote className="space-y-4 text-lg leading-relaxed text-foreground mb-6">
            <p>I proudly served as an aircraft maintenance and crash recovery technician for 20 years. When a jet went down, I led the team that went out there. We had a great team &mdash; one that hoped we&rsquo;d never be needed. Nobody wants a situation like that to happen.</p>
            <p>Coming home, I saw veterans struggling with things that also shouldn&rsquo;t be happening. Basic things. Nobody was really focusing on something a lot of people take for granted &mdash; having clothing that fits. We know what we wear affects how we feel, and we saw a real opportunity to do more for our community than most.</p>
            <p>So we did something about it.</p>
            <p>It&rsquo;s not complicated. A veteran needs pants &mdash; we get them pants. We show up, share some stories, and hope those pants help spark that inner soldier or airman in them. After all, they gave everything. The least we can do is show up.</p>
          </blockquote>
          <p className="font-bold mb-1">Matthew Hummel</p>
          <p className="text-sm text-muted-foreground mb-12">President &middot; U.S. Air Force Veteran &middot; 20 Years of Service</p>

          <h2 className="text-2xl font-bold mb-6">Leadership</h2>
          <div className="flex flex-wrap justify-center gap-8 mb-12">
            {LEADERSHIP.map((member) => (
              <div key={member.name} className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)] text-center">
                <div
                  className={
                    member.imageFit === "contain"
                      ? "relative mx-auto mb-4 aspect-[4/5] w-36 overflow-hidden rounded-[5px] border-4 border-primary/20 bg-[#F7F4ED]"
                      : "relative mx-auto mb-4 flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-4 border-primary/20 bg-secondary text-secondary-foreground"
                  }
                >
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={member.imageAlt ?? member.name}
                      fill
                      sizes={member.imageFit === "contain" ? "144px" : "192px"}
                      className={member.imageFit === "contain" ? "object-contain" : "object-cover"}
                      style={
                        member.imageFit === "contain"
                          ? undefined
                          : { objectPosition: member.imagePosition ?? "50% 20%" }
                      }
                    />
                  ) : (
                    <span className="text-2xl font-bold tracking-wide" aria-hidden="true">
                      {member.initials}
                    </span>
                  )}
                </div>
                <p className="font-bold">{member.name}</p>
                <p className="text-xs text-primary font-semibold mb-2">{member.role}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{member.detail}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold mb-3">Contact</h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-3">
            {SITE_NAME}
            <br />
            {formatAddressLine()}
            <br />
            {ADDRESS.city}, {ADDRESS.regionName}
          </p>
          <p className="text-sm mb-1">
            <PhoneLink className="font-semibold text-primary" />
            <span className="text-muted-foreground"> · </span>
            <ContactEmail />
          </p>
          <PhoneNote className="text-sm text-muted-foreground mb-4" />
          <SocialLinks className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-8" />
          <p className="text-sm">
            <a href="/privacy" className="underline font-semibold">Privacy policy</a>
            <span className="text-muted-foreground"> · </span>
            <a href="/donation-policy" className="underline font-semibold">Donation & refund policy</a>
          </p>
        </div>
      </article>
      <NewsCoverage />
      <SponsorsSection />
    </InnerPage>
  );
}
