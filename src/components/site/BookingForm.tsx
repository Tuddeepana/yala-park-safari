import { useEffect, useState, type ReactNode } from "react";
import { Copy, Check, Users, Calendar as CalendarIcon, Info } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  formatLkr,
  JEEP_CAPACITY,
  MAX_ENQUIRY_GUESTS,
  packages,
  privatePackages,
  sharedPackages,
  sharedMorning,
  standardSessions,
  vehicles,
  type PackageKey,
  type VehicleType,
} from "@/data/offers";
import { siteConfig, whatsappReady } from "@/data/site-config";
import { jeepTypes } from "@/data/media";
import { calculateQuote, enquiryMessage, validGuestCount } from "@/lib/quote";
import { openEnquiry } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

function Choice({
  selected,
  onChoose,
  children,
}: {
  selected: boolean;
  onChoose: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onChoose}
      className={cn(
        "relative min-w-0 rounded-xl border p-2.5 text-left text-xs leading-relaxed transition-colors focus-visible:outline-2 focus-visible:outline-primary",
        selected
          ? "border-accent bg-gold-soft text-primary ring-2 ring-accent"
          : "border-border bg-card hover:border-accent/60",
      )}
    >
      {selected && (
        <Check
          aria-hidden
          className="absolute -right-1 -top-1 size-4 rounded-full bg-primary p-0.5 text-primary-foreground"
        />
      )}
      {children}
    </button>
  );
}

const legend = "mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground";
const options = "grid grid-cols-1 gap-2 min-[360px]:grid-cols-2";

const todayInColombo = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: siteConfig.timezone }).format(new Date());

const fmtDate = (d: string) =>
  d
    ? new Date(d + "T00:00:00").toLocaleDateString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "—";

type Errors = Partial<Record<"date" | "guests" | "name", string>>;

