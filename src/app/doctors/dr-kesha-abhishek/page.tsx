import type { Metadata } from "next";
import { DoctorProfile } from "../../../components/doctor-profile";
import { drKeshaProfile } from "../../../config/doctor-profiles";
import { SITE_URL } from "../../../config/site";

const title = `${drKeshaProfile.name} | ${drKeshaProfile.designation} | ONCOMAX`;
const description =
  "Explore Dr. Kesha Abhishek's professional profile, including his qualifications in Oral and Maxillofacial Surgery, fellowship in Oral Oncology, experience at Cachar Cancer Hospital and Research Centre, and expertise in advanced head and neck oncological and reconstructive surgery.";
const canonicalUrl = new URL(drKeshaProfile.path, SITE_URL).toString();

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title,
    description,
    url: canonicalUrl,
    siteName: "ONCOMAX",
    type: "profile",
    images: [
      {
        url: drKeshaProfile.portrait.src,
        width: drKeshaProfile.portrait.width,
        height: drKeshaProfile.portrait.height,
        alt: drKeshaProfile.portrait.alt,
      },
    ],
  },
};

export default function KeshaProfilePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: drKeshaProfile.name,
    description: drKeshaProfile.hero.introduction,
    url: canonicalUrl,
    image: new URL(drKeshaProfile.portrait.src, SITE_URL).toString(),
    affiliation: {
      "@type": drKeshaProfile.affiliationType,
      name: drKeshaProfile.currentAssociation,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <DoctorProfile profile={drKeshaProfile} />
    </>
  );
}
