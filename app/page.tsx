import Image from "next/image";
import Link from "next/link";
import { HashRedirect } from "@/components/hash-redirect";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PhoneLink, PhoneNote } from "@/components/site-contact";
import {
  LEADERSHIP,
  MISSION_LINE,
  PROCEEDS_STATEMENT,
  STATES_SERVED,
} from "@/lib/site";

const STEPS = [
  { title: "Request Pants", text: "Fill out the request form." },
  { title: "We review your request", text: "Every request is reviewed by a person." },
  { title: "We follow up", text: "The team follows up with you." },
];

const ACTION_PHOTOS = [
  {
    src: "/images/hero-booth-event.jpg",
    alt: "One Leg B4 the Other team at their booth during a veterans event",
    position: "50% 40%",
    warm: false,
  },
  {
    src: "/images/booth-veterans-visit.jpg",
    alt: "Veterans visiting the One Leg B4 the Other booth",
    position: "58% 42%",
    warm: false,
  },
  {
    src: "/images/pants-delivery-june2026-2.jpg",
    alt: "A veteran holding a bag of new pants during the June 2026 delivery",
    position: "78% 42%",
    warm: true,
  },
  {
    src: "/images/pants-delivery-june2026-1.jpg",
    alt: "Pants delivery with One Leg B4 the Other in June 2026",
    position: "50% 40%",
    warm: true,
  },
  {
    src: "/images/sorting-pants.jpg",
    alt: "Sorting new pants for veterans",
    position: "50% 40%",
    warm: true,
  },
  {
    src: "/images/christmas-tree-donations.jpg",
    alt: "New pants ready to give to veterans",
    position: "50% 45%",
    warm: true,
  },
];

