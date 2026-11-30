import { drArvind, drKarthik, drKesha, drSravani } from "./site";

export type ExpertiseIcon =
  | "scan"
  | "microscope"
  | "activity"
  | "stethoscope"
  | "cross"
  | "bone"
  | "flask"
  | "clipboard";

export type DoctorProfileData = {
  name: string;
  designation: string;
  specialtyLabel: string;
  currentAssociation: string;
  affiliationType: "Hospital" | "Organization";
  affiliations?: { type: "Hospital" | "Organization"; name: string }[];
  hospitalAssociation?: string;
  heroProfileLinkLabel?: string;
  path: string;
  portrait: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  hero: {
    headline: string;
    accent: string;
    introduction: string;
    supporting?: string;
  };
  highlights: {
    label: string;
    title: string;
    detail: string;
  }[];
  biographyHeading?: string;
  biographyHighlights?: string[];
  biography: string[];
  teamApproachHeading?: string;
  teamApproach: string[];
  expertiseHeading?: string;
  expertiseIntroduction?: string;
  specializations: {
    title: string;
    description: string;
    icon: ExpertiseIcon;
  }[];
  experience: {
    category: string;
    institution: string;
    role: string;
    period?: string;
    description?: string;
    bullets?: string[];
    featured?: boolean;
  }[];
  experienceHeading?: string;
  experienceIntroduction?: string;
  clinicalExposureHeading?: string;
  clinicalExposureIntroduction?: string;
  clinicalExposure?: { title: string; description: string }[];
  trainingHighlight?: {
    heading: string;
    institution: string;
    description: string;
  };
  educationHeading?: string;
  educationLayout?: "cards";
  qualifications: {
    title: string;
    institution?: string;
    detail?: string;
    featured?: boolean;
  }[];
  surgicalExpertise?: {
    title: string;
    description: string;
    icon: ExpertiseIcon;
  }[];
  surgicalExpertiseHeading?: string;
  researchIntroduction?: string;
  researchHeading?: string;
  publications: {
    title: string;
    journal: string;
    detail?: string;
  }[];
  languages: string[];
  patientApproachHeading?: string;
  patientApproach: string[];
  teamDisciplines?: string[];
  appointmentHeading?: string;
  appointmentIntroduction?: string;
  appointmentSecondaryLabel?: string;
  appointmentSecondaryHref?: string;
  backToDoctorsLabel?: string;
  appointmentLink: string | null;
};

