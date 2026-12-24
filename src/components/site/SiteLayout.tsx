import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { Menu, X, MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EnquiryPreview } from "@/components/site/BookingForm";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { media } from "@/data/media";
import { siteConfig, whatsappReady, whatsappUrl } from "@/data/site-config";
import { openEnquiry, trackWhatsappClick, type WhatsappSource } from "@/lib/whatsapp";
import { pagesInGroup } from "@/data/pages/registry";

export const GENERAL_MSG =
  "Hello Yala Park Safari,\nI would like to ask about your Yala safari tours.";

const WhatsAppCtx = createContext<(msg?: string, source?: WhatsappSource) => void>(() => {});
/** Opens WhatsApp with a prefilled message (or the copy-preview dialog when no number is configured). */
export const useOpenWhatsapp = () => useContext(WhatsAppCtx);

export const mainNav = [
  { href: "/yala-safari-tours", label: "Safari Tours" },
  { href: "/yala-safari-price", label: "Prices" },
  { href: "/yala-national-park", label: "Yala Guide" },
  { href: "/yala-safari-pickup", label: "Hotel Pickup" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const footerGroups = [
  { title: "Yala Safari Tours", pages: pagesInGroup("tours") },
  { title: "Plan Your Visit", pages: pagesInGroup("plan") },
  { title: "Safari Guides", pages: pagesInGroup("guides") },
  { title: "Pickup Locations", pages: pagesInGroup("pickup") },
  { title: "Company", pages: pagesInGroup("company") },
];

export function WhatsAppContact({ source }: { source: "footer" | "contact" }) {
  if (!whatsappReady()) return null;
  return (
    <a
      className="inline-flex items-center gap-2 underline underline-offset-4"
      href={whatsappUrl(GENERAL_MSG)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsappClick({ source })}
    >
      <WhatsAppIcon className="h-4 w-4" />
      WhatsApp +{siteConfig.whatsappNumber}
    </a>
  );
}

export function SiteLayout({
  children,
  quoteHref = "/#book",
}: {
  children: ReactNode;
  quoteHref?: string;
}) {
  const [menu, setMenu] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Close the mobile menu with Escape and return focus to its toggle.
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenu(false);
      document.getElementById("mobile-nav-toggle")?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menu]);

  const [formVisible, setFormVisible] = useState(false);
  useEffect(() => {
    const form = document.getElementById("book");
    if (!form || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setFormVisible(!!entry?.isIntersecting));
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  const openWhatsapp = useCallback(
    (msg: string = GENERAL_MSG, source: WhatsappSource = "homepage") => {
      if (whatsappReady()) openEnquiry(msg, { source });
      else {
        setCopied(false);
        setPreview(msg);
      }
    },
    [],
  );

  return (
    <WhatsAppCtx.Provider value={openWhatsapp}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:bg-card focus:p-2"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <a
            href="/"
            className="flex items-center gap-2"
            aria-label="Yala Park Safari – Yala safari tours home"
          >
            <img
              src={media.logo.src}
              alt={media.logo.alt}
              width={40}
              height={40}
              className="h-10 w-10"
            />
            <span className="font-display text-lg font-semibold text-primary">
              {siteConfig.name}
            </span>
          </a>
          <nav aria-label="Main" className="hidden items-center gap-5 lg:flex">
            {mainNav.map((n) => (
              <a key={n.href} href={n.href} className="text-sm font-medium hover:text-accent">
                {n.label}
              </a>
            ))}
            <Button asChild>
              <a href={quoteHref}>Get a Quote</a>
            </Button>
          </nav>
          <button
            id="mobile-nav-toggle"
            type="button"
            className="flex h-11 w-11 items-center justify-center lg:hidden"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            aria-controls="mobile-nav"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
        {menu && (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="border-t border-border bg-background px-4 pb-4 lg:hidden"
          >
            {mainNav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setMenu(false)}
                className="block py-3 font-medium"
              >
                {n.label}
              </a>
            ))}
            <Button asChild className="mt-2 w-full">
              <a href={quoteHref} onClick={() => setMenu(false)}>
                Get a Quote
              </a>
            </Button>
          </nav>
        )}
      </header>

      <main id="main">{children}</main>

      <footer className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-7">
          <div className="sm:col-span-2">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-primary-foreground p-1">
                <img
                  src={media.logo.src}
                  alt={media.logo.alt}
                  width={48}
                  height={48}
                  loading="lazy"
                  className="h-12 w-12"
                />
              </span>
              <span className="font-display text-xl">{siteConfig.name}</span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-primary-foreground/80">
              Yala safari tours in Sri Lanka – private full-day and half-day jeep safaris and shared
              safaris in Yala National Park, with hotel pickup from Tissamaharama, Kirinda and
              Kataragama.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" aria-hidden />
                {siteConfig.location}
              </li>
              {whatsappReady() && (
                <li>
                  <WhatsAppContact source="footer" />
                </li>
              )}
              {siteConfig.phone && (
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4" aria-hidden />
                  <a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a>
                </li>
              )}
              {siteConfig.email && (
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4" aria-hidden />
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                </li>
              )}
            </ul>
          </div>
          {footerGroups.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <p className="font-display text-lg text-primary-foreground">{g.title}</p>
              <ul className="mt-3 space-y-2 text-sm">
                {g.pages.map((p) => (
                  <li key={p.path}>
                    <a href={p.path} className="text-primary-foreground/85 hover:text-accent">
                      {p.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="border-t border-primary-foreground/15 px-4 py-5 text-center text-xs text-primary-foreground/70">
          © {new Date().getFullYear()} {siteConfig.name} · Independent Yala safari tour operator,
          Sri Lanka
          {siteConfig.sltdaLicence && ` · SLTDA Reg. ${siteConfig.sltdaLicence}`}
        </p>
      </footer>

      {!formVisible && (
        <button
          onClick={() => openWhatsapp(undefined, "floating")}
          aria-label="Chat with Yala Park Safari on WhatsApp"
          className="fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-primary-foreground shadow-[var(--shadow-card)] transition-transform hover:scale-110 active:scale-95"
        >
          <WhatsAppIcon className="h-7 w-7" />
        </button>
      )}
      <EnquiryPreview
        message={preview}
        onClose={() => setPreview(null)}
        copied={copied}
        setCopied={setCopied}
      />
    </WhatsAppCtx.Provider>
  );
}