export function BookingForm({
  selected: packageKey,
  onSelect,
  initialPickup = "",
  vehicle: vehicleProp,
  onVehicleChange,
}: {
  selected: PackageKey;
  onSelect: (id: PackageKey) => void;
  initialPickup?: string;
  /** Controlled jeep type, e.g. preselected from the jeep cards on the homepage. */
  vehicle?: VehicleType;
  onVehicleChange?: (v: VehicleType) => void;
}) {
  const [ownVehicle, setOwnVehicle] = useState<VehicleType>("luxury");
  const vehicle = vehicleProp ?? ownVehicle;
  const setVehicle = (v: VehicleType) => {
    setOwnVehicle(v);
    onVehicleChange?.(v);
  };
  // Meals are opt-in so the first quote matches the advertised "From" jeep price.
  const [privateMeals, setPrivateMeals] = useState(false);
  const [sharedMeals, setSharedMeals] = useState(false);
  const [sharedPayment, setSharedPayment] = useState<"eur" | "lkr">("eur");
  const [session, setSession] = useState<keyof typeof standardSessions>("Morning");

  const [minDate, setMinDate] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");
  const [pickup, setPickup] = useState(initialPickup);
  const [errors, setErrors] = useState<Errors>({});
  const [preview, setPreview] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMinDate(todayInColombo());
  }, []);

  const pkg = packages[packageKey];
  const shared = "advanceLkr" in pkg;
  const meals = shared ? sharedMeals : privateMeals;
  // The standard half-day adds a morning/afternoon step, so later private steps shift by one.
  const sessionStep = packageKey === "half-day-5h" ? 1 : 0;
  const quote = calculateQuote({ packageKey, vehicle, session, sharedPayment, guests, meals });

  // Clear a field's error as soon as the user edits it, instead of waiting for the next submit.
  const clearError = (k: keyof Errors) =>
    setErrors((prev) => {
      if (!prev[k]) return prev;
      const next = { ...prev };
      delete next[k];
      return next;
    });

  function validate(): Errors {
    const e: Errors = {};
    const min = todayInColombo();
    if (!date) e.date = "Please choose a safari date.";
    else if (date < min) e.date = "Please choose today or a future date.";
    if (!validGuestCount(guests)) e.guests = "Please select a valid guest count.";
    if (!name.trim()) e.name = "Please enter your name.";
    else if (name.trim().length > 80) e.name = "Name is too long.";
    return e;
  }

  function submit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(`bf-${first}`)?.focus();
      return;
    }
    const message = enquiryMessage(quote, { date: fmtDate(date), name, pickup });
    if (whatsappReady()) {
      openEnquiry(message, { source: "form", packageKey });
    } else {
      setCopied(false);
      setPreview(message);
    }
  }

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`bf-${k}-err`} className="mt-1 text-xs font-semibold text-destructive">
        {errors[k]}
      </p>
    ) : null;

  const fieldClass =
    "w-full rounded-lg border border-input bg-card px-3.5 h-11 text-sm text-foreground transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-accent";

  return (
    <div
      id="book"
      tabIndex={-1}
      className="min-w-0 scroll-mt-20 rounded-2xl border border-border/80 bg-card p-5 text-card-foreground shadow-[var(--shadow-card)] sm:p-6"
    >
      <div className="mb-4 border-b border-border/60 pb-3.5">
        <span className="eyebrow block">Safari enquiry</span>
        <h2 className="text-xl font-bold tracking-tight text-primary sm:text-2xl">
          Choose Your Safari Package
        </h2>
      </div>

      <form onSubmit={submit} noValidate className="space-y-4">
        <fieldset className="min-w-0">
          <legend className={legend}>1. Select a package</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {Object.values(privatePackages).map((p) => (
              <Choice key={p.id} selected={packageKey === p.id} onChoose={() => onSelect(p.id)}>
                <strong className="block">{p.short}</strong>
                <span className="block">{p.duration}</span>
                <span className="mt-1 block border-t pt-1">
                  From {formatLkr(p.rates.luxury)} per jeep
                </span>
              </Choice>
            ))}
            <Choice selected={shared} onChoose={() => onSelect(shared ? pkg.id : "shared")}>
              <strong className="block">Shared jeep</strong>
              Morning or full day
              <span className="mt-1 block border-t pt-1">
                From €{sharedMorning.withTicketEur} with entry
              </span>
            </Choice>
          </div>
        </fieldset>

        {shared ? (
          <>
            <fieldset className="min-w-0">
              <legend className={legend}>2. Choose a shared departure</legend>
              <div className={options}>
                {Object.values(sharedPackages).map((p) => (
                  <Choice key={p.id} selected={packageKey === p.id} onChoose={() => onSelect(p.id)}>
                    <strong className="block">{p.name}</strong>
                    {p.timing} · {p.duration}
                  </Choice>
                ))}
              </div>
            </fieldset>
            <fieldset className="min-w-0">
              <legend className={legend}>3. Select a rate per person</legend>
              <div className={options}>
                <Choice selected={sharedPayment === "eur"} onChoose={() => setSharedPayment("eur")}>
                  <strong className="block">€{pkg.withTicketEur} per person</strong>
                  Jeep seat + park entry
                </Choice>
                <Choice selected={sharedPayment === "lkr"} onChoose={() => setSharedPayment("lkr")}>
                  <strong className="block">{formatLkr(pkg.advanceLkr)} advance</strong>
                  Pay park entry at the gate
                </Choice>
              </div>
              <label className="mt-3 flex cursor-pointer items-start gap-2 text-sm">
                <input
                  className="mt-1 size-4 shrink-0 accent-primary"
                  type="checkbox"
                  checked={sharedMeals}
                  onChange={(e) => setSharedMeals(e.target.checked)}
                />
                Request {pkg.meal.description.toLowerCase()} (+{formatLkr(pkg.meal.price)} per
                person, separate from the seat price)
              </label>
            </fieldset>
          </>
        ) : (
          <>
            {packageKey === "half-day-5h" && (
              <fieldset className="min-w-0">
                <legend className={legend}>2. Choose pickup and return</legend>
                <div className={options}>
                  {(["Morning", "Afternoon"] as const).map((s) => (
                    <Choice key={s} selected={session === s} onChoose={() => setSession(s)}>
                      <strong className="block">{s}</strong>
                      {standardSessions[s]}
                    </Choice>
                  ))}
                </div>
              </fieldset>
            )}
            <fieldset className="min-w-0">
              <legend className={legend}>
                {2 + sessionStep}. Choose a jeep · up to {JEEP_CAPACITY} guests
              </legend>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {jeepTypes.map((j) => (
                  <Choice key={j.id} selected={vehicle === j.id} onChoose={() => setVehicle(j.id)}>
                    <span className="relative block">
                      <img
                        src={j.image.thumb}
                        srcSet={j.image.srcSet}
                        sizes="(min-width: 640px) 240px, calc(100vw - 72px)"
                        alt=""
                        width={j.image.width}
                        height={j.image.height}
                        loading="eager"
                        decoding="async"
                        className="aspect-[4/3] w-full rounded-lg object-cover"
                      />
                      <span className="absolute left-2 top-2 rounded-full bg-primary/90 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-primary-foreground">
                        {j.id === "luxury" ? "Best value" : "Most comfort"}
                      </span>
                    </span>
                    <span className="mt-2 flex items-baseline justify-between gap-2 text-sm">
                      <strong>{vehicles[j.id]}</strong>
                      <span className="shrink-0 font-bold">{formatLkr(pkg.rates[j.id])}</span>
                    </span>
                    <span className="flex justify-between gap-2 text-muted-foreground">
                      <span>{j.model}</span>
                      <span className="shrink-0">per jeep</span>
                    </span>
                  </Choice>
                ))}
              </div>
            </fieldset>
            <fieldset className="min-w-0">
              <legend className={legend}>{3 + sessionStep}. Choose meals · park entry extra</legend>
              <div className={options}>
                <Choice selected={privateMeals} onChoose={() => setPrivateMeals(true)}>
                  <strong className="block">Jeep + meals</strong>
                  {pkg.meal.description}
                  <span className="block font-bold">+{formatLkr(pkg.meal.price)} per person</span>
                </Choice>
                <Choice selected={!privateMeals} onChoose={() => setPrivateMeals(false)}>
                  <strong className="block">Jeep only</strong>
                  Both options include the driver, tracker service and fuel. Bring your own food and
                  drinks with this option.
                </Choice>
              </div>
            </fieldset>
          </>
        )}

        {/* Step 3: Date & Guests (Compact 2-columns) */}
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="bf-date"
              className="mb-1 flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-muted-foreground"
            >
              <CalendarIcon className="h-3.5 w-3.5 text-accent" />
              Safari Date <span className="text-destructive">*</span>
            </label>
            <input
              id="bf-date"
              type="date"
              min={minDate}
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                clearError("date");
              }}
              aria-invalid={!!errors.date}
              aria-describedby={errors.date ? "bf-date-err" : undefined}
              className={fieldClass}
            />
            {err("date")}
          </div>

          <div>
            <label
              htmlFor="bf-guests"
              className="mb-1 flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-muted-foreground"
            >
              <Users className="h-3.5 w-3.5 text-accent" />
              Number of Guests
            </label>
            <select
              id="bf-guests"
              value={guests}
              onChange={(e) => {
                const count = Number(e.target.value);
                if (validGuestCount(count)) {
                  setGuests(count);
                  clearError("guests");
                }
              }}
              aria-invalid={!!errors.guests}
              aria-describedby={errors.guests ? "bf-guests-err" : undefined}
              className={fieldClass}
            >
              {Array.from({ length: MAX_ENQUIRY_GUESTS }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "Guest" : "Guests"} {n > JEEP_CAPACITY ? "(group)" : ""}
                </option>
              ))}
            </select>
            {err("guests")}
          </div>
        </div>

        {/* Step 4: Name & Pickup Hotel (Compact 2-columns) */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="bf-name"
              className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground"
            >
              Your Name <span className="text-destructive">*</span>
            </label>
            <input
              id="bf-name"
              value={name}
              maxLength={80}
              placeholder="e.g. David Miller"
              autoComplete="name"
              onChange={(e) => {
                setName(e.target.value);
                clearError("name");
              }}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "bf-name-err" : undefined}
              className={fieldClass}
            />
            {err("name")}
          </div>

          <div>
            <label
              htmlFor="bf-pickup"
              className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground"
            >
              Hotel or town <span className="font-normal text-muted-foreground">(optional)</span>
            </label>
            <input
              id="bf-pickup"
              value={pickup}
              maxLength={120}
              placeholder="Hotel or pickup location"
              onChange={(e) => setPickup(e.target.value)}
              className={fieldClass}
            />
          </div>
        </div>

        {/* Transparent Price Summary Card */}
        <div
          className="rounded-xl border border-accent/40 bg-gold-soft/40 p-3.5 sm:p-4"
          aria-live="polite"
        >
          <strong className="block text-sm text-primary">{quote.name}</strong>
          {quote.details.map((line) => (
            <p key={line} className="mt-1 text-xs">
              {line}
            </p>
          ))}
          <div className="mt-2 flex flex-wrap items-center justify-between gap-1 border-t border-border/60 pt-2">
            <span className="text-sm font-semibold">{quote.label}</span>
            <strong className="font-display text-xl text-primary">{quote.amount}</strong>
          </div>
          <p className="mt-2 flex items-start gap-1.5 text-xs leading-relaxed">
            <Info className="mt-0.5 size-3.5 shrink-0" />
            {quote.notes}
          </p>
        </div>

        {/* WhatsApp Submit Action */}
        <div className="space-y-1.5">
          <Button
            type="submit"
            variant="whatsapp"
            size="lg"
            className="h-auto min-h-12 w-full whitespace-normal px-3 py-2 text-sm font-bold shadow-md sm:text-base"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Check availability on WhatsApp
          </Button>

          <p className="text-center text-xs leading-relaxed text-muted-foreground">
            WhatsApp opens a draft with your name and trip details. Review it and send your enquiry.
            Wait for the team to confirm availability, pickup and the final price before making
            plans.
          </p>
        </div>
      </form>

      <EnquiryPreview
        message={preview}
        onClose={() => setPreview(null)}
        copied={copied}
        setCopied={setCopied}
      />
    </div>
  );
}