export const drSravaniProfile: DoctorProfileData = {
  name: drSravani.name,
  designation: drSravani.profile,
  specialtyLabel: "Team ONCOMAX | Head & Neck Oncology",
  currentAssociation: "Team ONCOMAX",
  affiliationType: "Organization",
  affiliations: [
    { type: "Organization", name: "Team ONCOMAX" },
    { type: "Hospital", name: "Omega Hospitals" },
  ],
  hospitalAssociation: "Omega Hospitals",
  heroProfileLinkLabel: "Explore Profile",
  path: drSravani.profileHref,
  portrait: {
    src: drSravani.image,
    alt: "Dr. Sravani Bhogaraju in a white coat and navy scrubs",
    width: 768,
    height: 1024,
  },
  hero: {
    headline: "Precision in Oncology.",
    accent: "Compassion in Every Step.",
    introduction:
      "Dr. Sravani Bhogaraju is a Maxillofacial and Head and Neck Oncologist with specialized training in Oral Oncology and a clinical background in the management of oral and head and neck cancers. Her professional journey includes fellowship training at Kidwai Memorial Institute of Oncology and clinical experience in Head and Neck Oncology at KIMS Hospitals.",
    supporting:
      "Combining specialist training and clinical experience, she brings a thoughtful, patient-centred approach to cancer care.",
  },
  highlights: [
    {
      label: "Clinical Experience",
      title: "Consultant – Head and Neck Oncology",
      detail: "Department of Surgical Oncology, Omega Hospitals, Banjara Hills",
    },
    {
      label: "Clinical Experience",
      title: "Consultant – Head and Neck Oncology",
      detail: "Department of Surgical Oncology, KIMS Hospitals, Secunderabad",
    },
    {
      label: "Specialist Fellowship",
      title: "Fellowship in Oral Oncology",
      detail: "Kidwai Memorial Institute of Oncology, Bengaluru",
    },
    {
      label: "Postgraduate Qualification",
      title: "MDS – Oral and Maxillofacial Surgery",
      detail: "Kaloji Narayana Rao University of Health Sciences",
    },
    {
      label: "Research Contributions",
      title: "Research & Academic Publications",
      detail: "Oral oncology, prognostic factors, reconstructive surgery and maxillofacial surgery",
    },
  ],
  biographyHeading: "A Commitment to Advancing Oral and Head & Neck Cancer Care",
  biography: [
    "Dr. Sravani Bhogaraju is a Maxillofacial and Head and Neck Oncologist with a focused academic and clinical background in Oral Oncology.",
    "She completed her Bachelor of Dental Surgery at Kamineni Institute of Dental Sciences and subsequently pursued a Master of Dental Surgery in Oral and Maxillofacial Surgery at Srisai College of Dental Surgery.",
    "Driven by a focused interest in oncology, she undertook specialized fellowship training in Oral Oncology at Kidwai Memorial Institute of Oncology, Bengaluru.",
    "Her professional experience includes working as a Junior Consultant in Head and Neck Oncology at the Department of Surgical Oncology, KIMS Hospitals, Secunderabad.",
    "Her clinical exposure includes participation in the management of oral and head and neck cancer cases, primary tumour resections, neck dissections, pre-operative planning, intra-operative assistance, and post-operative patient care.",
    "Her professional interests include oral cancer management, head and neck oncology, maxillofacial surgery, and multidisciplinary cancer care.",
  ],
  specializations: [
    {
      title: "Head and Neck Oncology",
      description: "Assessment and management of conditions affecting the head and neck.",
      icon: "scan",
    },
    {
      title: "Oral Oncology",
      description: "Specialist focus on oral cancers, including evaluation and coordinated care.",
      icon: "microscope",
    },
    {
      title: "Oral Cavity Cancer Management",
      description: "Care planning and management for cancers affecting the oral cavity.",
      icon: "activity",
    },
    {
      title: "Oral and Maxillofacial Surgery",
      description: "Surgical care for conditions involving the mouth, jaws, and facial structures.",
      icon: "stethoscope",
    },
    {
      title: "Dentoalveolar Surgery",
      description: "Surgical care involving teeth and the surrounding jaw structures.",
      icon: "cross",
    },
    {
      title: "Maxillofacial Trauma",
      description: "Assessment and management of injuries affecting facial bones and structures.",
      icon: "bone",
    },
    {
      title: "Maxillofacial Pathology",
      description: "Evaluation and management of diseases involving the oral and maxillofacial region.",
      icon: "flask",
    },
    {
      title: "Oral Surgical Conditions",
      description: "Individualized assessment and management of surgical conditions affecting the oral and maxillofacial region.",
      icon: "clipboard",
    },
  ],
  expertiseHeading: "Areas of Clinical Specialization",
  experience: [
    {
      category: "Hospital Association",
      institution: "Omega Hospitals",
      role: "Consultant – Head and Neck Oncology",
      description: "Department of Surgical Oncology",
    },
    {
      category: "Previous Professional Experience",
      institution: "KIMS Hospitals, Secunderabad",
      role: "Consultant – Head and Neck Oncology",
      description: "Department of Surgical Oncology",
    },
    {
      category: "Specialized Fellowship",
      institution: "Kidwai Memorial Institute of Oncology, Bengaluru",
      role: "Fellowship in Oral Oncology",
      featured: true,
    },
    {
      category: "Education",
      institution: "MDS, Kaloji Narayana Rao University of Health Sciences",
      role: "Oral and Maxillofacial Surgery.",
    },
  ],
  experienceHeading: "Professional Journey",
  experienceIntroduction:
    "Her professional journey includes a hospital association, previous clinical experience, specialist fellowship training and clinical observerships.",
  clinicalExposureHeading: "Clinical Experience & Areas of Exposure",
  clinicalExposureIntroduction:
    "Her clinical experience includes involvement in the assessment, planning, and multidisciplinary management of oral and head and neck oncology cases.",
  clinicalExposure: [
    {
      title: "Primary tumour resections",
      description: "Clinical exposure to oncological surgical care.",
    },
    {
      title: "Neck dissections",
      description: "Participation in head and neck oncology procedures.",
    },
    {
      title: "Pre-operative planning",
      description: "Involvement in treatment planning and patient assessment.",
    },
    {
      title: "Intra-operative assistance",
      description: "Clinical assistance during oncological procedures.",
    },
    {
      title: "Post-operative patient care",
      description: "Participation in care following surgical treatment.",
    },
  ],
  qualifications: [],
  researchIntroduction:
    "Her research contributions reflect an academic interest in oral oncology, prognostic factors in oral cancer, reconstructive surgery, and oral and maxillofacial surgery.",
  researchHeading: "Research & Academic Contributions",
  publications: [
    {
      title: "Perineural Invasion and Worst Pattern of Invasion in Early Stage Oral SCC – Prognostic Insights",
      journal: "International Journal of Scientific Research",
    },
    {
      title: "Depth of Invasion in Early Oral Cancer: Is 4MM a Threshold for Elective Neck Dissection?",
      journal: "Indian Journal of Otolaryngology and Head & Neck Surgery",
    },
    {
      title: "Evaluation of Flap Complications Following Pectoralis Major Myocutaneous Flap Reconstruction for Oral Cancers",
      journal: "Oral Oncology Reports",
    },
    {
      title: "Extent of Ambidexterity Among Oral and Maxillofacial Surgeons in Southern Region of India: An Evaluative Study",
      journal: "Journal of Maxillofacial and Oral Surgery",
    },
    {
      title: "Gossypiboma: An Unintentional Iatrogenic Error",
      journal: "Journal of Maxillofacial and Oral Surgery",
    },
  ],
  languages: ["English", "Telugu", "Hindi", "Kannada"],
  patientApproachHeading: "Care That Begins With Understanding",
  patientApproach: [
    "Every patient's journey with cancer is different. Clear communication, thoughtful evaluation, and coordinated care are important parts of the treatment journey.",
    "Dr. Sravani's profile reflects the values of Team ONCOMAX: clinical focus, compassion, transparency, and a commitment to supporting patients throughout their care.",
  ],
  teamApproachHeading: "A Multidisciplinary Approach to Cancer Care",
  teamApproach: [
    "The management of oral and head and neck cancers often requires collaboration across multiple medical and surgical specialties.",
    "As a member of Team ONCOMAX, Dr. Sravani's professional profile communicates the importance of coordinated, patient-focused cancer care.",
  ],
  teamDisciplines: [
    "Surgical Oncology",
    "Head and Neck Oncology",
    "Radiation Oncology",
    "Medical Oncology",
    "Radiology",
    "Pathology",
    "Rehabilitation and Supportive Care",
  ],
  appointmentHeading: "Take the First Step Towards Informed Cancer Care",
  appointmentIntroduction: "Connect with Team ONCOMAX to learn more about consultation and care options.",
  appointmentSecondaryLabel: "Contact Team ONCOMAX",
  appointmentSecondaryHref: "/#contact",
  appointmentLink: null,
};

