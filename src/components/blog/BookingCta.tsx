import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { useOpenWhatsapp } from "@/components/site/SiteLayout";
import { cn } from "@/lib/utils";

export const BOOKING_FORM_HREF = "/#book";

export function InlineBookingCta({ className }: { className?: string }) {
  return (
    <aside
      aria-label="Book a Yala safari"
      className={cn(
        "my-8 flex flex-col gap-4 rounded-xl border border-accent/40 bg-gold-soft p-5 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <div>
        <p className="font-display text-lg font-semibold text-primary">
          Ready to see a leopard in Yala?
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Choose a private or shared 4x4 jeep and send your booking request in under a minute.
        </p>
      </div>
      <Button asChild size="lg" className="shrink-0">
        <a href={BOOKING_FORM_HREF}>
          Book your Yala safari <ArrowRight className="h-4 w-4" aria-hidden />
        </a>
      </Button>
    </aside>
  );
}

export function SidebarBookingCta() {
  return (
    <div className="rounded-xl border border-accent/40 bg-card p-5 shadow-[var(--shadow-card)]">
      <p className="eyebrow">Direct local booking</p>
      <p className="mt-2 font-display text-xl font-semibold text-primary">Plan Your Yala Safari</p>
      <p className="mt-2 text-sm text-muted-foreground">
        Private half-day and full-day jeeps for up to six guests, or shared seats with free
        Tissamaharama pickup.
      </p>
      <Button asChild size="lg" className="mt-4 w-full">
        <a href={BOOKING_FORM_HREF}>
          Book your Yala safari <ArrowRight className="h-4 w-4" aria-hidden />
        </a>
      </Button>
    </div>
  );
}

export function ClosingBookingButtons({ postTitle }: { postTitle: string }) {
  const openWhatsapp = useOpenWhatsapp();
  const msg = `Hello Yala Park Safari,\nI just read "${postTitle}" and would like to book a Yala safari.`;
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <Button asChild size="lg">
        <a href={BOOKING_FORM_HREF}>
          Book your Yala safari <ArrowRight className="h-4 w-4" aria-hidden />
        </a>
      </Button>
      <Button variant="whatsapp" size="lg" onClick={() => openWhatsapp(msg, "content")}>
        <WhatsAppIcon className="h-5 w-5" /> Ask on WhatsApp
      </Button>
    </div>
  );
}

export function MobileStickyBookingBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-background/95 px-4 py-2.5 backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-xl items-center justify-between gap-3 pr-16">
        <div className="min-w-0">
          <p className="truncate text-xs font-bold uppercase tracking-wide text-accent">
            Yala Park Safari
          </p>
          <p className="truncate text-sm font-semibold text-primary">
            Private &amp; shared 4x4 jeeps
          </p>
        </div>
        <Button asChild size="sm" className="shrink-0">
          <a href={BOOKING_FORM_HREF}>Book Safari</a>
        </Button>
      </div>
    </div>
  );
}
