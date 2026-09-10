"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Mail,
  MapPin,
  PhoneCall,
  ShieldPlus,
  Sparkles,
  Stethoscope,
  UserRound,
  X,
} from "lucide-react";
import { FormEvent, MouseEvent, useEffect, useMemo, useRef, useState } from "react";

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

type Service = {
  title: string;
  description: string;
  highlights: string[];
  video?: string;
  image?: string;
};

const doctors = [
  {
    name: "Dr. Abhishek Kesha",
    profile: "Sr Consultant Head & neck Oncology and Maxillofacial Surgery",
  },
  {
    name: "Dr. Sravani Bhogaraju",
    profile: "Consultant Head and neck Oncology, Maxillofacial Surgery & Reconstruction",
  },
  {
    name: "Dr. Aravind B",
    profile: "Consultant Head and neck Oncology, Maxillofacial Surgery & Reconstruction",
  },
  {
    name: "Dr. Karthik Raj",
    profile: "Jr Consultant Maxillofacial Trauma and Reconstruction",
  },
];

const services: Service[] = [
  {
    title: "Oral Cancer",
    description:
      "Integrated oncologic care for oral cavity tumors from diagnosis planning to surgery and structured follow-up.",
    highlights: [
      "Margin-focused oncologic surgery",
      "Tumor-board aligned oral cancer planning",
      "Integrated follow-up protocol",
    ],
    video: "/videos/onco-mapping.mp4",
  },
  {
    title: "Facial Trauma and Fracture Repair",
    description:
      "Rapid-response stabilization and definitive fracture repair for mandible, midface, and orbital trauma.",
    highlights: [
      "3D planning for occlusion-safe alignment",
      "Nerve-preserving fixation pathways",
      "Post-trauma facial function restoration",
    ],
    video: "/videos/fracture-repair.mp4",
  },
  {
    title: "Facial Reconstruction",
    description:
      "Reconstructive pathways designed to restore form, function, speech, chewing mechanics, and long-term facial balance.",
    highlights: [
      "Soft and hard tissue restoration",
      "Function-first rehabilitation plans",
      "Aesthetic and symmetry-focused planning",
    ],
    image: "/images/Facial Reconstruction-clean.png",
  },
  {
    title: "Microvascular Jaw and Facial Hard Tissue Reconstruction",
    description:
      "Advanced microvascular reconstruction for jaw continuity defects and complex facial soft tissue loss after tumor or trauma surgery.",
    highlights: [
      "Vascularized free flap reconstruction",
      "Jaw continuity and facial contour restoration",
      "Speech and swallowing rehabilitation support",
    ],
    image: "/images/Microvascular Jaw and Facial Hard Tissue Reconstruction-clean.png",
  },
  {
    title: "Orthognathic Surgery",
    description:
      "Corrective jaw surgery for functional bite correction, facial balance, and airway improvement in skeletal jaw discrepancies.",
    highlights: [
      "Occlusion-guided jaw repositioning",
      "Profile and facial proportion correction",
      "Collaborative planning with orthodontics",
    ],
    image: "/images/Orthognathic Surgery-clean.png",
  },
  {
    title: "Facial Deformity Correction",
    description:
      "Comprehensive correction for acquired or developmental facial deformities using precision planning and staged intervention.",
    highlights: [
      "Personalized skeletal and soft tissue planning",
      "Function and aesthetics addressed together",
      "Long-term stability protocols",
    ],
    image: "/images/Facial Deformity Correction-clean.png",
  },
  {
    title: "Facial Asymmetry Management",
    description:
      "Targeted correction of facial asymmetry affecting jaw alignment, smile balance, and overall facial harmony.",
    highlights: [
      "3D symmetry assessment",
      "Bony and soft tissue harmonization",
      "Occlusion and midline correction",
    ],
    image: "/images/Facial Asymmetry Management-clean.png",
  },
  {
    title: "TMJ Disorders",
    description:
      "Evaluation and treatment for temporomandibular joint pain, restricted movement, and dysfunction across conservative and surgical pathways.",
    highlights: [
      "Joint function diagnostics",
      "Pain and movement restoration",
      "Arthrocentesis and surgical options when indicated",
    ],
    image: "/images/TMJ Disorders-clean.png",
  },
  {
    title: "Congenital Facial Deformities",
    description:
      "Multidisciplinary correction for congenital craniofacial conditions with age-appropriate planning and staged reconstruction.",
    highlights: [
      "Growth-conscious treatment sequencing",
      "Functional correction with aesthetic planning",
      "Family-centered long-term follow-up",
    ],
    image: "/images/Congenital Facial Deformities-clean.png",
  },
  {
    title: "Salivary Gland Disorders",
    description:
      "Specialist care for salivary gland swellings, obstructive disease, and neoplastic conditions with gland-preserving strategies.",
    highlights: [
      "Diagnostic pathway for gland lesions",
      "Sialendoscopy and minimally invasive options",
      "Oncologic-safe surgery when required",
    ],
    image: "/images/Salivary Gland Disorders-clean.png",
  },
  {
    title: "Facial Cosmetic Procedures",
    description:
      "Refined facial cosmetic interventions focused on natural proportions, structural support, and balanced outcomes.",
    highlights: [
      "Evidence-led aesthetic planning",
      "Scar-conscious tissue handling",
      "Natural-looking contour refinement",
    ],
    image: "/images/Facial Cosmetic Procedures-clean.png",
  },
  {
    title: "Sleep Apnea Surgical Management",
    description:
      "Airway-focused assessment and surgical treatment planning for obstructive sleep apnea linked to maxillofacial skeletal patterns.",
    highlights: [
      "Airway anatomy and obstruction mapping",
      "Jaw advancement strategies when indicated",
      "Integrated breathing and recovery pathway",
    ],
    image: "/images/Sleep Apnea Surgical Management-clean.png",
  },
];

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