export const drKeshaProfile: DoctorProfileData = {
  name: drKesha.name,
  designation: drKesha.profile,
  specialtyLabel: "Head & Neck Oncology | Maxillofacial Surgery",
  currentAssociation: "Team ONCOMAX",
  affiliationType: "Organization",
  path: drKesha.profileHref,
  portrait: {
    src: drKesha.image,
    alt: "Dr. Kesha Abhishek in green surgical scrubs and a blue surgical cap",
    width: 1672,
    height: 941,
  },
  hero: {
    headline: "Advanced Surgical Expertise.",
    accent: "Precision in Every Procedure.",
    introduction:
      "Dr. Kesha Abhishek is a Head and Neck Oncologist and Maxillofacial Surgeon focused on the care of complex head and neck malignancies.",
  },
  highlights: [],
  biography: [],
  expertiseHeading: "Specialized in Complex Head & Neck Surgical Care",
  specializations: [
    {
      title: "Head and Neck Oncology",
      description: "Comprehensive management of head and neck malignancies.",
      icon: "scan",
    },
    {
      title: "Oral Oncology",
      description: "Specialized clinical interest and training in oral cancer management.",
      icon: "microscope",
    },
    {
      title: "Maxillofacial Surgery",
      description: "Surgical management of conditions involving the oral and maxillofacial region.",
      icon: "stethoscope",
    },
    {
      title: "Multidisciplinary Cancer Care",
      description: "Interest in coordinated and comprehensive approaches to cancer management.",
      icon: "activity",
    },
  ],
  experience: [
    {
      category: "Previous Professional Experience",
      institution: "Cachar Cancer Hospital and Research Centre (CCHRC)",
      role: "Head and Neck Services – Surgical Oncology",
      description: "Silchar, Assam",
    },
  ],
  qualifications: [
    {
      title: "Bachelor of Dental Surgery (BDS)",
    },
    {
      title: "Master of Dental Surgery (MDS)",
      detail: "Specialization in Oral and Maxillofacial Surgery.",
    },
    {
      title: "Fellowship in Oral Oncology",
    },
    {
      title: "Certificate Course in Palliative Medicine",
    },
  ],
  surgicalExpertise: [
    {
      title: "Oral Cancer Resection",
      description:
        "Surgical management of malignancies affecting the oral cavity.",
      icon: "activity",
    },
    {
      title: "Infratemporal Fossa (ITF) Resections",
      description:
        "Operative management of complex disease involving the deep facial region.",
      icon: "scan",
    },
    {
      title: "Microvascular Reconstruction",
      description:
        "Reconstructive microsurgery following complex oncologic procedures.",
      icon: "cross",
    },
  ],
  publications: [],
  languages: [],
  patientApproachHeading: "Beyond Surgery. Comprehensive Cancer Care.",
  patientApproach: [
    "Care planning should address patients' comfort, communication, and support needs throughout treatment.",
  ],
  teamApproach: [],
  appointmentHeading: "Consult Dr. Kesha Abhishek",
  appointmentIntroduction:
    "Connect with Team ONCOMAX to enquire about consultation availability and specialist care.",
  backToDoctorsLabel: "Explore Our Doctors",
  appointmentLink: null,
};

