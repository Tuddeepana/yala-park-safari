import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Users, Tag, MessageCircle, MapPin, Check, Phone, Mail, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BookingForm } from "@/components/site/BookingForm";
import { BlogCard } from "@/components/blog/BlogCard";
import { SiteLayout, useOpenWhatsapp } from "@/components/site/SiteLayout";
import { allBlogPosts } from "@/lib/blog";
import { defaultPackage, safaris, type SafariId } from "@/data/safaris";
import {
  formatLkr,
  formatLkrUsd,
  JEEP_CAPACITY,
  JEEP_CAPACITY_WORDS,
  standard,
  fullDay,
  privatePackages,
  vehicles,
  type VehicleType,
  type PackageKey,
} from "@/data/offers";
import { bookingSearch, pickupLabel } from "@/lib/booking-links";
import { safariPagePath } from "@/data/pages/registry";
import { media, jeepTypes, guestPhotos } from "@/data/media";
import {
  about,
  aboutHighlights,
  parkAtAGlance,
  priceSummaryRows,
  pickupLocations,
  benefits,
  reviews,
  faqs,
} from "@/data/content";
import { siteConfig } from "@/data/site-config";
import { allHomepageSchemas } from "@/data/seo-schemas";
import { pageHead } from "@/lib/seo";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

export const HOME_TITLE = "Yala Safari Sri Lanka | Private & Shared Jeep Safari Tours";
/** USD equivalent appears automatically once siteConfig.fx.lkrPerUsd is set. */
export const HOME_DESC = `Book a Yala safari in Sri Lanka with a local team. Private jeeps from ${formatLkrUsd(standard.rates.luxury)} for up to ${JEEP_CAPACITY_WORDS} guests, shared seats and hotel pickup.`;

export const Route = createFileRoute("/")({
  validateSearch: bookingSearch,
  head: () =>
    pageHead({
      title: HOME_TITLE,
      description: HOME_DESC,
      path: "/",
      schemas: allHomepageSchemas(HOME_TITLE, HOME_DESC, faqs),
    }),
  component: Index,
});

const icons = { users: Users, tag: Tag, message: MessageCircle, map: MapPin };
const show = <T extends { sample: boolean }>(xs: T[]) =>
  xs.filter((x) => siteConfig.demoMode || !x.sample);

