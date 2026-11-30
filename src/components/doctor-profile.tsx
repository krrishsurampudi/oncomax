import Image from "next/image";
import {
  Activity,
  ArrowLeft,
  Bone,
  ChevronRight,
  ClipboardList,
  Cross,
  FlaskConical,
  Microscope,
  ScanFace,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import type { DoctorProfileData, ExpertiseIcon } from "../config/doctor-profiles";
import { AppointmentButton } from "./appointment-button";

const expertiseIcons: Record<ExpertiseIcon, LucideIcon> = {
  scan: ScanFace,
  microscope: Microscope,
  activity: Activity,
  stethoscope: Stethoscope,
  cross: Cross,
  bone: Bone,
  flask: FlaskConical,
  clipboard: ClipboardList,
};

function SectionHeading({
  eyebrow,
  title,
  description,
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  id: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8c6427]">{eyebrow}</p>
      <h2 id={id} className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-[#202020] sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#666666] sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}

function ProfessionalHighlights({ items }: { items: DoctorProfileData["highlights"] }) {
  return (
    <section aria-labelledby="highlights-heading" className="bg-[#f5f5f3] pb-20 sm:pb-24">
      <h2 id="highlights-heading" className="sr-only">Professional highlights</h2>
      <div className="section-shell grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
        {items.map((item) => (
          <article key={`${item.label}-${item.title}-${item.detail}`} className="rounded-2xl border border-[#e5e3df] bg-white p-5 shadow-[0_8px_24px_rgba(32,32,32,0.035)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8c6427]">{item.label}</p>
            <h3 className="mt-4 text-base font-semibold leading-snug text-[#202020]">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#666666]">{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function ExpertiseGrid({ items }: { items: DoctorProfileData["specializations"] }) {
  return (
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => {
        const Icon = expertiseIcons[item.icon];
        return (
          <article key={item.title} className="rounded-2xl border border-[#e5e3df] bg-white p-6">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#f7f2e9] text-[#a8792b]">
              <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.6} />
            </div>
            <h3 className="mt-5 text-lg font-semibold leading-snug text-[#202020]">{item.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#666666]">{item.description}</p>
          </article>
        );
      })}
    </div>
  );
}

function ExperienceTimeline({ items }: { items: DoctorProfileData["experience"] }) {
  return (
    <ol className="relative ml-2 mt-12 space-y-6 border-l border-[#d7c19a] pl-7 md:pl-10">
      {items.map((item) => (
        <li key={`${item.category}-${item.institution}`} className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[34px] top-8 h-3 w-3 rounded-full border-2 border-[#a8792b] bg-[#f5f5f3] md:-left-[46px]"
          />
          <article
            className={`rounded-2xl border p-6 sm:p-8 ${
              item.featured
                ? "border-[#d8bf91] bg-[#fcf8f0] shadow-[0_12px_30px_rgba(168,121,43,0.07)]"
                : "border-[#e5e3df] bg-white"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8c6427]">{item.category}</p>
              {item.period ? (
                <p className="rounded-full border border-[#e5e3df] bg-white px-3 py-1 text-xs font-semibold text-[#666666]">
                  {item.period}
                </p>
              ) : null}
            </div>
            <h3 className="mt-4 text-xl font-semibold leading-snug text-[#202020] sm:text-2xl">{item.institution}</h3>
            <p className="mt-2 text-sm font-semibold text-[#4c4c4c] sm:text-base">{item.role}</p>
            {item.description ? <p className="mt-4 text-sm leading-relaxed text-[#666666] sm:text-base">{item.description}</p> : null}
            {item.bullets ? (
              <ul className="mt-5 grid gap-3 text-sm leading-relaxed text-[#666666] md:grid-cols-2">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#a8792b]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </article>
        </li>
      ))}
    </ol>
  );
}

function ClinicalExposure({
  heading,
  introduction,
  items,
}: {
  heading: string;
  introduction?: string;
  items: NonNullable<DoctorProfileData["clinicalExposure"]>;
}) {
  return (
    <section aria-labelledby="clinical-exposure-heading" className="bg-white py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          id="clinical-exposure-heading"
          eyebrow="Clinical Experience"
          title={heading}
          description={introduction}
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article key={item.title} className="rounded-2xl border border-[#e5e3df] bg-[#f5f5f3] p-6">
              <span aria-hidden="true" className="mb-5 block h-1 w-10 rounded-full bg-[#a8792b]" />
              <h3 className="text-lg font-semibold leading-snug text-[#202020]">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#666666]">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrainingHighlight({
  heading,
  institution,
  description,
}: NonNullable<DoctorProfileData["trainingHighlight"]>) {
  return (
    <section aria-labelledby="training-highlight-heading" className="bg-[#f5f5f3] py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading id="training-highlight-heading" eyebrow="Advanced Training" title={heading} />
        <article className="mt-10 rounded-3xl border border-[#d8bf91] bg-white p-7 shadow-[0_12px_30px_rgba(168,121,43,0.07)] sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8c6427]">Specialist Institution</p>
          <h3 className="mt-4 text-2xl font-semibold text-[#202020]">{institution}</h3>
          <p className="mt-4 max-w-4xl text-base leading-relaxed text-[#666666]">{description}</p>
        </article>
      </div>
    </section>
  );
}

function EducationTimeline({
  items,
  layout,
}: {
  items: DoctorProfileData["qualifications"];
  layout?: DoctorProfileData["educationLayout"];
}) {
  const cards = layout === "cards";
  return (
    <ol className={cards ? "mt-10 space-y-4" : "relative ml-2 mt-10 space-y-6 border-l border-[#d7c19a] pl-8"}>
      {items.map((item) => (
        <li key={item.title} className={cards ? "" : "relative"}>
          {!cards ? (
            <span aria-hidden="true" className="absolute -left-[38px] top-2 h-3 w-3 rounded-full border-2 border-[#a8792b] bg-white" />
          ) : null}
          <div className={cards ? `rounded-2xl border p-6 ${item.featured ? "border-[#d8bf91] bg-[#fcf8f0]" : "border-[#e5e3df] bg-white"}` : ""}>
            <h3 className="text-xl font-semibold text-[#202020]">{item.title}</h3>
            {item.institution ? <p className="mt-2 text-base leading-relaxed text-[#666666]">{item.institution}</p> : null}
            {item.detail ? <p className="mt-2 text-sm leading-relaxed text-[#666666]">{item.detail}</p> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}

function SurgicalExpertise({
  items,
  heading,
}: {
  items: NonNullable<DoctorProfileData["surgicalExpertise"]>;
  heading?: string;
}) {
  return (
    <section aria-labelledby="surgical-expertise-heading" className="bg-white py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          id="surgical-expertise-heading"
          eyebrow="Surgical Expertise"
          title={heading || <>Focused on Advanced Oncological & <span className="text-[#a8792b]">Reconstructive Surgery.</span></>}
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {items.map((item, index) => {
            const Icon = expertiseIcons[item.icon];
            return (
              <article
                key={item.title}
                className="relative overflow-hidden rounded-3xl border border-[#e5e3df] bg-[#f5f5f3] p-7 sm:p-9"
              >
                <span aria-hidden="true" className="absolute right-6 top-3 text-5xl font-semibold text-[#a8792b]/10">
                  0{index + 1}
                </span>
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-[#a8792b] shadow-sm">
                  <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.6} />
                </div>
                <h3 className="mt-7 text-xl font-semibold leading-snug text-[#202020]">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#666666]">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function PublicationGrid({ items }: { items: DoctorProfileData["publications"] }) {
  return (
    <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <article key={item.title} className="flex flex-col rounded-2xl border border-[#e5e3df] bg-white p-6 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a8792b]">
            Publication {String(index + 1).padStart(2, "0")}
          </p>
          <h3 className="mt-5 flex-1 text-lg font-semibold leading-snug text-[#202020]">{item.title}</h3>
          <div className="mt-6 border-t border-[#e5e3df] pt-4">
            <p className="text-sm font-semibold leading-relaxed text-[#4c4c4c]">{item.journal}</p>
            {item.detail ? <p className="mt-1 text-sm leading-relaxed text-[#666666]">{item.detail}</p> : null}
          </div>
        </article>
      ))}
    </div>
  );
}

function highlightPhrases(text: string, phrases: string[]): ReactNode[] {
  const pattern = new RegExp(
    `(${phrases.map((phrase) => phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
    "g",
  );
  return text.split(pattern).map((part, index) =>
    phrases.includes(part) ? (
      <span key={index} className="font-medium text-[#a8792b]">{part}</span>
    ) : (
      part
    ),
  );
}

export function DoctorProfile({ profile }: { profile: DoctorProfileData }) {
  return (
    <main id="top" className="overflow-hidden bg-[#f5f5f3] text-[#202020]">
      <section aria-labelledby="doctor-name" className="bg-[#f5f5f3] pb-16 pt-28 sm:pb-20 sm:pt-36">
        <div className="section-shell grid items-center gap-12 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20">
          <div>
            <a href="/#doctors" className="inline-flex items-center gap-2 text-sm font-semibold text-[#666666] transition hover:text-[#0066cc]">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              Our Doctors
            </a>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-[#8c6427]">{profile.specialtyLabel}</p>
            <h1 id="doctor-name" className="mt-4 text-[clamp(2.35rem,5vw,4.2rem)] font-semibold leading-[1.08] tracking-tight">
              {profile.name}
            </h1>
            <p className="mt-4 text-base font-semibold leading-relaxed text-[#424242] sm:text-lg">{profile.designation}</p>
            {profile.hospitalAssociation ? (
              <div className="mt-2 space-y-1 text-sm leading-relaxed text-[#666666]">
                <p>
                  Professional Team: <span className="font-semibold text-[#202020]">{profile.currentAssociation}</span>
                </p>
                <p>
                  Hospital Association: <span className="font-semibold text-[#202020]">{profile.hospitalAssociation}</span>
                </p>
              </div>
            ) : (
              <p className="mt-1 text-sm leading-relaxed text-[#666666]">
                Currently associated with <span className="font-semibold text-[#202020]">{profile.currentAssociation}</span>
              </p>
            )}

            <h2 className="mt-9 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
              {profile.hero.headline}
              <br />
              <span className="text-[#a8792b]">{profile.hero.accent}</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#555555]">{profile.hero.introduction}</p>
            {profile.hero.supporting ? (
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#666666]">{profile.hero.supporting}</p>
            ) : null}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <AppointmentButton
                doctorName={profile.name}
                appointmentLink={profile.appointmentLink}
                className="pill-btn inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold"
              >
                Book an Appointment
                <ChevronRight aria-hidden="true" className="h-4 w-4" />
              </AppointmentButton>
              <a
                href={profile.biography.length ? "#about-doctor" : "#expertise-heading"}
                className="inline-flex items-center justify-center gap-1 px-2 py-3 text-sm font-semibold text-[#0066cc] hover:underline"
              >
                {profile.heroProfileLinkLabel || (profile.biography.length ? "Explore Professional Profile" : "Explore Clinical Focus")}
                <ChevronRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
            {!profile.appointmentLink ? (
              <p className="mt-3 text-xs leading-relaxed text-[#666666]">
                Request through ONCOMAX; availability is confirmed separately.
              </p>
            ) : null}
          </div>

          <div className="relative mx-auto w-full max-w-[460px]">
            <div aria-hidden="true" className="absolute -inset-3 rounded-[2.25rem] border border-[#cdae79] sm:-inset-4" />
            <div className="relative overflow-hidden rounded-[1.75rem] bg-[#e9e6df] shadow-[0_24px_70px_rgba(32,32,32,0.12)]">
              <Image
                src={profile.portrait.src}
                alt={profile.portrait.alt}
                width={profile.portrait.width}
                height={profile.portrait.height}
                sizes="(max-width: 767px) 90vw, (max-width: 1200px) 42vw, 460px"
                priority
                className={`${profile.portrait.width > profile.portrait.height ? "aspect-[4/3]" : "aspect-[3/4]"} w-full object-cover`}
              />
            </div>
          </div>
        </div>
      </section>

      {profile.highlights.length ? <ProfessionalHighlights items={profile.highlights} /> : null}

      {profile.biography.length ? (
        <section id="about-doctor" aria-labelledby="about-doctor-heading" className="scroll-mt-20 bg-white py-20 sm:py-28">
          <div className="section-shell grid gap-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16">
            <SectionHeading
              id="about-doctor-heading"
              eyebrow="About the Doctor"
              title={profile.biographyHeading || <>Dedicated to <span className="text-[#a8792b]">Precision.</span> Committed to Care.</>}
            />
            <div className="space-y-5 text-base leading-[1.85] text-[#666666]">
              {profile.biography.map((paragraph) => (
                <p key={paragraph}>
                  {profile.biographyHighlights?.length
                    ? highlightPhrases(paragraph, profile.biographyHighlights)
                    : paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section aria-labelledby="expertise-heading" className="bg-[#f5f5f3] py-20 sm:py-28">
        <div className="section-shell">
          <SectionHeading
            id="expertise-heading"
            eyebrow="Clinical Focus"
            title={profile.expertiseHeading || "Areas of Clinical Expertise"}
            description={profile.expertiseIntroduction || "Specialized training and clinical experience across oncology and maxillofacial care."}
          />
          <ExpertiseGrid items={profile.specializations} />
        </div>
      </section>

      {profile.clinicalExposure?.length ? (
        <ClinicalExposure
          heading={profile.clinicalExposureHeading || "Clinical Experience"}
          introduction={profile.clinicalExposureIntroduction}
          items={profile.clinicalExposure}
        />
      ) : null}

      {profile.surgicalExpertise?.length ? (
        <SurgicalExpertise items={profile.surgicalExpertise} heading={profile.surgicalExpertiseHeading} />
      ) : null}

      <section aria-labelledby="experience-heading" className="bg-[#f5f5f3] pb-20 sm:pb-28">
        <div className="section-shell">
          <SectionHeading
            id="experience-heading"
            eyebrow="Professional Journey"
            title={profile.experienceHeading || <>Experience and <span className="text-[#a8792b]">Clinical Training.</span></>}
            description={profile.experienceIntroduction || "A professional journey spanning hospital practice, specialized fellowship training and clinical observerships."}
          />
          <ExperienceTimeline items={profile.experience} />
        </div>
      </section>

      {profile.qualifications.length ? (
        <section aria-labelledby="education-heading" className="bg-white py-20 sm:py-28">
          <div className="section-shell grid gap-8 md:grid-cols-2 md:gap-16">
            <SectionHeading id="education-heading" eyebrow="Education" title={profile.educationHeading || "Academic Foundation"} />
            <EducationTimeline items={profile.qualifications} layout={profile.educationLayout} />
          </div>
        </section>
      ) : null}

      {profile.trainingHighlight ? <TrainingHighlight {...profile.trainingHighlight} /> : null}

      {profile.teamApproach.length ? (
        <section aria-labelledby="team-approach-heading" className="bg-[#f5f5f3] py-20 sm:py-28">
          <div className="section-shell grid gap-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-16">
            <SectionHeading
              id="team-approach-heading"
              eyebrow="Team ONCOMAX"
              title={profile.teamApproachHeading || "Multidisciplinary Care"}
            />
            <div className="space-y-5 border-l-2 border-[#cdae79] pl-6 text-base leading-[1.85] text-[#555555] sm:pl-8 sm:text-lg">
              {profile.teamApproach.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {profile.teamDisciplines?.length ? (
                <div className="pt-2">
                  <p className="text-sm font-semibold text-[#202020]">Disciplines involved in multidisciplinary cancer care</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {profile.teamDisciplines.map((discipline) => (
                      <li key={discipline} className="rounded-full border border-[#e5e3df] bg-white px-3 py-1.5 text-xs font-medium text-[#555555]">
                        {discipline}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {profile.researchIntroduction || profile.publications.length ? (
        <section aria-labelledby="research-heading" className="bg-[#f5f5f3] py-20 sm:py-28">
          <div className="section-shell">
            <SectionHeading
              id="research-heading"
              eyebrow="Research & Publications"
              title={profile.researchHeading || <>Contributing to Research. <span className="text-[#a8792b]">Advancing Clinical Knowledge.</span></>}
              description={profile.researchIntroduction}
            />
            <PublicationGrid items={profile.publications} />
          </div>
        </section>
      ) : null}

      {profile.languages.length ? (
        <section aria-labelledby="languages-heading" className="bg-white py-20 sm:py-24">
          <div className="section-shell grid gap-8 md:grid-cols-2 md:items-center md:gap-16">
            <SectionHeading id="languages-heading" eyebrow="Languages" title="Communication Without Barriers" />
            <ul className="flex flex-wrap gap-3">
              {profile.languages.map((language) => (
                <li key={language} className="rounded-full border border-[#e5e3df] bg-[#f5f5f3] px-5 py-2.5 text-sm font-semibold text-[#4c4c4c]">
                  {language}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section aria-labelledby="care-heading" className="bg-[#efeee9] py-20 sm:py-28">
        <div className="section-shell grid gap-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-16">
          <SectionHeading
            id="care-heading"
            eyebrow="Patient-Centred Care"
            title={profile.patientApproachHeading || <>Care That Begins With <span className="text-[#a8792b]">Understanding.</span></>}
          />
          <div className="border-l-2 border-[#cdae79] pl-6 text-base leading-[1.85] text-[#555555] sm:pl-8 sm:text-lg">
            {profile.patientApproach.map((paragraph) => <p key={paragraph} className="mb-4 last:mb-0">{paragraph}</p>)}
          </div>
        </div>
      </section>

      <section aria-labelledby="appointment-heading" className="bg-white py-20 sm:py-28">
        <div className="section-shell">
          <div className="grid gap-8 rounded-[2rem] border border-[#e5e3df] bg-[#f5f5f3] p-8 sm:p-12 md:grid-cols-[1fr_auto] md:items-center md:gap-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8c6427]">Appointments</p>
              <h2 id="appointment-heading" className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-[#202020] sm:text-4xl">
                {profile.appointmentHeading || `Connect With ${profile.name}`}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#666666]">
                {profile.appointmentIntroduction || `To enquire about consultation availability, connect with ${profile.currentAssociation}.`}
              </p>
              {!profile.appointmentLink ? (
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#666666]">
                  The button opens the ONCOMAX request form. Send the prepared email to enquire; an appointment is not confirmed until the team responds.
                </p>
              ) : null}
            </div>
            <div className="flex flex-col gap-3">
              <AppointmentButton
                doctorName={profile.name}
                appointmentLink={profile.appointmentLink}
                className="pill-btn inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold"
              >
                Book an Appointment
                <ChevronRight aria-hidden="true" className="h-4 w-4" />
              </AppointmentButton>
              <a href={profile.appointmentSecondaryHref || "/#doctors"} className="pill-btn-outline inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold">
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                {profile.appointmentSecondaryLabel || profile.backToDoctorsLabel || "Back to Doctors"}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
