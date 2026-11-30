"use client";

import {
  CheckCircle2,
  ChevronRight,
  ShieldPlus,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useBooking } from "../components/booking-provider";
import { doctors } from "../config/site";

// Bump when replacing a video file so browsers don't keep showing the cached copy.
const VIDEO_VERSION = "20261130";

type Service = {
  title: string;
  description: string;
  highlights: string[];
  video?: string;
  image?: string;
};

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
    video: `/videos/onco-mapping.mp4?v=${VIDEO_VERSION}`,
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
    video: `/videos/fracture-repair.mp4?v=${VIDEO_VERSION}`,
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
    image: "/images/Microvascular Jaw and Facial Soft Tissue Reconstruction-clean.png",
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

export default function Home() {
  const { bookingOpen, openBooking } = useBooking();
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const serviceMediaRef = useRef<HTMLDivElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean | null>(null);
  const [hasTouchInput, setHasTouchInput] = useState(false);
  const showServiceVideoControls = hasTouchInput || prefersReducedMotion === true;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touchInput = window.matchMedia("(any-pointer: coarse), (hover: none)");
    const updatePreference = () => {
      setPrefersReducedMotion(preference.matches);
      setHasTouchInput(touchInput.matches);
    };

    updatePreference();
    preference.addEventListener("change", updatePreference);
    touchInput.addEventListener("change", updatePreference);
    return () => {
      preference.removeEventListener("change", updatePreference);
      touchInput.removeEventListener("change", updatePreference);
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion === null) return;

    const video = heroVideoRef.current;
    if (!video) return;

    if (prefersReducedMotion || bookingOpen) {
      video.pause();
      return;
    }

    void video.play().catch((error: unknown) => {
      console.warn("Unable to play ONCOMAX background video:", error);
    });

    return () => video.pause();
  }, [bookingOpen, prefersReducedMotion]);

  useEffect(() => {
    if (!bookingOpen && prefersReducedMotion === false) return;

    serviceMediaRef.current?.querySelectorAll("video").forEach((video) => {
      video.pause();
    });
  }, [bookingOpen, prefersReducedMotion]);

  return (
    <>
      <main id="top" className="relative overflow-hidden">
        <section className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#f5f5f7]">
          <video
            ref={heroVideoRef}
            className="absolute inset-0 z-0 h-full w-full object-cover object-center"
            src={`/videos/hero-oncomax.mp4?v=${VIDEO_VERSION}`}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            tabIndex={-1}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#f5f5f7]/30 via-[#f5f5f7]/20 to-[#f5f5f7]/40"
          />
          <div
            className="relative z-10 mx-auto flex min-h-[100svh] w-[min(1000px,92vw)] flex-col items-center justify-center pb-16 pt-24 text-center"
          >
            <h1
              data-hero-rise="0.08"
              className="text-[clamp(1.75rem,8vw,2.6rem)] font-semibold leading-[1.04] tracking-tight text-[#1d1d1f] sm:text-6xl lg:text-[5.25rem]"
            >
              Precision surgery.
              <br />
              <span className="hero-accent">Compassionate care.</span>
            </h1>
            <div
              data-hero-rise="0.24"
              className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-7"
            >
              <button
                type="button"
                onClick={() => openBooking()}
                className="pill-btn inline-flex items-center justify-center px-7 py-3.5 text-base font-semibold"
              >
                Book an appointment
              </button>
              <a
                href="#services"
                className="inline-flex items-center gap-1 text-base font-semibold text-[#0066cc] transition hover:gap-2"
              >
                Explore services
                <ChevronRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        <section id="services" className="scroll-mt-16 bg-[#f5f5f7] py-20 sm:py-28">
          <div className="section-shell">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#806025]">
                Core Specialties
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#1d1d1f] sm:text-4xl">
                Clinical Services
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#515154] sm:text-lg">
                Explore the treatments and specialist services offered by ONCOMAX.
              </p>
            </div>

            <div ref={serviceMediaRef} className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="overflow-hidden rounded-3xl border border-[#e5e5e7] bg-white"
                  onPointerEnter={(event) => {
                    if (event.pointerType !== "mouse" || bookingOpen || prefersReducedMotion !== false) return;

                    const video = event.currentTarget.querySelector("video");
                    if (!video) return;

                    void video.play().catch((error: unknown) => {
                      if (error instanceof DOMException && error.name === "AbortError") return;
                      console.warn("Unable to play ONCOMAX service video:", error);
                    });
                  }}
                  onPointerLeave={(event) => {
                    if (event.pointerType === "mouse") {
                      event.currentTarget.querySelector("video")?.pause();
                    }
                  }}
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#081421] md:aspect-[16/9]">
                    {service.video ? (
                      <video
                        className="h-full w-full object-cover object-center"
                        src={service.video}
                        muted
                        loop
                        playsInline
                        controls={showServiceVideoControls}
                        preload="metadata"
                        aria-hidden={!showServiceVideoControls}
                        aria-label={`${service.title} video`}
                        tabIndex={showServiceVideoControls ? 0 : -1}
                      />
                    ) : service.image ? (
                      <img
                        className="h-full w-full object-cover object-center"
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-[#e8e8ed] text-[#806025]">
                        <ShieldPlus className="h-12 w-12" />
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-[#1d1d1f]">{service.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#515154]">{service.description}</p>
                    <ul className="mt-5 space-y-2 text-sm leading-relaxed text-[#515154]">
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#806025]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-16 bg-white py-20 sm:py-28">
          <div className="section-shell grid gap-6 md:grid-cols-2 md:gap-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#806025]">About ONCOMAX</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#1d1d1f] sm:text-4xl">
                Where Surgical Precision Meets Oncology Discipline
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-relaxed text-[#515154] md:pt-8 sm:text-lg">
              Based in Hyderabad, ONCOMAX is dedicated to complex maxillofacial and oncologic surgery.
              Our integrated team handles trauma reconstruction, oral oncology, and head and neck
              oncology pathways with a protocol-driven, patient-centered model. Every plan is designed
              to protect function, reduce uncertainty, and improve long-term quality of life.
            </p>

            <div className="rounded-3xl border border-[#e5e5e7] bg-[#f5f5f7] p-6 sm:col-span-2 sm:p-8">
              <h3 className="text-xl font-semibold text-[#1d1d1f]">What is oral oncology?</h3>
              <p className="mt-3 max-w-4xl text-base leading-relaxed text-[#515154]">
                Oral oncology is the area of cancer care focused on cancers of the mouth,
                including the lips, tongue, gums, inner cheeks, floor of the mouth, and hard
                palate. Care starts with a specialist examination and, when needed, a biopsy
                to confirm the diagnosis.
              </p>
              <p className="mt-3 max-w-4xl text-base leading-relaxed text-[#515154]">
                Treatment depends on the cancer&apos;s location and stage and may include
                surgery, radiation therapy, or medicines as part of a coordinated care plan.
                Reconstruction, rehabilitation, and follow-up also support recovery,
                including speech, chewing, and swallowing.
              </p>
              <a
                href="https://www.cancer.gov/types/head-and-neck/patient/adult/lip-mouth-treatment-pdq"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex text-sm font-semibold text-[#0066cc] hover:underline"
              >
                Learn more about oral cavity cancer from the National Cancer Institute
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </section>

        <section id="doctors" className="scroll-mt-16 bg-[#f5f5f7] py-20 sm:py-28">
          <div className="section-shell">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#806025]">
                The ONCOMAX Team
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#1d1d1f] sm:text-4xl">
                Meet Our Doctors
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#515154] sm:text-lg">
                Consult with our specialists in head and neck oncology, maxillofacial surgery, trauma, and reconstruction.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {doctors.map((doctor) => {
                const initials = doctor.name
                  .replace(/^Dr\.\s*/, "")
                  .split(/\s+/)
                  .map((part) => part[0])
                  .join("");

                return (
                  <article
                    key={doctor.name}
                    className="flex flex-row overflow-hidden rounded-3xl border border-[#e5e5e7] bg-white sm:flex-col"
                  >
                    {doctor.image ? (
                      <div className="relative min-h-[11rem] w-24 shrink-0 self-stretch overflow-hidden bg-[#e8e8ed] sm:aspect-[4/3] sm:h-auto sm:min-h-0 sm:w-full sm:self-auto lg:aspect-auto lg:h-48">
                        <img
                          src={doctor.image}
                          alt={`Portrait of ${doctor.name}`}
                          width={doctor.imageWidth || 768}
                          height={doctor.imageHeight || 1024}
                          loading="lazy"
                          className={`absolute inset-0 h-full w-full object-cover ${doctor.imageFraming === "head-and-shoulders" ? "object-[center_8%] sm:object-[center_10%]" : "object-[center_22%] sm:object-[center_15%] lg:object-[center_30%]"}`}
                        />
                      </div>
                    ) : (
                      <div className="flex min-h-[11rem] w-24 shrink-0 self-stretch items-center justify-center bg-gradient-to-br from-[#102234] via-[#183b51] to-[#806025] p-2 sm:aspect-[4/3] sm:min-h-0 sm:w-full sm:self-auto sm:p-8 lg:aspect-auto lg:h-48">
                        <div
                          aria-hidden="true"
                          className="grid h-16 w-16 place-items-center rounded-full border border-white/40 bg-white/10 text-xl font-semibold tracking-wide text-white shadow-xl backdrop-blur-sm sm:h-28 sm:w-28 sm:text-3xl"
                        >
                          {initials}
                        </div>
                      </div>
                    )}
                    <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-6">
                      <h3 className="text-lg font-semibold leading-snug text-[#1d1d1f]">
                        {doctor.name}
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-[#515154] sm:mt-3">
                        {doctor.profile}
                      </p>
                      {doctor.profileHref ? (
                        <a
                          href={doctor.profileHref}
                          className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#0066cc] hover:underline sm:mt-4"
                        >
                          View profile <span className="sr-only">for {doctor.name}</span>
                          <ChevronRight aria-hidden="true" className="h-4 w-4" />
                        </a>
                      ) : null}
                      <button
                        type="button"
                        onClick={() => openBooking(doctor.name)}
                        className="pill-btn mt-4 inline-flex w-full items-center justify-center gap-1 whitespace-nowrap px-2 py-2.5 text-xs font-semibold sm:mt-6 sm:gap-2 sm:px-4 sm:text-sm"
                      >
                        Book a consultation
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