export const drArvindProfile: DoctorProfileData = {
  name: drArvind.name,
  designation: drArvind.profile,
  specialtyLabel: "Oral & Maxillofacial Onco Surgery",
  currentAssociation: "PACE Hospitals, Hyderabad | Team ONCOMAX",
  affiliationType: "Hospital",
  affiliations: [
    { type: "Hospital", name: "PACE Hospitals" },
    { type: "Organization", name: "Team ONCOMAX" },
  ],
  path: drArvind.profileHref,
  portrait: {
    src: drArvind.image,
    alt: "Dr. B. Arvind in a charcoal suit and navy shirt",
    width: 768,
    height: 1152,
  },
  hero: {
    headline: "Precision in Surgery.",
    accent: "Restoring Form. Renewing Confidence.",
    introduction:
      "Dr. B. Arvind is a dedicated Oral and Maxillofacial Oncosurgeon with specialized fellowship training in Oral Oncosurgery and clinical experience in the surgical management of oral and head and neck cancers. His areas of expertise extend across oral and head and neck oncology, maxillofacial trauma, facial reconstruction, orthognathic surgery, TMJ disorders and advanced oral implantology.",
    supporting:
      "Combining specialized oncological training with a broad foundation in maxillofacial surgery, he is committed to delivering precise, evidence-based and patient-centred surgical care.",
  },
  highlights: [
    {
      label: "Professional Association",
      title: "PACE Hospitals",
      detail: "Hyderabad | Team ONCOMAX",
    },    
    {
      label: "Advanced Oncology Training",
      title: "Fellowship in Oral Oncosurgery",
      detail: "HCG Cancer Hospital, Bengaluru",
    },
    {
      label: "Postgraduate Qualification",
      title: "MDS",
      detail: "Oral and Maxillofacial Surgery",
    },
    {
      label: "Undergraduate Qualification",
      title: "BDS",
      detail: "Kamineni Institute of Dental Sciences",
    },

  ],
  biographyHeading: "Precision in Surgery. Compassion in Care.",
  biographyHighlights: [
    "dedicated Oral and Maxillofacial Oncosurgeon",
    "Fellowship in Oral Oncosurgery",
    "multidisciplinary, patient-focused environment",
    "surgical precision, clear communication, compassion",
  ],
  biography: [
    "Dr. B. Arvind is a dedicated Oral and Maxillofacial Oncosurgeon associated with PACE Hospitals, Hyderabad, and a valued member of Team ONCOMAX.",
    "His clinical expertise includes Oral and Head and Neck Oncology, maxillofacial trauma, facial reconstruction, orthognathic surgery, TMJ disorders, advanced oral implantology and precision oral surgery.",
    "He completed his Bachelor of Dental Surgery (BDS) and Master of Dental Surgery (MDS) in Oral and Maxillofacial Surgery from Kamineni Institute of Dental Sciences.",
    "He subsequently pursued a Fellowship in Oral Oncosurgery at HCG Cancer Hospital, Bengaluru, affiliated with Rajiv Gandhi University of Health Sciences (RGUHS). During his fellowship, he gained extensive experience in the surgical treatment of oral and head and neck cancers.",
    "As part of Team ONCOMAX, Dr. Arvind works within a multidisciplinary, patient-focused environment dedicated to the comprehensive treatment of oral and head and neck conditions. The team brings together the clinical expertise of senior surgeons with advanced technologies and treatment methodologies.",
    "Dr. Arvind believes in delivering high-quality, patient-centred surgical care tailored to individual needs. His approach is defined by surgical precision, clear communication, compassion and a focus on long-term outcomes.",
  ],
  teamApproachHeading: "Better Together. Focused on Complete Cancer Care.",
  teamApproach: [
    "As part of Team ONCOMAX, Dr. B. Arvind operates within a multidisciplinary, patient-focused environment designed to provide comprehensive care for oral and head and neck conditions.",
    "The team brings together the clinical expertise of senior surgeons, advanced technologies and contemporary treatment methodologies.",
    "The objective is to deliver coordinated, individualized and patient-centred care throughout the treatment journey.",
  ],
  expertiseHeading: "Comprehensive Expertise Across Oncology & Maxillofacial Surgery",
  expertiseIntroduction:
    "Specialized clinical expertise across oral oncology and maxillofacial surgery.",
  specializations: [
    {
      title: "Oral and Head & Neck Oncology",
      description: "Clinical expertise in the surgical management of oral and head and neck cancers.",
      icon: "scan",
    },
    {
      title: "Maxillofacial Trauma",
      description: "Management of injuries involving the facial bones and maxillofacial structures.",
      icon: "bone",
    },
    {
      title: "Facial Reconstruction",
      description: "Reconstructive surgical expertise focused on restoring facial form and function.",
      icon: "cross",
    },
    {
      title: "Orthognathic Surgery",
      description: "Surgical correction of jaw discrepancies and associated functional concerns.",
      icon: "activity",
    },
    {
      title: "TMJ Disorders",
      description: "Clinical management of temporomandibular joint conditions.",
      icon: "stethoscope",
    },
    {
      title: "Advanced Oral Implantology",
      description: "Advanced dental implant-related surgical procedures.",
      icon: "microscope",
    },
    {
      title: "Precision Oral Surgery",
      description: "Surgical management of oral and maxillofacial conditions with an emphasis on precision and individualized treatment planning.",
      icon: "clipboard",
    },
  ],
  surgicalExpertiseHeading: "Where Oncological Surgery Meets Reconstructive Expertise",
  surgicalExpertise: [
    {
      title: "Oral and Head & Neck Cancer Surgery",
      description:
        "Specialized fellowship training and clinical experience in the surgical treatment of oral and head and neck cancers.",
      icon: "scan",
    },
    {
      title: "Facial Reconstruction",
      description:
        "Expertise in facial reconstruction, with a focus on restoring form and function following complex surgical conditions.",
      icon: "cross",
    },
    {
      title: "Comprehensive Maxillofacial Surgery",
      description:
        "A broad surgical scope that includes maxillofacial trauma, orthognathic surgery, TMJ disorders and advanced oral implantology.",
      icon: "bone",
    },
  ],
  experienceHeading: "Professional Associations & Clinical Journey",
  experienceIntroduction:
    "Current professional associations and specialized fellowship training.",
  experience: [
    {
      category: "Current Professional Association",
      institution: "PACE Hospitals",
      role: "Hyderabad",
    },
    {
      category: "Current Professional Association",
      institution: "Team ONCOMAX",
      role: "Member",
      description:
        "Part of a multidisciplinary, patient-focused team dedicated to the comprehensive treatment of oral and head and neck conditions.",
    },
    {
      category: "Specialized Fellowship Training",
      institution: "HCG Cancer Hospital",
      role: "Fellowship in Oral Oncosurgery",
      description:
        "Bengaluru, Karnataka. Affiliated with Rajiv Gandhi University of Health Sciences (RGUHS). During this fellowship, he gained clinical experience in the surgical treatment of oral and head and neck cancers.",
      featured: true,
    },
  ],
  educationHeading: "Academic Foundation & Specialized Training",
  qualifications: [
    {
      title: "Fellowship in Oral Oncosurgery",
      institution: "HCG Cancer Hospital, Bengaluru",
      detail: "Affiliated with Rajiv Gandhi University of Health Sciences (RGUHS).",
    },
    {
      title: "Master of Dental Surgery (MDS)",
      institution: "Kamineni Institute of Dental Sciences",
      detail: "Specialization in Oral and Maxillofacial Surgery.",
    },
    {
      title: "Bachelor of Dental Surgery (BDS)",
      institution: "Kamineni Institute of Dental Sciences",
    },
  ],
  publications: [],
  languages: [],
  patientApproachHeading: "Precision, Clarity and Compassion.",
  patientApproach: [
    "Dr. Arvind believes that effective surgical care combines technical precision with clear communication and compassion.",
    "Every patient deserves an individualized approach, careful treatment planning and attention to long-term outcomes.",
    "His approach places patient understanding, surgical quality and comprehensive care at the centre of the treatment journey.",
  ],
  appointmentHeading: "Connect With Dr. B. Arvind",
  appointmentIntroduction:
    "Enquire about specialist consultation and comprehensive oral and maxillofacial surgical care through Team ONCOMAX.",
  backToDoctorsLabel: "Explore Our Doctors",
  appointmentLink: null,
};

