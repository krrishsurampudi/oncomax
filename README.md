# ONCOMAX

## Site settings

Doctors, the booking email, and the 24/7 emergency number live in `src/config/site.ts`.

### Doctor profiles

Doctor profile content is in `src/config/doctor-profiles.ts`. Dr. Sravani
Bhogaraju's approved portrait is `public/images/dr-sravani-bhogaraju.webp`;
Dr. Kesha Abhishek's is `public/images/dr-kesha-abhishek.webp`; Dr. B. Arvind's
is `public/images/dr-b-arvind.webp`; Dr. Karthik's is
`public/images/dr-karthik.webp`. Replace any portrait only with an approved
photograph. Additional doctor profiles can reuse the
shared `DoctorProfile` component, then set `profileHref` and `image` on their
entry in `src/config/site.ts` to link them from the homepage.
Set `imageFraming` to `"head-and-shoulders"` for an elevated crop in the
standard homepage portrait frame, as used for Dr. B. Arvind.

Set `appointmentLink` in the profile data only when a direct booking URL has
been verified. While it is `null`, profile buttons open the ONCOMAX request
flow with that doctor selected, not an Omega Hospitals booking page. The
visitor must send the prepared email; the form does not itself send or confirm
an appointment.

### Hero background video

The homepage uses `public/videos/hero-oncomax.mp4` as a full-screen background
behind the hero message. The video loops silently beneath a translucent light
overlay; it pauses when a visitor opens booking or prefers reduced motion.
Replace this MP4 to update the hero background video.

### Clinical services and About

The homepage About section includes a patient-friendly explanation of oral
oncology, linked to the National Cancer Institute. Service videos play silently
while a mouse hovers over their card and pause when the mouse leaves. Touch
devices and visitors who prefer reduced motion get native video controls for
manual playback instead of automatic playback. Opening booking pauses service
videos; closing it does not automatically restart them.

### Google Workspace booking

Each doctor has a `googleBookingUrl`. To enable live booking for a doctor:

1. In Google Calendar, create an **Appointment schedule** for the doctor.
2. Open it → **Share** → **Website embed**, and copy the iframe `src` URL
   (`https://calendar.google.com/calendar/appointments/schedules/...`).
3. Paste it into that doctor's `googleBookingUrl`.

Doctors with an empty URL use the request form. The visitor must send the
prepared Gmail draft to enquire; a calendar event alone is not a booking.

### Emergency number

Set `EMERGENCY_PHONE` to replace the header's non-clickable, pending placeholder with a call link and show the footer number.
The header is transparent at the top and uses a translucent backdrop while
scrolling so navigation stays readable.

## Hostinger deployment

This project is configured for static export deployment.

### One-command prep

Run:

```bash
npm run hostinger:prepare
```

This command will:

1. Build the site.
2. Verify Hostinger-required output.
3. Create a deploy-ready folder at hostinger-package.

### Manual commands

If needed, you can run each step separately:

```bash
npm run build
npm test
npm run hostinger:check
node scripts/make-hostinger-package.mjs
```

### Upload to Hostinger

1. Open Hostinger hPanel -> Files -> File Manager.
2. Open public_html (or your domain document root).
3. Remove previous _next and old site files.
4. Upload the contents of hostinger-package (not the folder itself).
5. Hard refresh your domain in browser.

### Notes

1. Do not deploy .next.
2. Deploy static files from out or hostinger-package only.
3. If deploying to a subfolder path instead of root domain, update basePath in Next config first.