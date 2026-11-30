import type { Metadata } from "next";
import { DoctorProfile } from "../../../components/doctor-profile";
import { drSravaniProfile } from "../../../config/doctor-profiles";
import { SITE_URL } from "../../../config/site";

const title = "Dr. Sravani Bhogaraju | Maxillofacial & Head and Neck Oncologist | ONCOMAX";
const description =
  "Meet Dr. Sravani Bhogaraju, Maxillofacial and Head and Neck Oncologist with specialized Oral Oncology fellowship training at Kidwai Memorial Institute of Oncology. Explore her qualifications, clinical experience, and research contributions.";
const canonicalUrl = new URL(drSravaniProfile.path, SITE_URL).toString();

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
        url: drSravaniProfile.portrait.src,
        width: drSravaniProfile.portrait.width,
        height: drSravaniProfile.portrait.height,
        alt: drSravaniProfile.portrait.alt,
      },
    ],
  },
};

export default function SravaniProfilePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: drSravaniProfile.name,
    description: drSravaniProfile.hero.introduction,
    url: canonicalUrl,
    image: new URL(drSravaniProfile.portrait.src, SITE_URL).toString(),
    affiliation: drSravaniProfile.affiliations?.map((affiliation) => ({
      "@type": affiliation.type,
      name: affiliation.name,
    })) ?? {
      "@type": "Hospital",
      name: drSravaniProfile.currentAssociation,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <DoctorProfile profile={drSravaniProfile} />
    </>
  );
}
