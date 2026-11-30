"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock3,
  ExternalLink,
  Mail,
  Stethoscope,
  UserRound,
  X,
} from "lucide-react";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { BOOKING_EMAIL, doctors, getGoogleBookingEmbedUrl } from "../config/site";

type BookingStep = 1 | 2 | 3 | 4;

type BookingState = {
  doctor: string;
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  concern: string;
};

type BookingContextValue = {
  bookingOpen: boolean;
  openBooking: (doctorName?: string) => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

const timeSlots = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
];

const initialBooking: BookingState = {
  doctor: "",
  date: "",
  time: "",
  name: "",
  email: "",
  phone: "",
  concern: "",
};

function formatDateHuman(dateValue: string) {
  if (!dateValue) return "Not selected";

  const date = new Date(`${dateValue}T00:00:00`);
  return date.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function toGoogleTimestamp(date: Date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function buildGoogleCalendarUrl(booking: BookingState) {
  if (!booking.date || !booking.time) {
    return "https://calendar.google.com/calendar/render";
  }

  const start = new Date(`${booking.date}T${booking.time}:00`);
  const end = new Date(start.getTime() + 45 * 60 * 1000);
  const text = encodeURIComponent(`ONCOMAX Consultation - ${booking.doctor || "Specialist"}`);
  const details = encodeURIComponent(
    `Patient: ${booking.name || "Pending"}\nPhone: ${booking.phone || "Pending"}\nEmail: ${booking.email || "Pending"}\nConcern: ${booking.concern || "General consultation"}\n\nRequested via oncomax.in`
  );
  const location = encodeURIComponent("Hyderabad, Telangana");

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${toGoogleTimestamp(start)}/${toGoogleTimestamp(end)}&details=${details}&location=${location}`;
}

function buildGmailDraftUrl(booking: BookingState) {
  const subject = encodeURIComponent(
    `Consultation Request | ${booking.name || "Patient"} | ONCOMAX`
  );
  const body = encodeURIComponent(
    `Hello ONCOMAX Team,\n\nPlease confirm this consultation request:\n\nDoctor: ${booking.doctor || "Pending"}\nDate: ${formatDateHuman(booking.date)}\nTime: ${booking.time || "Pending"}\nPatient: ${booking.name || "Pending"}\nContact: ${booking.phone || "Pending"}\nConcern: ${booking.concern || "General consultation"}\n\nThank you.`
  );

  return `https://mail.google.com/mail/?view=cm&fs=1&to=${BOOKING_EMAIL}&su=${subject}&body=${body}`;
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBooking must be used within BookingProvider.");
  }
  return context;
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [step, setStep] = useState<BookingStep>(1);
  const [booking, setBooking] = useState<BookingState>(initialBooking);
  const [error, setError] = useState("");
  const dialogRef = useRef<HTMLDivElement | null>(null);

  const today = useMemo(() => new Date().toISOString().split("T")[0], []);
  const selectedDoctor = useMemo(
    () => doctors.find((doctor) => doctor.name === booking.doctor),
    [booking.doctor]
  );
  const googleBookingUrl = selectedDoctor
    ? getGoogleBookingEmbedUrl(selectedDoctor.googleBookingUrl)
    : null;
  const usesGoogleBooking = step === 2 && Boolean(googleBookingUrl);
  const calendarUrl = useMemo(() => buildGoogleCalendarUrl(booking), [booking]);
  const gmailUrl = useMemo(() => buildGmailDraftUrl(booking), [booking]);

  useEffect(() => {
    if (!bookingOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    const dialog = dialogRef.current;
    document.body.style.overflow = "hidden";
    dialog?.querySelector<HTMLButtonElement>("[data-close-booking]")?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setBookingOpen(false);
        return;
      }

      if (event.key !== "Tab" || !dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.getClientRects().length > 0);
      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [bookingOpen]);

  function openBooking(doctorName = "") {
    setStep(1);
    setBooking({ ...initialBooking, doctor: doctorName });
    setError("");
    setBookingOpen(true);
  }

  function closeBooking() {
    setBookingOpen(false);
  }

  function setField<Key extends keyof BookingState>(key: Key, value: BookingState[Key]) {
    setBooking((previous) => ({ ...previous, [key]: value }));
    setError("");
  }

  function nextStep() {
    if (step === 1 && !booking.doctor) {
      setError("Please choose a consulting specialist.");
      return;
    }

    if (step === 2 && (!booking.date || !booking.time)) {
      setError("Please choose both date and preferred slot.");
      return;
    }

    setStep((previous) => (previous < 4 ? ((previous + 1) as BookingStep) : previous));
    setError("");
  }

  function previousStep() {
    setStep((previous) => (previous > 1 ? ((previous - 1) as BookingStep) : previous));
    setError("");
  }

  function prepareRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!booking.name.trim() || !booking.email.trim() || !booking.phone.trim()) {
      setError("Please complete all contact fields.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(booking.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^[+0-9\s-]{8,16}$/.test(booking.phone)) {
      setError("Please enter a valid phone number.");
      return;
    }

    setError("");
    setStep(4);
  }

  return (
    <BookingContext.Provider value={{ bookingOpen, openBooking }}>
      {children}
      <AnimatePresence>
        {bookingOpen ? (
          <motion.div
            className="modal-backdrop z-50 grid place-items-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeBooking}
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="booking-dialog-title"
              tabIndex={-1}
              initial={{ y: 30, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 16, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className={`max-h-[90svh] w-full overflow-y-auto rounded-3xl border border-[#e5e5e7] bg-white p-6 text-[#1d1d1f] shadow-[0_24px_64px_rgba(0,0,0,0.18)] sm:p-8 ${
                usesGoogleBooking ? "max-w-3xl" : "max-w-2xl"
              }`}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#806025]">Consultation Booking</p>
                  <h2 id="booking-dialog-title" className="mt-2 text-2xl font-semibold text-[#1d1d1f]">Book Your Consultation</h2>
                </div>
                <button
                  type="button"
                  data-close-booking
                  onClick={closeBooking}
                  className="grid h-9 w-9 place-items-center rounded-full bg-[#f5f5f7] text-[#515154] transition hover:bg-[#e8e8ed]"
                  aria-label="Close booking modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div
                className={`mt-6 flex w-full items-center ${usesGoogleBooking ? "max-w-24" : "max-w-[300px]"}`}
                aria-label={`Step ${step} of ${usesGoogleBooking ? 2 : 4}`}
              >
                {(usesGoogleBooking ? [1, 2] : [1, 2, 3, 4]).map((index, position, all) => (
                  <div key={index} aria-hidden="true" className={`flex items-center ${position !== all.length - 1 ? "flex-1" : ""}`}>
                    <div className={`step-dot shrink-0 ${step >= index ? "step-dot-active" : ""}`}>{index}</div>
                    {position !== all.length - 1 ? <div className="mx-1 h-px flex-1 bg-[#d2d2d7] sm:mx-2" /> : null}
                  </div>
                ))}
              </div>

              <div className="mt-7">
                {step === 1 ? (
                  <div>
                    <p className="mb-4 text-sm text-[#515154]">Step 1: Select a specialist</p>
                    <div className="space-y-3">
                      {doctors.map((doctor) => {
                        const active = booking.doctor === doctor.name;
                        return (
                          <button
                            key={doctor.name}
                            type="button"
                            aria-pressed={active}
                            className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition sm:gap-4 sm:p-3.5 ${
                              active
                                ? "border-[#0066cc] bg-[#edf6ff] shadow-[0_0_0_1px_#0066cc]"
                                : "border-[#e5e5e7] bg-white hover:border-[#c9b48f] hover:bg-[#fbfaf7]"
                            }`}
                            onClick={() => setField("doctor", doctor.name)}
                          >
                            <span className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-[#e8e8ed] ring-1 ring-black/5 sm:h-[72px] sm:w-[72px]">
                              {doctor.image ? (
                                <img
                                  src={doctor.image}
                                  alt=""
                                  width={doctor.imageWidth || 768}
                                  height={doctor.imageHeight || 1024}
                                  loading="lazy"
                                  className={`h-full w-full object-cover ${
                                    doctor.imageFraming === "head-and-shoulders"
                                      ? "object-[center_8%]"
                                      : (doctor.imageWidth ?? 0) > (doctor.imageHeight ?? 0)
                                        ? "origin-[50%_22%] scale-[2.2] object-[center_25%]"
                                        : "object-[center_25%]"
                                  }`}
                                />
                              ) : (
                                <span className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#183b51] to-[#806025] text-lg font-semibold text-white">
                                  {doctor.name.replace(/^Dr\.\s*/, "").charAt(0)}
                                </span>
                              )}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block font-semibold text-[#1d1d1f]">{doctor.name}</span>
                              <span className="mt-1 block text-sm leading-snug text-[#515154]">{doctor.profile}</span>
                            </span>
                            {active ? (
                              <CheckCircle2 aria-hidden="true" className="h-5 w-5 shrink-0 text-[#0066cc]" />
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                {usesGoogleBooking && googleBookingUrl ? (
                  <div>
                    <p className="mb-4 text-sm text-[#515154]">
                      Step 2: Pick a live slot with {selectedDoctor?.name}. Google Calendar will email your confirmation.
                    </p>
                    <div className="overflow-hidden rounded-2xl bg-white">
                      <iframe
                        src={googleBookingUrl}
                        title={`Book with ${selectedDoctor?.name}`}
                        className="h-[600px] w-full border-0"
                        loading="lazy"
                      />
                    </div>
                    <a
                      href={googleBookingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-sm text-[#0066cc] hover:underline"
                    >
                      Open booking page in a new tab
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                ) : null}

                {step === 2 && !usesGoogleBooking ? (
                  <div>
                    <p className="mb-4 text-sm text-[#515154]">
                      Step 2: Choose a preferred date and slot. Once you send your request, our team can confirm availability.
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="booking-date" className="mb-2 block text-sm text-[#515154]">Date</label>
                        <input
                          id="booking-date"
                          type="date"
                          className="input-shell"
                          min={today}
                          value={booking.date}
                          onChange={(event) => setField("date", event.target.value)}
                        />
                      </div>
                      <div>
                        <p className="mb-2 block text-sm text-[#515154]">Selected doctor</p>
                        <div className="input-shell flex min-h-[46px] items-center gap-2">
                          <UserRound className="h-4 w-4 text-[#0066cc]" />
                          <span className="text-sm text-[#1d1d1f]">{selectedDoctor?.name || "Not selected"}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5">
                      <p className="mb-3 text-sm text-[#515154]">Time Slots</p>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {timeSlots.map((slot) => {
                          const active = booking.time === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setField("time", slot)}
                              className={`rounded-xl border px-3 py-2 text-sm transition ${
                                active
                                  ? "border-[#0066cc] bg-[#edf6ff] text-[#004e9d]"
                                  : "border-[#d2d2d7] bg-[#f5f5f7] text-[#515154] hover:border-[#a1a1a6]"
                              }`}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ) : null}

                {step === 3 ? (
                  <form onSubmit={prepareRequest}>
                    <p className="mb-4 text-sm text-[#515154]">Step 3: Patient contact details</p>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="booking-name" className="mb-2 block text-sm text-[#515154]">Full Name</label>
                        <input
                          id="booking-name"
                          type="text"
                          className="input-shell"
                          value={booking.name}
                          onChange={(event) => setField("name", event.target.value)}
                          placeholder="Patient full name"
                          autoComplete="name"
                        />
                      </div>
                      <div>
                        <label htmlFor="booking-phone" className="mb-2 block text-sm text-[#515154]">Phone</label>
                        <input
                          id="booking-phone"
                          type="tel"
                          className="input-shell"
                          value={booking.phone}
                          onChange={(event) => setField("phone", event.target.value)}
                          placeholder="+91"
                          autoComplete="tel"
                        />
                      </div>
                    </div>

                    <div className="mt-4 grid gap-4">
                      <div>
                        <label htmlFor="booking-email" className="mb-2 block text-sm text-[#515154]">Email</label>
                        <input
                          id="booking-email"
                          type="email"
                          className="input-shell"
                          value={booking.email}
                          onChange={(event) => setField("email", event.target.value)}
                          placeholder="name@example.com"
                          autoComplete="email"
                        />
                      </div>
                      <div>
                        <label htmlFor="booking-concern" className="mb-2 block text-sm text-[#515154]">Concern Summary</label>
                        <textarea
                          id="booking-concern"
                          className="input-shell min-h-[95px] resize-none"
                          value={booking.concern}
                          onChange={(event) => setField("concern", event.target.value)}
                          placeholder="Any diagnosis notes or key symptoms"
                        />
                      </div>
                    </div>

                    {error ? <p role="alert" className="mt-4 text-sm text-rose-700">{error}</p> : null}

                    <div className="mt-6 flex flex-wrap justify-between gap-3">
                      <button
                        type="button"
                        onClick={previousStep}
                        className="pill-btn-outline px-5 py-2.5 text-sm font-medium"
                      >
                        Back
                      </button>
                      <button type="submit" className="pill-btn px-6 py-2.5 text-sm font-semibold">
                        Prepare Request
                      </button>
                    </div>
                  </form>
                ) : null}

                {step === 4 ? (
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#c6e1fa] bg-[#edf6ff] px-3 py-1 text-xs uppercase tracking-[0.2em] text-[#004e9d]">
                      <CheckCircle2 className="h-4 w-4" />
                      Request Prepared
                    </div>
                    <h3 className="mt-4 text-2xl font-semibold text-[#1d1d1f]">Your consultation request is ready</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#515154]">
                      Your request has not been sent. Draft and send an email to ONCOMAX so the team can check availability.
                      A calendar event alone does not confirm an appointment.
                    </p>

                    <div className="mt-5 rounded-2xl border border-[#e5e5e7] bg-[#f5f5f7] p-4 text-sm text-[#515154]">
                      <div className="grid gap-2 sm:grid-cols-2">
                        <p className="inline-flex items-center gap-2"><Stethoscope className="h-4 w-4 text-[#0066cc]" /> {booking.doctor}</p>
                        <p className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4 text-[#0066cc]" /> {formatDateHuman(booking.date)}</p>
                        <p className="inline-flex items-center gap-2"><Clock3 className="h-4 w-4 text-[#0066cc]" /> {booking.time}</p>
                        <p className="inline-flex items-center gap-2"><Mail className="h-4 w-4 text-[#0066cc]" /> {booking.email}</p>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={gmailUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="pill-btn inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
                      >
                        Draft Gmail Request
                      </a>
                      <a
                        href={calendarUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="pill-btn-outline inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
                      >
                        Create Google Calendar Event
                      </a>
                      <button
                        type="button"
                        onClick={closeBooking}
                        className="pill-btn-outline px-5 py-2.5 text-sm font-medium"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                ) : null}
              </div>

              {step < 3 ? (
                <>
                  {error ? <p role="alert" className="mt-5 text-sm text-rose-700">{error}</p> : null}
                  <div className="mt-6 flex flex-wrap justify-between gap-3">
                    <button
                      type="button"
                      onClick={previousStep}
                      disabled={step === 1}
                      className="pill-btn-outline px-5 py-2.5 text-sm font-medium"
                    >
                      Back
                    </button>
                    {usesGoogleBooking ? null : (
                      <button
                        type="button"
                        onClick={nextStep}
                        className="pill-btn inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold"
                      >
                        Continue
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </>
              ) : null}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </BookingContext.Provider>
  );
}
