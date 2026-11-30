import type { Metadata } from "next";
import { DoctorProfile } from "../../../components/doctor-profile";
import { drKarthikProfile } from "../../../config/doctor-profiles";
import { SITE_URL } from "../../../config/site";

const title = "Dr. Karthik | Oral & Maxillofacial Surgeon and Oral Oncologist | ONCOMAX";
const description =
  "Meet Dr. Karthik, Oral and Maxillofacial Surgeon and Oral Oncologist at Team ONCOMAX, with specialist training in Oral Oncology and a clinical focus on head and neck cancer surgery and reconstruction.";
const canonicalUrl = new URL(drKarthikProfile.path, SITE_URL).toString();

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
        url: drKarthikProfile.portrait.src,
        width: drKarthikProfile.portrait.width,
        height: drKarthikProfile.portrait.height,
        alt: drKarthikProfile.portrait.alt,
      },
    ],
  },
};

export default function KarthikProfilePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: drKarthikProfile.name,
    description: drKarthikProfile.hero.introduction,
    url: canonicalUrl,
    image: new URL(drKarthikProfile.portrait.src, SITE_URL).toString(),
    affiliation: drKarthikProfile.affiliations?.map((affiliation) => ({
      "@type": affiliation.type,
      name: affiliation.name,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <DoctorProfile profile={drKarthikProfile} />
    </>
  );
}
