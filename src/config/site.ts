export type Doctor = {
  name: string;
  profile: string;
  profileHref?: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageFraming?: "head-and-shoulders";
  /**
   * Google Workspace "Appointment schedule" embed URL for this doctor.
   * In Google Calendar: open the appointment schedule → Share → Website embed → copy the iframe `src`.
   * It looks like: https://calendar.google.com/calendar/appointments/schedules/XXXX?gv=true
   * Leave empty to fall back to the request form (team confirms manually).
   */
  googleBookingUrl: string;
};

export const SITE_URL = "https://oncomax.in";
export const BOOKING_EMAIL = "appointments@oncomax.in";

// Set once the hospital confirms the 24/7 number; call buttons and footer number stay hidden while null.
// Example: { display: "+91 98765 43210", tel: "+919876543210" }
export const EMERGENCY_PHONE: { display: string; tel: string } | null = null;

export const drSravani = {
  name: "Dr. Sravani Bhogaraju",
  profile: "Consultant - Head and Neck Oncology & Maxillofacial Surgery",
  profileHref: "/doctors/dr-sravani-bhogaraju/",
  image: "/images/dr-sravani-bhogaraju.webp",
  googleBookingUrl: "",
} satisfies Doctor;

export const drKesha = {
  name: "Dr. Kesha Abhishek",
  profile: "Senior Consultant – Head & Neck Oncology and Maxillofacial Surgery",
  profileHref: "/doctors/dr-kesha-abhishek/",
  image: "/images/dr-kesha-abhishek.webp",
  imageWidth: 1672,
  imageHeight: 941,
  googleBookingUrl: "",
} satisfies Doctor;

export const drArvind = {
  name: "Dr. B. Arvind",
  profile: "Consultant - Head and Neck Oncology & Maxillofacial Surgery",
  profileHref: "/doctors/dr-b-arvind/",
  image: "/images/dr-b-arvind.webp",
  imageWidth: 768,
  imageHeight: 1152,
  imageFraming: "head-and-shoulders",
  googleBookingUrl: "",
} satisfies Doctor;

export const drKarthik = {
  name: "Dr. Karthik",
  profile: "Jr Consultant - Head and Neck Oncology & Maxillofacial Surgery",
  profileHref: "/doctors/dr-karthik/",
  image: "/images/dr-karthik.webp",
  imageWidth: 768,
  imageHeight: 922,
  imageFraming: "head-and-shoulders",
  googleBookingUrl: "",
} satisfies Doctor;

export const doctors: Doctor[] = [
  drKesha,
  drSravani,
  drArvind,
  drKarthik,
];

const GOOGLE_SCHEDULE_PREFIX = "https://calendar.google.com/calendar/appointments/";

/** Returns an embeddable URL, or null if the value is empty or not a Google appointment page. */
export function getGoogleBookingEmbedUrl(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed.startsWith(GOOGLE_SCHEDULE_PREFIX)) return null;

  const parsed = new URL(trimmed);
  parsed.searchParams.set("gv", "true");
  return parsed.toString();
}