function HomeBody() {
  const { safari, pickup } = Route.useSearch();
  const [selected, setSelected] = useState<PackageKey>(defaultPackage[safari ?? "half-day"]);
  const openWhatsapp = useOpenWhatsapp();
  const [vehicle, setVehicle] = useState<VehicleType>("luxury");

  const choose = (id: SafariId) => {
    setSelected(defaultPackage[id]);
    const el = document.getElementById("book");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => el?.focus({ preventScroll: true }), 400);
  };

  /** Jeep card button: preselect that jeep (and a private trip, since shared seats have no jeep choice). */
  const chooseJeep = (v: VehicleType) => {
    setVehicle(v);
    if (!(selected in privatePackages)) {
      choose("half-day");
      return;
    }
    const el = document.getElementById("book");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => el?.focus({ preventScroll: true }), 400);
  };

  const vReviews = show(reviews);
  const vGuests = show(guestPhotos);

  return (
    <>
      {/* Hero */}
      <section id="home" className="relative isolate">
        <img
          src={media.hero.src}
          srcSet={media.hero.srcSet}
          sizes="100vw"
          alt={media.hero.alt}
          title={media.hero.title}
          width={media.hero.width}
          height={media.hero.height}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-overlay" />
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 lg:grid-cols-[1fr_520px] lg:py-20">
          <div className="text-primary-foreground">
            <p className="eyebrow">Yala Safari Tours</p>
            <h1 className="mt-3 text-4xl leading-tight text-primary-foreground sm:text-5xl lg:text-6xl">
              Yala Safari Tours in Sri Lanka: Private &amp; Shared Jeeps
            </h1>
            <p className="mt-4 max-w-lg text-lg text-primary-foreground/90">
              Book a Yala safari with our local driver and tracker team. Choose a private jeep or a
              shared seat for a morning, afternoon or full day in Yala National Park, Sri Lanka, and
              we’ll confirm pickup from your hotel.
            </p>
            <div className="mt-6 hidden flex-wrap gap-3 sm:flex">
              <Button asChild variant="heroOutline" size="lg">
                <a href="#services">Compare Yala Safari Packages</a>
              </Button>
              <Button asChild variant="heroOutline" size="lg">
                <a href="/yala-safari-price">Safari Price Guide</a>
              </Button>
            </div>
          </div>
          <BookingForm
            selected={selected}
            onSelect={setSelected}
            initialPickup={pickupLabel(pickup)}
            vehicle={vehicle}
            onVehicleChange={setVehicle}
          />
        </div>
      </section>

      {/* Experiences */}
      <section id="services" className="mx-auto max-w-6xl px-4 py-20">
        <p className="eyebrow">Private &amp; shared jeep tours</p>
        <h2 className="mt-2 text-3xl sm:text-4xl">Yala Safari Tour Packages &amp; Prices</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Compare a full day in Yala with morning and afternoon options. Times run from local pickup
          to return and include the stop for park entry.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {safaris.map((s) => (
            <article
              key={s.id}
              className="flex flex-col overflow-hidden rounded-xl bg-card shadow-[var(--shadow-card)]"
            >
              <img
                src={s.image.src}
                srcSet={s.image.srcSet}
                sizes="(min-width: 1152px) 358px, (min-width: 768px) calc((100vw - 80px) / 3), calc(100vw - 32px)"
                alt={s.image.alt}
                title={s.image.title}
                width={s.image.width ?? 1200}
                height={s.image.height ?? 912}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="demo-badge self-start">{s.type}</span>
                  <span className="text-xs font-semibold text-muted-foreground">
                    ⏱️ {s.durationLabel}
                  </span>
                </div>
                <h3 className="mt-3 text-2xl">
                  <a href={safariPagePath[s.id]} className="hover:text-accent">
                    {s.name}
                  </a>
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.description}</p>

                <div className="mt-4 rounded-lg border border-border/70 bg-muted/50 p-3.5">
                  <div className="flex flex-wrap items-baseline gap-1.5">
                    <span className="text-xs font-bold uppercase text-muted-foreground">From</span>
                    <span className="font-display text-2xl font-bold text-primary">
                      {formatLkr(s.price)}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      / {s.basis === "per-jeep" ? "jeep" : "seat"}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center justify-between gap-1 text-xs text-muted-foreground">
                    <span>
                      {s.basis === "per-person" ? "Seat advance" : "Jeep hire"} · park entry extra
                    </span>
                    <span>{s.timingLabel}</span>
                  </div>
                </div>

                <ul className="mt-4 space-y-1.5 text-sm">
                  {s.inclusions.map((i) => (
                    <li key={i} className="flex gap-2">
                      <Check className="h-4 w-4 shrink-0 text-accent" />
                      {i}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-col gap-2">
                  <Button className="w-full" onClick={() => choose(s.id)}>
                    Select This Safari
                  </Button>
                  <a
                    href={safariPagePath[s.id]}
                    className="inline-flex items-center justify-center gap-1 py-1 text-xs font-semibold text-primary hover:text-accent"
                  >
                    Full itinerary &amp; pricing details{" "}
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-card">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-2">
          <img
            src={media.about.src}
            srcSet={media.about.srcSet}
            sizes="(min-width: 1152px) 540px, (min-width: 768px) calc(50vw - 36px), calc(100vw - 32px)"
            alt={media.about.alt}
            title={media.about.title}
            width={media.about.width}
            height={media.about.height}
            loading="lazy"
            decoding="async"
            className="w-full rounded-xl object-cover"
          />
          <div>
            <p className="eyebrow">About Yala Park Safari</p>
            <h2 className="mt-2 text-3xl sm:text-4xl">Meet Your Local Safari Team</h2>
            <p className="mt-4 leading-relaxed">{about}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {aboutHighlights.map((h) => (
                <li key={h} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href="#book">Plan Your Safari</a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="/about">Meet Our Local Team</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Yala National Park at a Glance */}
      <section id="yala-park" className="mx-auto max-w-6xl px-4 py-20">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <p className="eyebrow">Destination overview</p>
            <h2 className="mt-2 text-3xl sm:text-4xl">Yala National Park Sri Lanka at a Glance</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{parkAtAGlance.intro}</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Palatupana is a convenient entrance from Tissamaharama and Kirinda. If you’re staying
              near Kataragama, ask about Katagamuwa. Confirm the entrance and open routes for your
              travel date with your driver.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild variant="outline">
                <a href="/yala-national-park">Read Complete Yala National Park Guide</a>
              </Button>
              <Button asChild variant="outline">
                <a href="/leopard-safari-sri-lanka">Leopard Safari Sri Lanka Tips</a>
              </Button>
              <Button asChild variant="outline">
                <a href="/best-time-to-visit-yala">Best Time to Visit Yala</a>
              </Button>
            </div>
          </div>
          <dl className="grid gap-4 self-start rounded-xl border border-border bg-card p-6 sm:grid-cols-2 lg:grid-cols-1">
            {parkAtAGlance.stats.map((st) => (
              <div
                key={st.label}
                className="border-b border-border/60 pb-3 last:border-0 last:pb-0"
              >
                <dt className="text-xs font-bold uppercase tracking-wide text-accent">
                  {st.label}
                </dt>
                <dd className="mt-1 font-medium text-primary">{st.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Price & Park Entry Fees Table */}
      <section id="prices" className="bg-card">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <p className="eyebrow">Jeep and seat prices</p>
          <h2 className="mt-2 text-3xl sm:text-4xl">Yala Safari Price &amp; Park Entry Fees</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Compare private 4x4 jeep hire rates (covering up to {JEEP_CAPACITY} guests per jeep) and
            per-person shared safari rates. Official DWC park entrance tickets are paid at the gate
            or included in our EUR shared plan.
          </p>
          <div className="mt-8 overflow-x-auto rounded-xl border border-border bg-background">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="px-4 py-3 font-semibold text-primary">
                    Safari Package
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold text-primary">
                    Schedule
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold text-primary">
                    Luxury Jeep / Seat advance
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold text-primary">
                    Super Luxury / Seat with entry
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold text-primary">
                    Park Entry Ticket
                  </th>
                </tr>
              </thead>
              <tbody>
                {priceSummaryRows.map((row) => (
                  <tr key={row.package} className="border-b border-border/70 last:border-0">
                    <th scope="row" className="px-4 py-3 font-medium">
                      <a
                        href={row.url}
                        className="text-primary underline decoration-accent/60 underline-offset-2 hover:text-accent"
                      >
                        {row.package}
                      </a>
                    </th>
                    <td className="px-4 py-3 text-muted-foreground">{row.timing}</td>
                    <td className="px-4 py-3 font-semibold text-primary">{row.luxuryPrice}</td>
                    <td className="px-4 py-3 font-semibold text-primary">{row.superLuxuryPrice}</td>
                    <td className="px-4 py-3 text-muted-foreground">{row.ticketNote}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
            <span>See how group size, park entry and optional meals affect your budget.</span>
            <a
              href="/yala-safari-price"
              className="inline-flex items-center gap-1 font-semibold text-primary hover:text-accent"
            >
              See full Yala safari price breakdown <ChevronRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <p className="eyebrow">Why choose us</p>
        <h2 className="mt-2 text-3xl sm:text-4xl">Why Book Your Yala Safari With Us</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => {
            const I = icons[b.icon];
            return (
              <div key={b.title} className="rounded-xl border border-border bg-card p-6">
                <I className="h-7 w-7 text-accent" aria-hidden />
                <h3 className="mt-4 text-xl">{b.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{b.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Real guests (trust) */}
      <section id="our-guests" className="bg-card">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-2">
          <figure>
            <img
              src={media.guestsAtEntrance.src}
              srcSet={media.guestsAtEntrance.srcSet}
              sizes="(min-width: 1152px) 540px, (min-width: 768px) calc(50vw - 36px), calc(100vw - 32px)"
              alt={media.guestsAtEntrance.alt}
              title={media.guestsAtEntrance.title}
              width={media.guestsAtEntrance.width}
              height={media.guestsAtEntrance.height}
              loading="lazy"
              decoding="async"
              className="w-full rounded-xl object-cover shadow-[var(--shadow-card)]"
            />
            <figcaption className="mt-2 text-sm text-muted-foreground">
              Our guests at the Yala National Park entrance before a private half-day safari.
            </figcaption>
          </figure>
          <div>
            <p className="eyebrow">Real guests, real safaris</p>
            <h2 className="mt-2 text-3xl sm:text-4xl">
              Travellers Who Booked Their Yala Safari With Us
            </h2>
            <p className="mt-4 leading-relaxed">
              Every safari starts the same way: pickup from your hotel, a welcome at the park gate
              and a jeep for your group with a local driver who knows Yala. Book directly with our
              team on WhatsApp, with no agency in between.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href="#book">Book Your Safari</a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="/yala-safari-tours/half-day">Private Half-Day Safari</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Hotel Pickup Locations */}
      <section id="pickup" className="bg-card">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <p className="eyebrow">Door-to-park transfers</p>
          <h2 className="mt-2 text-3xl sm:text-4xl">Hotel Pickup for Yala Safari Tours</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Hotel pickup is included in Tissamaharama, Kirinda, Debarawewa and Yoda Wewa. Ask for a
            quote for your hotel in Kataragama, on the south coast or in the hill country.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pickupLocations.map((loc) => (
              <a
                key={loc.town}
                href={loc.url}
                className="group flex flex-col justify-between rounded-xl border border-border bg-background p-5 transition-colors hover:border-accent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg group-hover:text-accent">{loc.town}</h3>
                    <ChevronRight className="h-4 w-4 text-accent" aria-hidden />
                  </div>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-accent">
                    {loc.driveTime}
                  </p>
                  <p className="mt-1.5 text-sm text-muted-foreground">{loc.transferCost}</p>
                </div>
              </a>
            ))}
            <a
              href="/yala-safari-pickup"
              className="flex flex-col justify-center rounded-xl border border-dashed border-accent/60 bg-gold-soft p-5 text-sm font-semibold text-primary hover:border-accent"
            >
              <span>View all pickup zones &amp; travel times →</span>
              <span className="mt-1 text-xs font-normal text-muted-foreground">
                Includes Ella, Galle, Weligama &amp; Hambantota routes
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Jeeps: compare the two private jeep types */}
      <section id="jeeps" className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <p className="eyebrow">Safari jeeps</p>
          <h2 className="mt-2 text-3xl text-primary-foreground sm:text-4xl">
            Luxury vs Super Luxury Safari Jeep
          </h2>
          <p className="mt-3 max-w-2xl text-primary-foreground/80">
            These are our real jeeps. Both are private to your group, seat up to {JEEP_CAPACITY}{" "}
            guests and come with a local driver, tracker service and fuel. Choose the one that suits
            your comfort and budget.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {jeepTypes.map((j) => {
              const active = vehicle === j.id;
              return (
                <article
                  key={j.id}
                  className={`flex flex-col overflow-hidden rounded-2xl bg-card text-card-foreground shadow-[var(--shadow-card)] ${active ? "ring-2 ring-accent" : ""}`}
                >
                  <div className="relative">
                    <img
                      src={j.image.src}
                      srcSet={j.image.srcSet}
                      sizes="(min-width: 1152px) 552px, (min-width: 768px) calc(50vw - 28px), calc(100vw - 32px)"
                      alt={j.image.alt}
                      title={j.image.title}
                      width={j.image.width}
                      height={j.image.height}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[6/5] w-full object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">
                      {j.id === "luxury" ? "Best value" : "Most comfort"}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-2xl text-primary">{vehicles[j.id]}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{j.model}</p>
                    <ul className="mt-4 space-y-2 text-sm">
                      {j.features.map((f) => (
                        <li key={f} className="flex gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <dl className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-muted/60 p-4 text-sm">
                      <div>
                        <dt className="text-muted-foreground">Half day from</dt>
                        <dd className="font-bold text-primary">
                          {formatLkr(standard.rates[j.id])}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-muted-foreground">Full day</dt>
                        <dd className="font-bold text-primary">{formatLkr(fullDay.rates[j.id])}</dd>
                      </div>
                    </dl>
                    <p className="mt-2 text-xs text-muted-foreground">
                      Per jeep, up to {JEEP_CAPACITY} guests. Park entry extra.
                    </p>
                    <Button
                      size="lg"
                      className="mt-5 w-full"
                      variant={active ? "default" : "outline"}
                      onClick={() => chooseJeep(j.id)}
                    >
                      {active ? "Selected · continue booking" : `Choose ${vehicles[j.id]}`}
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reviews + gallery */}
      {(vReviews.length > 0 || vGuests.length > 0) && (
        <section className="mx-auto max-w-6xl px-4 py-20">
          {vReviews.length > 0 && (
            <>
              <p className="eyebrow">Guest reviews</p>
              <h2 className="mt-2 text-3xl sm:text-4xl">What Our Guests Say</h2>
              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {vReviews.map((r) => (
                  <figure
                    key={r.name}
                    className="rounded-xl bg-card p-6 shadow-[var(--shadow-card)]"
                  >
                    {r.sample && <span className="demo-badge">Sample testimonial</span>}
                    <blockquote className="mt-3 font-display text-lg text-primary">
                      “{r.text}”
                    </blockquote>
                    <figcaption className="mt-4 text-sm text-muted-foreground">
                      {r.name} · {r.from}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </>
          )}
          {vGuests.length > 0 && (
            <>
              <h2 className="mt-20 text-3xl sm:text-4xl">Safari Moments With Our Guests</h2>
              {siteConfig.demoMode && (
                <p className="mt-2 text-sm text-muted-foreground">
                  Demo images — to be replaced with consented guest photos.
                </p>
              )}
              <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
                {vGuests.map((g, i) => (
                  <div key={i} className="relative overflow-hidden rounded-lg">
                    <img
                      src={g.src}
                      alt={g.alt}
                      width={1200}
                      height={912}
                      loading="lazy"
                      className="aspect-square w-full object-cover"
                    />
                    {siteConfig.demoMode && g.sample && (
                      <span className="demo-badge absolute left-2 top-2">Demo</span>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      )}

      {/* Blog */}
      {allBlogPosts.length > 0 && (
        <section id="blog" className="mx-auto max-w-6xl px-4 py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Safari blog &amp; park guides</p>
              <h2 className="mt-2 text-3xl sm:text-4xl">From Our Yala Safari Blog</h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                Practical Sri Lanka safari guides and national park comparisons written by our local
                Tissamaharama team.
              </p>
            </div>
            <a
              href="/blog"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-accent"
            >
              View all safari guides <ChevronRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {allBlogPosts.slice(0, 3).map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* FAQ */}
      <section id="faq" className="bg-card">
        <div className="mx-auto max-w-3xl px-4 py-20">
          <p className="eyebrow">FAQ</p>
          <h2 className="mt-2 text-3xl sm:text-4xl">Yala Safari FAQs</h2>
          <Accordion type="single" collapsible className="mt-8">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`f${i}`}>
                <AccordionTrigger className="text-left text-base font-semibold">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent forceMount className="text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-6xl px-4 py-20">
        <div className="rounded-2xl bg-gold-soft p-8 sm:p-12">
          <p className="eyebrow">Contact us</p>
          <h2 className="mt-2 text-3xl sm:text-4xl">Talk to {siteConfig.name}</h2>
          <p className="mt-3 max-w-xl">
            Ask us about Yala safari tours, timings, hotel pickup, or group bookings larger than{" "}
            {JEEP_CAPACITY} guests.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="whatsapp" size="lg" onClick={() => openWhatsapp()}>
              <WhatsAppIcon className="h-5 w-5" /> Message us on WhatsApp
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="/contact">Contact &amp; Location Details</a>
            </Button>
          </div>
          <ul className="mt-6 space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-accent" />
              {siteConfig.location}
            </li>
            {siteConfig.phone ? (
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-accent" />
                <a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a>
              </li>
            ) : (
              siteConfig.demoMode && (
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  Phone number to be added
                </li>
              )
            )}
            {siteConfig.email ? (
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-accent" />
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </li>
            ) : (
              siteConfig.demoMode && (
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  Email to be added
                </li>
              )
            )}
          </ul>
        </div>
      </section>
    </>
  );
}

function Index() {
  return (
    <SiteLayout quoteHref="#book">
      <HomeBody />
    </SiteLayout>
  );
}