export function EnquiryPreview({
  message,
  onClose,
  copied,
  setCopied,
}: {
  message: string | null;
  onClose: () => void;
  copied: boolean;
  setCopied: (b: boolean) => void;
}) {
  return (
    <Dialog open={message !== null} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-primary">
            Your WhatsApp Booking Enquiry
          </DialogTitle>
          <DialogDescription>Review or copy your enquiry. It has not been sent.</DialogDescription>
        </DialogHeader>
        <pre
          id="enquiry-draft"
          className="max-h-80 overflow-auto whitespace-pre-wrap rounded-lg bg-muted p-3.5 text-xs font-mono text-foreground leading-relaxed border border-border"
        >
          {message}
        </pre>
        <div className="flex gap-2">
          <Button
            className="flex-1"
            onClick={async () => {
              if (!message) return;
              try {
                await navigator.clipboard.writeText(message);
                setCopied(true);
              } catch {
                // Clipboard API is unavailable (insecure context, permissions, old browser):
                // select the draft so the user can copy it manually.
                const pre = document.getElementById("enquiry-draft");
                const selection = window.getSelection();
                if (pre && selection) {
                  selection.selectAllChildren(pre);
                }
              }
            }}
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied to Clipboard" : "Copy Enquiry"}
          </Button>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