const fadeIn = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.55, ease: "easeOut" },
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
  const location = encodeURIComponent(
    "TX Hospitals, Building Road No. 12, Raichandani Construction, Sri Ram Nagar Colony, Banjara Hills, Hyderabad, Telangana 500028"
  );

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${toGoogleTimestamp(start)}/${toGoogleTimestamp(end)}&details=${details}&location=${location}`;
}

function buildGmailDraftUrl(booking: BookingState) {
  const subject = encodeURIComponent(
    `Consultation Request | ${booking.name || "Patient"} | ONCOMAX`
  );
  const bodyText = `Hello ONCOMAX Team,\n\nPlease confirm this consultation request:\n\nDoctor: ${booking.doctor || "Pending"}\nDate: ${formatDateHuman(booking.date)}\nTime: ${booking.time || "Pending"}\nPatient: ${booking.name || "Pending"}\nContact: ${booking.phone || "Pending"}\nConcern: ${booking.concern || "General consultation"}\n\nThank you.`;
  const body = encodeURIComponent(
    bodyText
  );

  return `https://mail.google.com/mail/?view=cm&fs=1&to=appointments@oncomax.in&su=${subject}&body=${body}`;
}

export default function Home() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const [step, setStep] = useState<BookingStep>(1);
  const [booking, setBooking] = useState<BookingState>(initialBooking);
  const [error, setError] = useState("");
  const [confirmationId, setConfirmationId] = useState("");
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const heroRevealDoneRef = useRef(false);

  const today = useMemo(() => new Date().toISOString().split("T")[0], []);

  const selectedDoctor = useMemo(
    () => doctors.find((doctor) => doctor.name === booking.doctor),
    [booking.doctor]
  );

  const calendarUrl = useMemo(() => buildGoogleCalendarUrl(booking), [booking]);
  const gmailUrl = useMemo(() => buildGmailDraftUrl(booking), [booking]);

  useEffect(() => {
    if (bookingOpen) {
      document.body.style.overflow = "hidden";
      return;
    }

    document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [bookingOpen]);

  function resetFlow() {
    setStep(1);
    setBooking(initialBooking);
    setError("");
    setConfirmationId("");
  }

  function openBooking() {
    resetFlow();
    setBookingOpen(true);
  }

  function closeBooking() {
    setBookingOpen(false);
  }

  function setField<Key extends keyof BookingState>(key: Key, value: BookingState[Key]) {
    setBooking((prev: BookingState) => ({ ...prev, [key]: value }));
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

    setStep((prev: BookingStep) => (prev < 4 ? ((prev + 1) as BookingStep) : prev));
    setError("");
  }

  function previousStep() {
    setStep((prev: BookingStep) => (prev > 1 ? ((prev - 1) as BookingStep) : prev));
    setError("");
  }

  function submitContact(event: FormEvent<HTMLFormElement>) {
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

    setConfirmationId(`OMX-${Date.now().toString().slice(-8)}`);
    setError("");
    setStep(4);
  }

  function handleHeroVideoComplete() {
    if (heroRevealDoneRef.current) {
      return;
    }

    heroRevealDoneRef.current = true;
    setHeroReady(true);

    const heroVideo = heroVideoRef.current;
    if (heroVideo) {
      heroVideo.currentTime = 0;
      void heroVideo.play().catch(() => {
        // Ignore autoplay replay failure and keep the content visible.
      });
    }
  }

  function handleHeroVideoProgress() {
    const heroVideo = heroVideoRef.current;
    if (!heroVideo || heroReady) {
      return;
    }

    if (
      Number.isFinite(heroVideo.duration) &&
      heroVideo.duration > 0 &&
      heroVideo.currentTime >= heroVideo.duration - 0.2
    ) {
      handleHeroVideoComplete();
    }
  }

  return (
    <>
      <header className="absolute top-0 z-40 w-full">
        <div className="w-full pl-2 pr-3 sm:pl-4 sm:pr-5 lg:pl-8 lg:pr-8">
          <div className="flex h-[5.5rem] items-center justify-between py-2">
            <div className="flex items-center">
              <div>
                <p className="text-3xl font-bold tracking-tight leading-none">
                  <span className="text-slate-100">ONCO</span>
                  <span className="text-[#e6c887]">MAX</span>
                </p>
                <p className="mt-1 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-slate-300 sm:text-[0.68rem]">
                  Head & Neck Oncology | Maxillofacial Surgery
                </p>
              </div>
            </div>

            <div>
              <div className="flex flex-col items-end gap-1.5">
                <p className="rounded-full border border-rose-300/35 bg-rose-500/10 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-rose-100 sm:text-[0.68rem]">
                  24/7 Emergency Services
                </p>
                <button
                  type="button"
                  onClick={openBooking}
                  className="pill-btn px-4 py-2.5 text-sm font-semibold sm:px-5"
                >
                  Book Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="relative overflow-hidden pb-16">
        <section className="hero-stage relative isolate min-h-[100svh] overflow-hidden border-b border-cyan-300/10">
          <video
            ref={heroVideoRef}
            className="hero-video absolute inset-0 h-full w-full object-cover object-[54%_34%] md:object-center"
            src="/videos/hero-oncomax.mp4"
            autoPlay
            muted
            loop={heroReady}
            playsInline
            preload="metadata"
            onEnded={handleHeroVideoComplete}
            onError={handleHeroVideoComplete}
            onTimeUpdate={handleHeroVideoProgress}
          />
          <div
            className={`absolute inset-0 transition-all duration-700 ${
              heroReady
                ? "bg-gradient-to-r from-[#050d1a]/46 via-[#08172b]/26 to-[#0b1f3b]/16"
                : "bg-gradient-to-r from-[#050d1a]/10 via-[#08172b]/5 to-transparent"
            }`}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_28%,rgba(56,214,255,0.24),transparent_45%),radial-gradient(circle_at_82%_12%,rgba(61,112,255,0.2),transparent_40%)]" />
          <div
            className={`absolute inset-0 transition-all duration-700 ${
              heroReady
                ? "bg-gradient-to-t from-[#040912]/22 via-transparent to-[#060f1e]/10"
                : "bg-gradient-to-t from-[#040912]/8 via-transparent to-[#060f1e]/4"
            }`}
          />

          {heroReady ? (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.38, ease: "easeOut" }}
              className="absolute inset-0 z-10 flex items-start justify-center overflow-y-auto px-4 pb-8 pt-24 sm:px-6 md:items-center md:pt-32"
            >
              <div className="hero-popup w-full max-w-6xl rounded-[2rem] p-5 sm:p-7 lg:p-8">
                <div className="grid gap-8 lg:grid-cols-[1.18fr_0.82fr]">
                  <div className="hero-copy-wrap max-w-none p-3 sm:p-5">
                    <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-1 text-xs uppercase tracking-[0.2em] text-cyan-100">
                      <Sparkles className="h-4 w-4" />
                      Precision Surgery. Oncology-Grade Planning.
                    </p>
                    <h1 className="hero-title max-w-3xl text-[2rem] font-bold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
                      Advanced Head &Neck Cancer Care with Maxillofacial Precision.
                    </h1>
                    <p className="hero-lead mt-5 max-w-xl text-base leading-relaxed text-slate-100/95 sm:text-lg">
                      ONCOMAX delivers focused oral cancer care, supported by maxillofacial trauma and
                      reconstructive surgery for faster diagnosis, safer procedures, and clearer
                      recovery pathways.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={openBooking}
                        className="pill-btn inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold"
                      >
                        Start Appointment Flow
                        <ChevronRight className="h-4 w-4" />
                      </button>
                      <a href="#services" className="pill-btn-outline px-6 py-3 text-sm font-semibold">
                        Explore Services
                      </a>
                    </div>
                  </div>

                  <div className="hero-side-panel w-full rounded-3xl p-4 sm:p-5 md:p-7">
                    <div className="neon-line mb-5" />
                    <h2 className="text-[1.9rem] font-bold leading-tight text-white md:text-2xl">Care Built for High-Risk Cases</h2>
                    <ul className="mt-6 space-y-4 text-sm leading-relaxed text-slate-200">
                      <li className="flex gap-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 text-cyan-300" />
                        Unified oral cancer evaluation and surgical planning board.
                      </li>
                      <li className="flex gap-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 text-cyan-300" />
                        Procedure-ready consultation slots with structured pre-op triage.
                      </li>
                      <li className="flex gap-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 text-cyan-300" />
                        Evidence-oriented recovery design from first consult to review.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : null}
        </section>

        <section id="services" className="section-shell scroll-mt-28 mt-20">
          <p className="text-sm uppercase tracking-[0.26em] text-cyan-200">Core Specialties</p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Clinical Services</h2>
          <div className="neon-line mt-5" />

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {services.map((service, index) => (
              <article key={service.title} className="glass-card overflow-hidden rounded-3xl">
                <div className="relative aspect-[16/10] overflow-hidden border-b border-cyan-200/10 md:aspect-[16/9]">
                  {service.video ? (
                    <video
                      className="h-full w-full object-cover object-center"
                      src={service.video}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />
                  ) : service.image ? (
                    <img
                      className="h-full w-full object-cover object-center"
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-cyan-400/20 via-blue-500/20 to-transparent text-cyan-100">
                      <ShieldPlus className="h-12 w-12" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08101d]/95 via-[#08101d]/45 to-transparent" />
                  <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-[#0a1426]/80 px-3 py-1 text-xs text-cyan-100">
                    <Stethoscope className="h-3.5 w-3.5" />
                    Specialty {index + 1}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{service.description}</p>
                  <ul className="mt-5 space-y-2 text-sm text-slate-200">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <motion.section id="about" className="section-shell mt-20" {...fadeIn}>
          <div className="glass-panel rounded-[2rem] p-7 sm:p-10">
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-200">About ONCOMAX</p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Where Surgical Precision Meets Oncology Discipline
            </h2>
            <p className="mt-6 max-w-4xl text-base leading-relaxed text-slate-200">
              Based in Hyderabad, ONCOMAX is dedicated to complex maxillofacial and oncologic surgery.
              Our integrated team handles trauma reconstruction, oral oncology, and head and neck
              oncology pathways with a protocol-driven, patient-centered model. Every plan is designed
              to protect function, reduce uncertainty, and improve long-term quality of life.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-cyan-200/20 bg-[#0a1529]/60 p-4">
                <p className="text-2xl font-semibold text-cyan-200">15+ yrs</p>
                <p className="mt-1 text-sm text-slate-300">Combined specialist experience</p>
              </div>
              <div className="rounded-2xl border border-cyan-200/20 bg-[#0a1529]/60 p-4">
                <p className="text-2xl font-semibold text-cyan-200">1000+</p>
                <p className="mt-1 text-sm text-slate-300">Surgical interventions supported</p>
              </div>
              <div className="rounded-2xl border border-cyan-200/20 bg-[#0a1529]/60 p-4">
                <p className="text-2xl font-semibold text-cyan-200">24/7</p>
                <p className="mt-1 text-sm text-slate-300">Trauma coordination readiness</p>
              </div>
            </div>
          </div>
        </motion.section>
      </main>

      <footer id="contact" className="border-t border-cyan-200/10 bg-[#080e19]/80 py-10">
        <div className="section-shell grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-xl font-semibold">
              <span className="text-white">ONCO</span>
              <span className="text-[#e6c887]">MAX</span>
              <span className="text-white"> Hyderabad</span>
            </p>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">
              Premier maxillofacial surgery and oral oncology center delivering structured treatment
              pathways with transparent communication and modern surgical planning.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-300">
              <a
                href="https://www.google.com/maps/search/?api=1&query=TX+Hospitals%2C+Building+Road+No.+12%2C+Raichandani+Construction%2C+Sri+Ram+Nagar+Colony%2C+Banjara+Hills%2C+Hyderabad%2C+Telangana+500028"
                target="_blank"
                rel="noreferrer"
                className="inline-flex max-w-2xl items-start gap-2 hover:text-cyan-100"
              >
                <MapPin className="h-4 w-4 text-cyan-300" />
                TX Hospitals, Building Road No. 12, Raichandani Construction, Sri Ram Nagar Colony,
                Banjara Hills, Hyderabad, Telangana 500028
              </a>
              <span className="inline-flex items-center gap-2">
                <Mail className="h-4 w-4 text-cyan-300" />
                appointments@oncomax.in
              </span>
              <span className="inline-flex items-center gap-2">
                <PhoneCall className="h-4 w-4 text-cyan-300" />
                +91 900208519
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={openBooking}
            className="pill-btn inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold"
          >
            Book Consultation
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </footer>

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
              initial={{ y: 30, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 16, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="w-full max-w-2xl max-h-[86svh] overflow-y-auto rounded-3xl border border-cyan-200/25 bg-[#050c1b] p-6 shadow-[0_24px_64px_rgba(2,8,18,0.88)] sm:p-8"
              onClick={(event: MouseEvent<HTMLDivElement>) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-cyan-200">Google Workspace Booking</p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">Book Your Consultation</h3>
                </div>
                <button
                  type="button"
                  onClick={closeBooking}
                  className="grid h-9 w-9 place-items-center rounded-full border border-cyan-200/30 bg-[#0b1426]/65 text-slate-200 hover:text-cyan-100"
                  aria-label="Close booking modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 flex items-center gap-3">
                {[1, 2, 3, 4].map((index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className={`step-dot ${step >= index ? "step-dot-active" : ""}`}>{index}</div>
                    {index !== 4 ? <div className="h-px w-8 bg-cyan-200/20" /> : null}
                  </div>
                ))}
              </div>

              <div className="mt-7">
                {step === 1 ? (
                  <div>
                    <p className="mb-4 text-sm text-slate-300">Step 1: Select a specialist</p>
                    <div className="space-y-3">
                      {doctors.map((doctor) => {
                        const active = booking.doctor === doctor.name;
                        return (
                          <button
                            key={doctor.name}
                            type="button"
                            className={`w-full rounded-2xl border p-4 text-left transition ${
                              active
                                ? "border-cyan-200/65 bg-cyan-300/10"
                                : "border-cyan-200/20 bg-[#0b1528]/68 hover:border-cyan-200/45"
                            }`}
                            onClick={() => setField("doctor", doctor.name)}
                          >
                            <p className="font-semibold text-slate-100">{doctor.name}</p>
                            <p className="mt-1 text-sm text-slate-300">{doctor.profile}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                {step === 2 ? (
                  <div>
                    <p className="mb-4 text-sm text-slate-300">Step 2: Choose date and preferred slot</p>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-sm text-slate-200">Date</label>
                        <input
                          type="date"
                          className="input-shell"
                          min={today}
                          value={booking.date}
                          onChange={(event) => setField("date", event.target.value)}
                        />
                      </div>
                      <div>
                        <label className="mb-2 block text-sm text-slate-200">Selected doctor</label>
                        <div className="input-shell flex min-h-[46px] items-center gap-2">
                          <UserRound className="h-4 w-4 text-cyan-300" />
                          <span className="text-sm text-slate-100">{selectedDoctor?.name || "Not selected"}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5">
                      <p className="mb-3 text-sm text-slate-200">Time Slots</p>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {timeSlots.map((slot) => {
                          const active = booking.time === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setField("time", slot)}
                              className={`rounded-xl border px-3 py-2 text-sm transition ${
                                active
                                  ? "border-cyan-200/75 bg-cyan-300/12 text-cyan-100"
                                  : "border-cyan-200/20 bg-[#0b1528]/62 text-slate-300 hover:border-cyan-200/40"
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
                  <form onSubmit={submitContact}>
                    <p className="mb-4 text-sm text-slate-300">Step 3: Patient contact details</p>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-sm text-slate-200">Full Name</label>
                        <input
                          type="text"
                          className="input-shell"
                          value={booking.name}
                          onChange={(event) => setField("name", event.target.value)}
                          placeholder="Patient full name"
                        />
                      </div>
                      <div>
                        <label className="mb-2 block text-sm text-slate-200">Phone</label>
                        <input
                          type="tel"
                          className="input-shell"
                          value={booking.phone}
                          onChange={(event) => setField("phone", event.target.value)}
                          placeholder="+91"
                        />
                      </div>
                    </div>

                    <div className="mt-4 grid gap-4">
                      <div>
                        <label className="mb-2 block text-sm text-slate-200">Email</label>
                        <input
                          type="email"
                          className="input-shell"
                          value={booking.email}
                          onChange={(event) => setField("email", event.target.value)}
                          placeholder="name@example.com"
                        />
                      </div>
                      <div>
                        <label className="mb-2 block text-sm text-slate-200">Concern Summary</label>
                        <textarea
                          className="input-shell min-h-[95px] resize-none"
                          value={booking.concern}
                          onChange={(event) => setField("concern", event.target.value)}
                          placeholder="Any diagnosis notes or key symptoms"
                        />
                      </div>
                    </div>

                    {error ? <p className="mt-4 text-sm text-rose-300">{error}</p> : null}

                    <div className="mt-6 flex flex-wrap justify-between gap-3">
                      <button
                        type="button"
                        onClick={previousStep}
                        className="pill-btn-outline px-5 py-2.5 text-sm font-medium"
                      >
                        Back
                      </button>
                      <button type="submit" className="pill-btn px-6 py-2.5 text-sm font-semibold">
                        Send Request
                      </button>
                    </div>
                  </form>
                ) : null}

                {step === 4 ? (
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200/30 bg-cyan-300/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-cyan-100">
                      <CheckCircle2 className="h-4 w-4" />
                      Request Recorded
                    </div>
                    <h4 className="mt-4 text-2xl font-semibold text-white">Thank You for Booking with ONCOMAX</h4>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      Your consultation intent has been prepared for Google Workspace scheduling.
                      Use either action below to create a calendar event or draft your confirmation email.
                    </p>

                    <div className="mt-5 rounded-2xl border border-cyan-200/20 bg-[#0b1528]/58 p-4 text-sm text-slate-200">
                      <p className="font-semibold text-cyan-100">Confirmation ID: {confirmationId}</p>
                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        <p className="inline-flex items-center gap-2"><Stethoscope className="h-4 w-4 text-cyan-300" /> {booking.doctor}</p>
                        <p className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4 text-cyan-300" /> {formatDateHuman(booking.date)}</p>
                        <p className="inline-flex items-center gap-2"><Clock3 className="h-4 w-4 text-cyan-300" /> {booking.time}</p>
                        <p className="inline-flex items-center gap-2"><Mail className="h-4 w-4 text-cyan-300" /> {booking.email}</p>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={calendarUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="pill-btn inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
                      >
                        Create Google Calendar Event
                      </a>
                      <a
                        href={gmailUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="pill-btn-outline inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
                      >
                        Draft Gmail Confirmation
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
                  {error ? <p className="mt-5 text-sm text-rose-300">{error}</p> : null}
                  <div className="mt-6 flex flex-wrap justify-between gap-3">
                    <button
                      type="button"
                      onClick={previousStep}
                      disabled={step === 1}
                      className="pill-btn-outline px-5 py-2.5 text-sm font-medium"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={nextStep}
                      className="pill-btn inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold"
                    >
                      Continue
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </>
              ) : null}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