export default function HomePage() {
  return (
    <main className="bg-[#F7F4ED] text-[#171A1D]">
      <HashRedirect />
      <SiteHeader />

      <section className="border-b border-[#1C2E4A]/10">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-12 md:grid-cols-2 md:gap-14 md:px-8 md:py-16">
          <div>
            <h1 className="font-heading text-[40px] leading-[1.05] text-[#171A1D] md:text-[68px]">
              Served With Honor.
              <br />
              Dressed With Dignity.
            </h1>
            <p className="mt-6 text-lg font-semibold leading-relaxed md:text-xl">{MISSION_LINE}</p>
            <p className="mt-2 text-lg leading-relaxed text-[#3d4654]">You already paid for these.</p>
            <p className="mt-1 text-lg leading-relaxed text-[#3d4654]">Here, let us help.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/request" className="btn btn-primary">
                Request Pants
              </Link>
              <Link href="/donate" className="btn btn-outline">
                Donate
              </Link>
            </div>
          </div>
          <div className="relative aspect-[902/864] overflow-hidden rounded-[5px]">
            <Image
              src="/images/hero-door-delivery.jpg"
              alt="Volunteers delivering a bag of jeans to a veteran at his door"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 560px"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      <section className="border-b border-[#1C2E4A]/10 bg-[#F7F4ED]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 divide-x divide-y divide-[#1C2E4A]/15 md:grid-cols-4 md:divide-y-0">
          <p className="px-5 py-6 text-center text-sm font-semibold md:text-base">
            {STATES_SERVED} States and Counting
          </p>
          <p className="px-5 py-6 text-center text-sm font-semibold md:text-base">$0 Salaries, all volunteer</p>
          <p className="px-5 py-6 text-center text-sm font-semibold md:text-base">
            <Link href="/about" className="underline-offset-4 hover:underline">
              As Seen On KELOLAND News
            </Link>
          </p>
          <p className="px-5 py-6 text-center text-sm font-semibold md:text-base">501(c)(3)</p>
        </div>
      </section>

      <section className="py-16 md:py-28">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 md:grid-cols-2 md:px-8">
          <div>
            <h2 className="font-heading text-[36px] leading-tight md:text-[44px]">Are You a Veteran in Need?</h2>
            <p className="mt-5 text-lg font-semibold leading-relaxed text-[#171A1D]">Here, let us help.</p>
            <p className="mt-3 text-lg leading-relaxed text-[#3d4654]">
              If you&apos;re a veteran facing hardship, we&apos;ll ship pants to you at no charge. Know a vet who needs help? Fill this out on their behalf.
            </p>
            <ol className="mt-8 divide-y divide-[#1C2E4A]/15 border-y border-[#1C2E4A]/15">
              {STEPS.map((step, index) => (
                <li key={step.title} className="py-5">
                  <p className="text-sm font-semibold text-[#B22234]">Step {index + 1}</p>
                  <h3 className="mt-1 font-heading text-2xl">{step.title}</h3>
                  <p className="mt-1 text-base leading-relaxed text-[#3d4654]">{step.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-8">
              <Link href="/request" className="btn btn-primary">
                Request Pants
              </Link>
              <p className="mt-4 text-base">
                Call <PhoneLink className="font-semibold underline underline-offset-4" /> anytime.
              </p>
              <PhoneNote className="mt-1 text-sm text-[#3d4654]" />
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[5px]">
            <Image
              src="/images/sorting-pants.jpg"
              alt="New pants being sorted for a veteran request"
              fill
              sizes="(max-width: 768px) 100vw, 560px"
              className="photo-warm object-cover"
            />
          </div>
        </div>
      </section>

      <section id="story" className="bg-[#efeae0] py-16 md:py-28">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 md:grid-cols-2 md:px-8">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[5px]">
            <Image
              src="/images/joseph-christmas-sponsor.jpg"
              alt="Joseph Powell, founder of One Leg B4 the Other, with pants donated for veterans in Sioux Falls"
              fill
              sizes="(max-width: 768px) 100vw, 560px"
              className="photo-warm object-cover object-center"
            />
          </div>
          <div>
            <h2 className="font-heading text-[36px] leading-tight md:text-[44px]">A prayer. An epiphany. A movement.</h2>
            <p className="mt-5 text-lg leading-relaxed text-[#3d4654]">
              Joseph Powell comes from a family of veterans. His brother served. His grandfather served. When he asked God what to do with his life, the answer came the next morning while getting dressed.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-[#3d4654]">
              <strong className="text-[#171A1D]">Give pants to homeless and disabled veterans.</strong> That simple. Each pair brand new, dignified, and delivered with genuine respect.
            </p>
            <blockquote className="mt-8 border-l-2 border-[#B22234] pl-5">
              <p className="font-heading text-2xl leading-snug">
                It&apos;s not complicated. A veteran needs pants — we get them pants.
              </p>
              <footer className="mt-3 text-sm text-[#3d4654]">Matthew Hummel, President</footer>
            </blockquote>
            <Link href="/about" className="mt-6 inline-block text-base font-semibold text-[#1C2E4A] underline underline-offset-4">
              Read the full story
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-28">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <h2 className="font-heading text-[36px] leading-tight md:text-[44px]">Mission in Action</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {ACTION_PHOTOS.map((photo) => (
              <div key={photo.src} className="relative aspect-[4/5] overflow-hidden rounded-[5px]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                  className={`${photo.warm ? "photo-warm " : ""}object-cover`}
                  style={{ objectPosition: photo.position }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="team" className="border-y border-[#1C2E4A]/10 bg-white py-16 md:py-28">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <h2 className="font-heading text-[36px] leading-tight md:text-[44px]">Meet the Team</h2>
          <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-5">
            {LEADERSHIP.map((member) => (
              <article key={member.name} className="text-center">
                <div className="relative mx-auto aspect-[4/5] w-full max-w-[200px] overflow-hidden rounded-[5px] bg-[#F7F4ED]">
                  {member.image && (
                    <Image
                      src={member.image}
                      alt={member.imageAlt ?? member.name}
                      fill
                      sizes="200px"
                      className="object-cover"
                      style={{ objectPosition: member.imagePosition ?? "50% 20%" }}
                    />
                  )}
                </div>
                <h3 className="mt-4 font-heading text-xl">{member.name}</h3>
                <p className="mt-1 text-sm text-[#3d4654]">{member.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#1C2E4A] py-16 text-[#F7F4ED] md:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-5 md:grid-cols-2 md:px-8">
          <div>
            <h2 className="font-heading text-[36px] leading-tight md:text-[44px]">
              They Came Home. We Make Sure They Feel Like It.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-[#F7F4ED]/85">
              They gave their time, their health, their years. We show up so they come home to dignity.
            </p>
          </div>
          <div>
            <p className="font-heading text-3xl">$0 Salaries, all volunteer</p>
            <p className="mt-3 text-lg leading-relaxed text-[#F7F4ED]/85">{PROCEEDS_STATEMENT}</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link href="/donate" className="btn bg-[#F7F4ED] text-[#1C2E4A] hover:bg-white">
                Donate
              </Link>
              <Link href="/about" className="text-base font-semibold text-[#F7F4ED] underline underline-offset-4">
                Accountability
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 md:grid-cols-[280px_1fr] md:px-8">
          <div className="relative aspect-square overflow-hidden rounded-[5px] bg-white">
            <Image
              src="/shirt-front-mockup.jpg"
              alt="Issued With Honor T-shirt"
              fill
              sizes="280px"
              className="object-contain"
            />
          </div>
          <div>
            <h2 className="font-heading text-[36px] leading-tight md:text-[44px]">Wear the Mission</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#3d4654]">
              Every shirt sold helps provide pants.
            </p>
            <Link href="/shop" className="btn btn-primary mt-8">
              Shop
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
