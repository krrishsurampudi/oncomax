import type { Metadata } from "next";
import { DoctorProfile } from "../../../components/doctor-profile";
import { drArvindProfile } from "../../../config/doctor-profiles";
import { SITE_URL } from "../../../config/site";

const title = "Dr. B. Arvind | Oral and Maxillofacial Onco Surgeon | ONCOMAX";
const description =
  "Meet Dr. B. Arvind, Oral and Maxillofacial Oncosurgeon associated with PACE Hospitals, Hyderabad, and Team ONCOMAX. Learn about his Oral Oncosurgery fellowship at HCG Cancer Hospital, qualifications and expertise in oral oncology, facial reconstruction and maxillofacial surgery.";
const canonicalUrl = new URL(drArvindProfile.path, SITE_URL).toString();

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
        url: drArvindProfile.portrait.src,
        width: drArvindProfile.portrait.width,
        height: drArvindProfile.portrait.height,
        alt: drArvindProfile.portrait.alt,
      },
    ],
  },
};

export default function ArvindProfilePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: drArvindProfile.name,
    description: drArvindProfile.hero.introduction,
    url: canonicalUrl,
    image: new URL(drArvindProfile.portrait.src, SITE_URL).toString(),
    affiliation: drArvindProfile.affiliations?.map((affiliation) => ({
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
      <DoctorProfile profile={drArvindProfile} />
    </>
  );
}
