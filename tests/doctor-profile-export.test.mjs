import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { join } from "node:path";
import test from "node:test";

const output = join(process.cwd(), "out");
const profilePath = "/doctors/dr-sravani-bhogaraju/";
const canonicalUrl = `https://oncomax.in${profilePath}`;
const profileFile = join(output, "doctors", "dr-sravani-bhogaraju", "index.html");
const keshaPath = "/doctors/dr-kesha-abhishek/";
const keshaCanonicalUrl = `https://oncomax.in${keshaPath}`;
const keshaFile = join(output, "doctors", "dr-kesha-abhishek", "index.html");
const arvindPath = "/doctors/dr-b-arvind/";
const arvindCanonicalUrl = `https://oncomax.in${arvindPath}`;
const arvindFile = join(output, "doctors", "dr-b-arvind", "index.html");
const karthikPath = "/doctors/dr-karthik/";
const karthikCanonicalUrl = `https://oncomax.in${karthikPath}`;
const karthikFile = join(output, "doctors", "dr-karthik", "index.html");

function visibleText(html) {
  return html.replace(/<script\b[\s\S]*?<\/script>/gi, " ").replace(/<[^>]*>/g, " ");
}

test("the homepage hero omits the location label and retains its headline and actions", async () => {
  const home = await readFile(join(output, "index.html"), "utf8");
  const hero = home.match(/<main\b[^>]*>\s*<section\b[\s\S]*?<\/section>/)?.[0];
  assert.ok(hero, "homepage hero should be present");
  const text = visibleText(hero);
  assert.doesNotMatch(text, /ONCOMAX\s+Hyderabad/);
  assert.match(text, /Precision surgery\.[\s\S]*Compassionate care\./);
  assert.match(text, /Book an appointment/);
  assert.match(text, /Explore services/);
});