export const drKarthikProfile: DoctorProfileData = {
  name: drKarthik.name,
  designation: drKarthik.profile,
  specialtyLabel: "Team ONCOMAX | Oral Oncology",
  currentAssociation: "Team ONCOMAX",
  affiliationType: "Organization",
  affiliations: [{ type: "Organization", name: "Team ONCOMAX" }],
  path: drKarthik.profileHref,
  portrait: {
    src: drKarthik.image,
    alt: "Dr. Karthik in a dark suit and blue tie",
    width: drKarthik.imageWidth,
    height: drKarthik.imageHeight,
  },
  hero: {
    headline: "Surgical Precision.",
    accent: "Restoring Confidence. Transforming Lives.",
    introduction:
      "Dr. Karthik is a highly skilled Oral and Maxillofacial Surgeon and Oral Oncologist dedicated to providing advanced care in head, neck, and facial cancer management and reconstructive surgery.",
  },
  highlights: [],
  biography: [],
  expertiseHeading: "Areas of Clinical Specialization",
  specializations: [
    {
      title: "Oral Oncology",
      description: "Evaluation and care for cancers affecting the oral region.",
      icon: "microscope",
    },
    {
      title: "Oral and Maxillofacial Surgery",
      description: "Surgical care involving the mouth, jaws, and facial structures.",
      icon: "stethoscope",
    },
    {
      title: "Head and Neck Cancer Management",
      description: "Care planning and management for cancers affecting the head and neck.",
      icon: "scan",
    },
    {
      title: "Maxillofacial Pathology",
      description: "Evaluation and care for conditions affecting the oral and maxillofacial region.",
      icon: "activity",
    },
  ],
  clinicalExposureHeading: "Surgical Expertise & Clinical Focus",
  clinicalExposure: [
    {
      title: "Early Cancer Detection",
      description:
        "Focus on identifying oral and related cancers at an early stage and supporting appropriate clinical evaluation.",
    },
    {
      title: "Tumour Ablation",
      description: "Removal of tumour tissue as one component of an oncologic treatment plan.",
    },
    {
      title: "Head and Neck Cancer Surgery",
      description: "Operative care for malignancies involving the head and neck region.",
    },
    {
      title: "Facial Reconstruction",
      description: "Reconstruction focused on restoring facial form, function, and appearance.",
    },
    {
      title: "Jaw Reconstruction",
      description: "Reconstruction planned with attention to structural stability and oral function.",
    },
    {
      title: "Complex Facial Trauma",
      description: "Assessment of injuries affecting facial bones and associated soft tissues.",
    },
  ],
  experienceHeading: "Specialist Training",
  experience: [
    {
      category: "Advanced Oncology Specialization",
      institution: "Kidwai Memorial Institute of Oncology",
      role: "Advanced Specialization in Oral Oncology",
      description: "Regional Cancer Centre, Karnataka.",
      featured: true,
    },
  ],
  educationHeading: "Education & Academic Qualifications",
  educationLayout: "cards",
  qualifications: [
    {
      title: "Master of Dental Surgery (MDS)",
      institution: "SVS Institute of Dental Sciences",
      detail: "Specialization in Oral and Maxillofacial Surgery.",
      featured: true,
    },
    {
      title: "Bachelor of Dental Surgery (BDS)",
      institution: "SVS Institute of Dental Sciences",
    },
  ],
  teamApproachHeading: "Comprehensive Cancer Care Through Collaboration",
  teamApproach: [
    "Head and neck cancer care involves collaboration among surgical, medical, diagnostic, and rehabilitative specialists.",
  ],
  teamDisciplines: [
    "Surgical Oncology",
    "Medical Oncology",
    "Radiation Oncology",
    "Radiology",
    "Pathology",
    "Rehabilitation and Supportive Care",
  ],
  publications: [],
  languages: [],
  patientApproachHeading: "Beyond Cancer Surgery – Restoring Function, Form and Confidence",
  patientApproach: [
    "Care planning should consider the effects of treatment on speech, swallowing, eating, and appearance alongside cancer control.",
  ],
  appointmentHeading: "Expert Cancer Care. A Compassionate Approach.",
  appointmentIntroduction:
    "Connect with Team ONCOMAX to learn more about specialist evaluation and cancer care options.",
  appointmentSecondaryLabel: "Contact Team ONCOMAX",
  appointmentSecondaryHref: "/#contact",
  appointmentLink: null,
};