test("the header shows an emergency contact without a placeholder call link", async () => {
  for (const file of [join(output, "index.html"), profileFile]) {
    const html = await readFile(file, "utf8");
    const header = html.match(/<header\b[\s\S]*?<\/header>/)?.[0];
    assert.ok(header, "site header should be present");
    assert.match(visibleText(header), /24\/7 Emergency/);
    assert.doesNotMatch(header, />Book<\/button>/);

    if (header.includes("Number pending")) {
      assert.match(visibleText(header), /\+91 xxxxxxxxxxxx/);
      assert.doesNotMatch(header, /href="tel:/);
    } else {
      assert.match(header, /href="tel:\+?\d+/);
    }
  }
});

test("the footer keeps contact details without a consultation button", async () => {
  for (const file of [join(output, "index.html"), profileFile]) {
    const html = await readFile(file, "utf8");
    const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0];
    assert.ok(footer, "site footer should be present");
    assert.doesNotMatch(visibleText(footer), /Book Consultation/i);
    assert.match(footer, /aria-label="Footer navigation"/);
    assert.match(visibleText(footer), /Hyderabad, Telangana/);
  }
});

test("clinical services explain oral oncology and link to patient information", async () => {
  const home = await readFile(join(output, "index.html"), "utf8");
  const start = home.indexOf('id="about"');
  const end = home.indexOf("</section>", start);
  assert.ok(start >= 0 && end > start, "about section should be present");
  const about = home.slice(start, end);
  assert.match(about, /What is oral oncology\?/);
  assert.match(visibleText(about), /cancers of the mouth[\s\S]*biopsy[\s\S]*location and stage[\s\S]*rehabilitation/);
  assert.ok(about.includes('href="https://www.cancer.gov/types/head-and-neck/patient/adult/lip-mouth-treatment-pdq"'));
});

test("the homepage links to a statically exported profile and its portrait", async () => {
  const [home, profile, portrait] = await Promise.all([
    readFile(join(output, "index.html"), "utf8"),
    readFile(profileFile, "utf8"),
    stat(join(output, "images", "dr-sravani-bhogaraju.webp")),
  ]);

  assert.ok(home.includes(`href="${profilePath}"`));
  assert.match(profile, /<h1[^>]*>Dr\. Sravani Bhogaraju<\/h1>/);
  assert.ok(profile.includes('src="/images/dr-sravani-bhogaraju.webp"'));
  assert.ok(portrait.size > 0);
});

test("the exported profile has canonical metadata and separate verified affiliations", async () => {
  const profile = await readFile(profileFile, "utf8");
  assert.ok(profile.includes(`rel="canonical" href="${canonicalUrl}"`));

  const script = profile.match(/<script type="application\/ld\+json">([^<]+)<\/script>/);
  assert.ok(script, "physician structured data should be present");
  const data = JSON.parse(script[1]);
  assert.equal(data["@type"], "Physician");
  assert.equal(data.name, "Dr. Sravani Bhogaraju");
  assert.equal(data.url, canonicalUrl);
  assert.deepEqual(data.affiliation, [
    { "@type": "Organization", name: "Team ONCOMAX" },
    { "@type": "Hospital", name: "Omega Hospitals" },
  ]);
});

test("Dr. Sravani's timeline orders appointments, fellowship and education without dates", async () => {
  const profile = await readFile(profileFile, "utf8");
  const start = profile.indexOf('aria-labelledby="experience-heading"');
  const end = profile.indexOf("</section>", start);
  assert.ok(start >= 0 && end > start, "experience timeline should be present");
  const timeline = profile.slice(start, end);
  const current = timeline.indexOf("Hospital Association");
  const previous = timeline.indexOf("Previous Professional Experience");
  const fellowship = timeline.indexOf("Specialized Fellowship");
  const education = timeline.indexOf(">Education</p>");

  assert.ok(current >= 0 && current < previous && previous < fellowship && fellowship < education);
  assert.match(timeline.slice(current, previous), /Omega Hospitals/);
  assert.match(timeline.slice(previous, fellowship), /KIMS Hospitals, Secunderabad[\s\S]*Head and Neck Oncology/);
  assert.match(timeline.slice(fellowship, education), /Kidwai Memorial Institute of Oncology, Bengaluru/);
  assert.match(timeline.slice(education), /Kaloji Narayana Rao University of Health Sciences/);
  assert.doesNotMatch(visibleText(profile), /\b(?:19|20)\d{2}\b|\b\d+\s*(?:years?|months?|weeks?|days?)\b/i);
});

test("Dr. Sravani's profile includes updated qualifications, exposure, publications and patient care", async () => {
  const profile = await readFile(profileFile, "utf8");

  const highlightsStart = profile.indexOf('aria-labelledby="highlights-heading"');
  const highlightsEnd = profile.indexOf("</section>", highlightsStart);
  assert.ok(highlightsStart >= 0 && highlightsEnd > highlightsStart, "professional highlights should be present");
  const highlights = profile.slice(highlightsStart, highlightsEnd);
  assert.equal((highlights.match(/<article\b/g) || []).length, 5);
  assert.match(highlights, /Omega Hospitals, Banjara Hills[\s\S]*KIMS Hospitals, Secunderabad[\s\S]*Kidwai Memorial Institute of Oncology, Bengaluru[\s\S]*Kaloji Narayana Rao University of Health Sciences[\s\S]*Research &amp; Academic Publications/);
  assert.match(profile, /Team ONCOMAX \| Head &amp; Neck Oncology/);
  assert.match(profile, /Professional Team:[\s\S]*?Team ONCOMAX[\s\S]*?Hospital Association:[\s\S]*?Omega Hospitals/);
  assert.match(profile, /A Commitment to Advancing Oral and Head &amp; Neck Cancer Care/);
  assert.match(profile, /Oral Cavity Cancer Management/);
  assert.match(profile, /Oral Surgical Conditions/);
  assert.match(profile, /Clinical Experience &amp; Areas of Exposure/);
  assert.match(profile, /Primary tumour resections[\s\S]*Neck dissections[\s\S]*Pre-operative planning[\s\S]*Intra-operative assistance[\s\S]*Post-operative patient care/);
  assert.doesNotMatch(profile, /aria-labelledby="education-heading"/);
  assert.match(profile, /Master of Dental Surgery in Oral and Maxillofacial Surgery at Srisai College of Dental Surgery/);
  assert.match(profile, /A Multidisciplinary Approach to Cancer Care/);
  assert.match(profile, /Rehabilitation and Supportive Care/);
  assert.match(profile, /Care That Begins With Understanding/);
  assert.match(profile, /Take the First Step Towards Informed Cancer Care/);
  assert.match(profile, /href="\/#contact"[^>]*>[\s\S]*Contact Team ONCOMAX/);
  assert.match(profile, /Research &amp; Academic Contributions/);
  assert.equal((profile.replace(/<!-- -->/g, "").match(/Publication \d\d/g) || []).length, 5);
  assert.doesNotMatch(visibleText(profile), /\b(?:19|20)\d{2}\b|\b\d+\s*(?:years?|months?|weeks?|days?)\b/i);
});

test("the homepage links to Dr. Kesha's exported profile and original portrait", async () => {
  const [home, profile, portrait] = await Promise.all([
    readFile(join(output, "index.html"), "utf8"),
    readFile(keshaFile, "utf8"),
    stat(join(output, "images", "dr-kesha-abhishek.webp")),
  ]);

  assert.ok(home.includes(`href="${keshaPath}"`));
  assert.match(profile, /<h1[^>]*>Dr\. Kesha Abhishek<\/h1>/);
  assert.ok(profile.includes('src="/images/dr-kesha-abhishek.webp"'));
  assert.ok(profile.includes('aria-labelledby="education-heading"'));
  assert.ok(portrait.size > 0);
});

test("Dr. Kesha's profile uses verified association data and omits unverified sections", async () => {
  const profile = await readFile(keshaFile, "utf8");
  assert.ok(profile.includes(`rel="canonical" href="${keshaCanonicalUrl}"`));
  assert.ok(profile.includes("Currently associated with <span"));
  assert.match(profile, /Currently associated with <span[^>]*>Team ONCOMAX/);
  assert.match(profile, /Previous Professional Experience[\s\S]*?Cachar Cancer Hospital and Research Centre \(CCHRC\)/);
  assert.match(profile, /Specialized in Complex Head &amp; Neck Surgical Care/);
  assert.match(profile, /Infratemporal Fossa \(ITF\) Resections/);
  assert.match(profile, /Microvascular Reconstruction/);
  assert.match(profile, /Bachelor of Dental Surgery \(BDS\)[\s\S]*Master of Dental Surgery \(MDS\)[\s\S]*Fellowship in Oral Oncology[\s\S]*Certificate Course in Palliative Medicine/);
  assert.doesNotMatch(profile, /aria-labelledby="highlights-heading"|aria-labelledby="about-doctor-heading"/);
  assert.doesNotMatch(profile, /aria-labelledby="languages-heading"/);
  assert.doesNotMatch(profile, /aria-labelledby="research-heading"/);
  assert.equal((profile.match(/<h3[^>]*>Infratemporal Fossa \(ITF\) Resections<\/h3>/g) || []).length, 1);
  assert.equal((profile.match(/<h3[^>]*>Microvascular Reconstruction<\/h3>/g) || []).length, 1);

  const script = profile.match(/<script type="application\/ld\+json">([^<]+)<\/script>/);
  assert.ok(script, "physician structured data should be present");
  const data = JSON.parse(script[1]);
  assert.equal(data.name, "Dr. Kesha Abhishek");
  assert.equal(data.url, keshaCanonicalUrl);
  assert.deepEqual(data.affiliation, { "@type": "Organization", name: "Team ONCOMAX" });
});

test("the homepage links to Dr. B. Arvind's profile and supplied portrait", async () => {
  const [home, profile, portrait] = await Promise.all([
    readFile(join(output, "index.html"), "utf8"),
    readFile(arvindFile, "utf8"),
    stat(join(output, "images", "dr-b-arvind.webp")),
  ]);

  assert.ok(home.includes(`href="${arvindPath}"`));
  assert.match(profile, /<h1[^>]*>Dr\. B\. Arvind<\/h1>/);
  assert.ok(profile.includes('src="/images/dr-b-arvind.webp"'));
  assert.ok(profile.includes('aria-labelledby="education-heading"'));
  assert.ok(portrait.size > 0);
});

test("Dr. B. Arvind's profile includes verified credentials and omits unverified sections", async () => {
  const profile = await readFile(arvindFile, "utf8");
  assert.ok(profile.includes(`rel="canonical" href="${arvindCanonicalUrl}"`));
  assert.match(profile, /PACE Hospitals, Hyderabad \| Team ONCOMAX/);
  assert.match(profile, /HCG Cancer Hospital[\s\S]*?Fellowship in Oral Oncosurgery/);
  assert.match(profile, /Rajiv Gandhi University of Health Sciences \(RGUHS\)/);
  assert.match(profile, /Kamineni Institute of Dental Sciences/);
  assert.match(profile, /Oral and Head &amp; Neck Oncology/);
  assert.match(profile, /Advanced Oral Implantology/);
  assert.match(profile, /Precision Oral Surgery/);
  assert.match(profile, /Better Together\. Focused on Complete Cancer Care\./);
  assert.match(profile, /Precision, Clarity and Compassion\./);
  assert.doesNotMatch(profile, /aria-labelledby="languages-heading"/);
  assert.doesNotMatch(profile, /aria-labelledby="research-heading"/);

  const script = profile.match(/<script type="application\/ld\+json">([^<]+)<\/script>/);
  assert.ok(script, "physician structured data should be present");
  const data = JSON.parse(script[1]);
  assert.equal(data.name, "Dr. B. Arvind");
  assert.equal(data.url, arvindCanonicalUrl);
  assert.deepEqual(data.affiliation, [
    { "@type": "Hospital", name: "PACE Hospitals" },
    { "@type": "Organization", name: "Team ONCOMAX" },
  ]);
});

test("Dr. B. Arvind's profile presents his qualifications and fellowship clearly", async () => {
  const profile = await readFile(arvindFile, "utf8");

  const highlightsStart = profile.indexOf('aria-labelledby="highlights-heading"');
  const highlightsEnd = profile.indexOf("</section>", highlightsStart);
  assert.ok(highlightsStart >= 0 && highlightsEnd > highlightsStart, "professional highlights should be present");
  const highlights = profile.slice(highlightsStart, highlightsEnd);
  const highlightCards = [...highlights.matchAll(/<article\b[^>]*>[\s\S]*?<\/article>/g)]
    .map((match) => match[0]);
  const highlightTitles = highlightCards.map((card) => card.match(/<h3[^>]*>([^<]+)<\/h3>/)?.[1]);
  assert.deepEqual(highlightTitles, ["PACE Hospitals", "Fellowship in Oral Oncosurgery", "MDS", "BDS"]);
  assert.match(highlightCards[0], /Hyderabad \| Team ONCOMAX/);
  assert.match(highlightCards[1], /HCG Cancer Hospital, Bengaluru/);
  assert.match(highlightCards[2], /Oral and Maxillofacial Surgery/);
  assert.match(highlightCards[3], /Kamineni Institute of Dental Sciences/);
  assert.equal((highlights.match(/HCG Cancer Hospital/g) || []).length, 1);
  assert.equal((highlights.match(/Kamineni Institute of Dental Sciences/g) || []).length, 1);

  const heroStart = profile.indexOf('aria-labelledby="doctor-name"');
  const heroEnd = profile.indexOf("</section>", heroStart);
  assert.ok(heroStart >= 0 && heroEnd > heroStart, "profile introduction should be present");
  assert.match(
    visibleText(profile.slice(heroStart, heroEnd)),
    /His areas of expertise extend across oral and head and neck oncology, maxillofacial trauma/
  );

  const educationStart = profile.indexOf('aria-labelledby="education-heading"');
  const educationEnd = profile.indexOf("</section>", educationStart);
  assert.ok(educationStart >= 0 && educationEnd > educationStart, "education section should be present");
  const education = profile.slice(educationStart, educationEnd);
  const qualifications = [...education.matchAll(/<h3[^>]*>([^<]+)<\/h3>/g)].map((match) => match[1]);
  assert.deepEqual(qualifications, [
    "Fellowship in Oral Oncosurgery",
    "Master of Dental Surgery (MDS)",
    "Bachelor of Dental Surgery (BDS)",
  ]);

  const experienceStart = profile.indexOf('aria-labelledby="experience-heading"');
  const experienceEnd = profile.indexOf("</section>", experienceStart);
  assert.ok(experienceStart >= 0 && experienceEnd > experienceStart, "experience section should be present");
  const experience = profile.slice(experienceStart, experienceEnd);
  const fellowship = [...experience.matchAll(/<article\b[^>]*>[\s\S]*?<\/article>/g)]
    .map((match) => match[0])
    .find((article) => article.includes("HCG Cancer Hospital"));
  assert.ok(fellowship, "HCG fellowship should be present");
  assert.match(
    visibleText(fellowship),
    /Fellowship in Oral Oncosurgery[\s\S]*Bengaluru, Karnataka[\s\S]*Rajiv Gandhi University of Health Sciences \(RGUHS\)[\s\S]*surgical treatment of oral and head and neck cancers/
  );
  assert.doesNotMatch(fellowship, /<ul\b/);
});

test("the homepage links to Dr. Karthik's profile and supplied portrait", async () => {
  const [home, profile, portrait] = await Promise.all([
    readFile(join(output, "index.html"), "utf8"),
    readFile(karthikFile, "utf8"),
    stat(join(output, "images", "dr-karthik.webp")),
  ]);

  assert.ok(home.includes(`href="${karthikPath}"`));
  assert.ok(home.includes("<h3"));
  assert.match(home, /Dr\. Karthik/);
  assert.doesNotMatch(home, /Dr\. Karthik Raj/);
  assert.match(profile, /<h1[^>]*>Dr\. Karthik<\/h1>/);
  assert.ok(profile.includes('src="/images/dr-karthik.webp"'));
  assert.ok(portrait.size > 0);
});

test("Dr. Karthik's profile includes verified training and omits unverified details", async () => {
  const profile = await readFile(karthikFile, "utf8");
  assert.ok(profile.includes(`rel="canonical" href="${karthikCanonicalUrl}"`));
  assert.match(profile, /Team ONCOMAX \| Oral Oncology/);
  assert.match(profile, /Consultant - Head and Neck Oncology &amp; Maxillofacial Surgery/);
  assert.match(profile, /Advanced Specialization in Oral Oncology/);
  assert.match(profile, /SVS Institute of Dental Sciences/);
  assert.match(profile, /Kidwai Memorial Institute of Oncology/);
  assert.match(profile, /Surgical Expertise &amp; Clinical Focus/);
  assert.match(profile, /Early Cancer Detection[\s\S]*Tumour Ablation[\s\S]*Head and Neck Cancer Surgery[\s\S]*Facial Reconstruction[\s\S]*Jaw Reconstruction[\s\S]*Complex Facial Trauma/);
  assert.match(profile, /Comprehensive Cancer Care Through Collaboration/);
  assert.match(profile, /Rehabilitation and Supportive Care/);
  assert.match(profile, /Beyond Cancer Surgery – Restoring Function, Form and Confidence/);
  assert.match(profile, /Expert Cancer Care\. A Compassionate Approach\./);
  assert.match(profile, /href="\/#contact"[^>]*>[\s\S]*Contact Team ONCOMAX/);
  assert.doesNotMatch(profile, /aria-labelledby="highlights-heading"|aria-labelledby="about-doctor-heading"|aria-labelledby="training-highlight-heading"/);
  assert.doesNotMatch(profile, /aria-labelledby="languages-heading"/);
  assert.doesNotMatch(profile, /aria-labelledby="research-heading"/);
  assert.doesNotMatch(profile, /Hospital Association:|Omega Hospitals|PACE Hospitals|KIMS Hospitals/);
  for (const title of ["Tumour Ablation", "Facial Reconstruction", "Jaw Reconstruction", "Complex Facial Trauma"]) {
    assert.equal((profile.match(new RegExp(`<h3[^>]*>${title}<\\/h3>`, "g")) || []).length, 1, `${title} should appear in one clinical section`);
  }
  assert.equal((profile.match(/>Advanced Specialization in Oral Oncology<\/p>/g) || []).length, 1);
  assert.doesNotMatch(visibleText(profile), /\b(?:19|20)\d{2}\b|\b\d+\s*(?:years?|months?|weeks?|days?)\b/i);

  const script = profile.match(/<script type="application\/ld\+json">([^<]+)<\/script>/);
  assert.ok(script, "physician structured data should be present");
  const data = JSON.parse(script[1]);
  assert.equal(data.name, "Dr. Karthik");
  assert.equal(data.url, karthikCanonicalUrl);
  assert.deepEqual(data.affiliation, [{ "@type": "Organization", name: "Team ONCOMAX" }]);
});
