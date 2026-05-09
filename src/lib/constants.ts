export const SITE = {
  name: "Clinical Pathology Lab",
  shortName: "CPL",
  tagline: "Trusted Diagnostics Since 1985",
  phone: "089792 66757",
  phoneAlt: "0562 285 1020",
  whatsapp: "918979266757",
  email: "info@cpldiagnostics.com",
  address: "1st Floor, 241, Bypass Road, Indra Puri, New Agra Colony, Agra, UP 282005",
  founded: 1985,
  yearsOfService: new Date().getFullYear() - 1985,
  mapUrl: "https://maps.google.com/?q=27.209546,78.009864",
  website: "https://www.clinicallabagra.com",
  facebook: "https://www.facebook.com/clinicalpathologylabagra/",
  instagram: "https://www.instagram.com/clinical_pathology_lab/",
  linkedin: "https://in.linkedin.com/company/clinical-pathologylab",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const CENTRES = [
  {
    name: "Main Laboratory — Bypass Road",
    address: "1st Floor, 241, Bypass Road, Indra Puri, New Agra Colony, Agra 282005",
    phone: "089792 66757",
    phoneAlt: "0562 285 1020",
    type: "Full Lab" as const,
    hours: "Mon-Sat: 8:00 AM - 8:00 PM",
    mapUrl: "https://maps.google.com/?q=27.209546,78.009864",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3549.5!2d78.009864!3d27.209546!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDEyJzM0LjQiTiA3OMKwMDAnMzUuNSJF!5e0!3m2!1sen!2sin!4v1",
    rating: "3.9",
  },
  {
    name: "Kamla Nagar Branch",
    address: "UG-1, Singhal Square, Tej Nagar, Kamla Nagar, Agra 282004",
    phone: "089792 66757",
    type: "Full Lab" as const,
    hours: "Mon-Sat: 7:00 AM - 8:00 PM",
    mapUrl: "https://maps.google.com/?q=Clinical+Pathology+Lab+Kamla+Nagar+Agra",
    rating: "4.2",
  },
  {
    name: "Agra City Branch",
    address: "Near Bhagwan Taukiz Chauraha, Agra City, Agra 282003",
    phone: "089792 66757",
    type: "Collection Centre" as const,
    hours: "Mon-Sat: 7:00 AM - 6:00 PM",
    mapUrl: "https://maps.google.com/?q=Clinical+Pathology+Lab+Bhagwan+Taukiz+Agra+City",
  },
  {
    name: "Fatehabad Road Centre",
    address: "Jaypee Medical Centre, Jaypee Hotel, Fatehabad Road, Tajganj, Agra 282003",
    phone: "0562 223 1014",
    type: "Collection Centre" as const,
    hours: "Mon-Sat: 7:00 AM - 6:00 PM",
    mapUrl: "https://maps.google.com/?q=Jaypee+Medical+Centre+Fatehabad+Road+Agra",
  },
  {
    name: "Bodla Centre",
    address: "Vinay Nagar Crossing, Bodla, Shahganj Road, Agra",
    phone: "089792 66757",
    type: "Collection Centre" as const,
    hours: "Mon-Sat: 7:00 AM - 5:00 PM",
    mapUrl: "https://maps.google.com/?q=Vinay+Nagar+Crossing+Bodla+Shahganj+Road+Agra",
  },
  {
    name: "Jaipur House Centre",
    address: "Shop No. 198, Jaipur House Market, in front of SBI Bank, Agra",
    phone: "089792 66757",
    type: "Collection Centre" as const,
    hours: "Mon-Sat: 7:00 AM - 5:00 PM",
    mapUrl: "https://maps.google.com/?q=Jaipur+House+Market+SBI+Bank+Agra",
  },
  {
    name: "Khandauli Centre",
    address: "Dr. Babulal Saraswat Memorial Hospital, Ram Nagar, Babulal wali Gali, Khandauli",
    phone: "9639193820",
    phoneAlt: "7906363088",
    type: "Collection Centre" as const,
    hours: "Mon-Sat: 8:00 AM - 4:00 PM",
    mapUrl: "https://maps.google.com/?q=Dr+Babulal+Saraswat+Memorial+Hospital+Khandauli+Agra",
  },
  {
    name: "Mainpuri Centre",
    address: "Kachahari Road, Opposite District Hospital (Gate II), Mainpuri 205001",
    phone: "089792 66757",
    type: "Collection Centre" as const,
    hours: "Mon-Sat: 8:00 AM - 4:00 PM",
    mapUrl: "https://maps.google.com/?q=Kachahari+Road+Opposite+District+Hospital+Mainpuri",
  },
];

export const SERVICES = [
  {
    slug: "clinical-pathology",
    name: "Clinical Pathology",
    icon: "TestTubes",
    shortDesc: "Routine urine, stool, and body fluid analysis",
    description: "Our clinical pathology division handles routine analysis of body fluids including urine, stool, semen, and other fluid specimens. These tests form the foundation of diagnostic medicine, helping physicians screen for infections, metabolic disorders, and organ dysfunction.",
    tests: ["Urine Routine & Microscopy", "Stool Examination", "Semen Analysis", "Body Fluid Analysis", "Pregnancy Test", "Occult Blood Test"],
  },
  {
    slug: "hematology",
    name: "Hematology",
    icon: "Droplets",
    shortDesc: "CBC, coagulation, and advanced hemoglobin studies",
    description: "Our hematology department is equipped with automated analyzers for complete blood count analysis, coagulation studies, and specialized hemoglobin investigations. Every abnormal result is verified by our pathologists through peripheral smear examination.",
    tests: ["Complete Blood Count (CBC)", "ESR", "Peripheral Blood Smear", "PT/INR", "APTT", "Bleeding Time & Clotting Time", "Hemoglobin Electrophoresis", "Reticulocyte Count", "D-Dimer"],
  },
  {
    slug: "biochemistry",
    name: "Clinical Biochemistry",
    icon: "FlaskConical",
    shortDesc: "Blood sugar, lipid profile, liver & kidney function tests",
    description: "Our biochemistry section performs a comprehensive range of metabolic and organ function tests using fully automated analyzers. From routine blood sugar to specialized enzyme assays, we ensure precise and timely results for all biochemical parameters.",
    tests: ["Blood Sugar (Fasting/PP/Random)", "HbA1c", "Lipid Profile", "Liver Function Tests (LFT)", "Kidney Function Tests (KFT/RFT)", "Electrolytes", "Uric Acid", "Calcium & Phosphorus", "Iron Studies", "Vitamin D", "Vitamin B12"],
  },
  {
    slug: "immunoassays",
    name: "Immunoassays & Hormones",
    icon: "Shield",
    shortDesc: "Hormone panels, tumor markers, thyroid function",
    description: "Our immunoassay section utilizes chemiluminescence and ELISA technology for accurate measurement of hormones, tumor markers, and infectious disease markers. These tests are critical for endocrine evaluation, cancer screening, and fertility assessment.",
    tests: ["Thyroid Profile (T3, T4, TSH)", "Fertility Hormones (FSH, LH, Prolactin)", "Testosterone", "Cortisol", "Insulin", "PSA (Prostate)", "CA-125", "CA 19-9", "AFP", "CEA", "Beta HCG"],
  },
  {
    slug: "microbiology",
    name: "Microbiology",
    icon: "Bug",
    shortDesc: "Culture & sensitivity, Gram stain, AFB testing",
    description: "Our microbiology laboratory identifies infectious organisms through culture, staining, and sensitivity testing. We process samples from blood, urine, sputum, wound swabs, and other clinical specimens to guide targeted antibiotic therapy.",
    tests: ["Blood Culture", "Urine Culture & Sensitivity", "Sputum Culture", "Wound Swab Culture", "Gram Stain", "AFB Stain & Culture", "Fungal Culture", "Stool Culture"],
  },
  {
    slug: "histopathology",
    name: "Histopathology & Cytopathology",
    icon: "Microscope",
    shortDesc: "Biopsy analysis, FNAC, Pap smear — led by specialists",
    description: "Our histopathology and cytopathology division is led by Dr. Arpit Agarwal, providing critical diagnostic support to surgeons and oncologists. We process tissue biopsies, FNAC specimens, and cytology samples with meticulous attention to diagnostic accuracy. This specialized division sets CPL apart from most local labs.",
    tests: ["Tissue Biopsy (all organs)", "FNAC (Fine Needle Aspiration Cytology)", "Pap Smear", "Fluid Cytology", "Frozen Section", "Immunohistochemistry (IHC)", "Special Stains"],
  },
  {
    slug: "infectious-disease",
    name: "Infectious Disease Testing",
    icon: "Thermometer",
    shortDesc: "Hepatitis, HIV, dengue, malaria, and more",
    description: "We offer comprehensive infectious disease screening including rapid tests and confirmatory assays for common and emerging infections. Our testing protocols follow national guidelines to ensure diagnostic accuracy.",
    tests: ["HIV Screening (ELISA)", "Hepatitis B (HBsAg)", "Hepatitis C (Anti-HCV)", "Dengue NS1 & IgM/IgG", "Malaria (Rapid + Smear)", "Typhoid (Widal/Typhi Dot)", "TB Gold/Quantiferon", "COVID-19 RT-PCR"],
  },
  {
    slug: "allergy-testing",
    name: "Allergy Testing",
    icon: "Flower2",
    shortDesc: "Comprehensive allergy panels and specific IgE testing",
    description: "Our allergy testing service helps identify specific allergens causing reactions. We offer panel-based testing for food, inhalant, and environmental allergens using modern immunoassay techniques.",
    tests: ["Total IgE", "Specific IgE Panels", "Food Allergy Panel", "Inhalant Allergy Panel", "Drug Allergy Testing"],
  },
];

export const PACKAGES = [
  {
    name: "Essential Health Check",
    price: "999",
    recommended: "Healthy adults (annual screening)",
    tests: ["CBC", "Blood Sugar (Fasting)", "Lipid Profile", "Kidney Function (Creatinine, BUN)", "Liver Function (SGOT, SGPT)", "Urine Routine"],
    color: "secondary",
  },
  {
    name: "Comprehensive Health Check",
    price: "1,999",
    recommended: "Age 30+ or family history of lifestyle diseases",
    tests: ["All Essential tests", "Thyroid Profile (T3, T4, TSH)", "HbA1c", "Vitamin D", "Vitamin B12", "Uric Acid", "Calcium", "Iron Studies", "ESR"],
    popular: true,
    color: "primary",
  },
  {
    name: "Premium Health Check",
    price: "3,499",
    recommended: "Age 40+ or comprehensive preventive screening",
    tests: ["All Comprehensive tests", "Complete Liver Profile", "Complete Kidney Profile", "Electrolytes Panel", "PSA (Men) / CA-125 (Women)", "ECG", "Chest X-Ray"],
    color: "accent",
  },
  {
    name: "Senior Care Package",
    price: "4,499",
    recommended: "Age 60+ with focus on geriatric health markers",
    tests: ["All Premium tests", "Bone Profile (Calcium, Phosphorus, ALP)", "HbA1c", "Pro-BNP (Heart)", "Arthritis Profile (RA Factor, CRP, ASO)", "Complete Urine Analysis"],
    color: "primary",
  },
  {
    name: "Women's Wellness",
    price: "2,499",
    recommended: "Women of all ages — comprehensive women-specific health screening",
    tests: ["CBC", "Thyroid Profile", "Iron Studies", "Vitamin D & B12", "Blood Sugar & HbA1c", "Lipid Profile", "Calcium", "Pap Smear", "Urine Routine"],
    color: "secondary",
  },
];

export const TEAM = [
  {
    name: "Dr. Anil Agarwal",
    role: "Founder & Chief Pathologist",
    image: "/team/dr-anil.jpg",
    qualifications: "MBBS, MD (Pathology)",
    experience: `${new Date().getFullYear() - 1985}+ years`,
    description: "Dr. Anil Agarwal founded Clinical Pathology Lab in 1985 with a vision to bring accurate and affordable diagnostic services to Agra. With nearly four decades of experience in clinical and diagnostic pathology, he has personally reviewed hundreds of thousands of reports, earning the trust of generations of patients and physicians across Western UP.",
    specializations: ["Clinical Pathology", "Hematology", "Diagnostic Quality Assurance"],
  },
  {
    name: "Dr. Arpit Agarwal",
    role: "Lead — Histopathology & Cytopathology",
    image: "/team/dr-arpit.jpg",
    qualifications: "MBBS, MD (Pathology)",
    experience: "10+ years",
    description: "Dr. Arpit Agarwal leads CPL's histopathology and cytopathology division, providing critical diagnostic support to surgeons and oncologists in the Agra region. His expertise in tissue diagnosis, FNAC, and cancer pathology has made CPL a referral centre for complex cases that many local labs cannot handle.",
    specializations: ["Histopathology", "Cytopathology", "FNAC", "Cancer Diagnostics", "Immunohistochemistry"],
  },
];

export const TESTIMONIALS = [
  {
    name: "Dr. Rajesh Sharma",
    role: "General Physician, Agra",
    text: "I have been referring my patients to CPL for over 15 years. Their reports are consistently accurate, and I can always reach Dr. Anil for a consultation on complex cases. That personal touch is something chain labs simply cannot offer.",
  },
  {
    name: "Sunita Verma",
    role: "Patient, Agra",
    text: "My family has been visiting CPL since my parents' time. The staff is courteous, reports come on time, and the prices are very reasonable. I trust them completely for all our health check-ups.",
  },
  {
    name: "Dr. Priya Gupta",
    role: "Oncologist, Agra",
    text: "Dr. Arpit's histopathology reports are thorough and clinically relevant. For my cancer patients, having a reliable local pathologist who understands the clinical context is invaluable.",
  },
  {
    name: "Amit Kumar",
    role: "HR Manager, Agra",
    text: "We engaged CPL for our annual employee health screening. They handled 120 employees efficiently, delivered reports within 48 hours, and the coordination was seamless. Highly recommend for corporate health programs.",
  },
  {
    name: "Meena Agarwal",
    role: "Patient, Mainpuri",
    text: "Having a CPL collection centre in Mainpuri has been a blessing. Earlier we had to travel to Agra for reliable blood tests. Now I get the same quality reports right here.",
  },
  {
    name: "Dr. Vinod Saxena",
    role: "Surgeon, Agra",
    text: "For pre-operative investigations and post-surgical biopsy reports, CPL has been my go-to lab for over a decade. The turnaround is quick and the pathology team is always available for discussion.",
  },
];

export const FAQ = [
  {
    question: "How do I book a test at CPL?",
    answer: "You can book a test by calling us at 089792 66757, messaging us on WhatsApp, or simply walking into any of our 6 centres across Agra and Mainpuri. We also offer free home sample collection.",
  },
  {
    question: "Do you offer home sample collection?",
    answer: "Yes, we offer free home sample collection across Agra. Simply call or WhatsApp us to schedule a convenient time. Our trained phlebotomist will visit your home and collect the samples.",
  },
  {
    question: "How long do reports take?",
    answer: "Most routine tests (CBC, blood sugar, lipid profile, etc.) are available within 4-6 hours. Specialized tests like cultures may take 24-72 hours. Histopathology reports are typically ready within 3-5 working days.",
  },
  {
    question: "Can I get my reports online?",
    answer: "Yes, reports can be delivered via WhatsApp or collected from our centres. We are working on an online report portal for even easier access.",
  },
  {
    question: "What should I bring when visiting the lab?",
    answer: "Please bring your doctor's prescription (if any), a valid ID, and any previous reports for comparison. If your test requires fasting, please confirm the duration with us when booking.",
  },
  {
    question: "What are your operating hours?",
    answer: "Our main lab on Bypass Road operates Monday-Saturday 7:00 AM to 8:00 PM, and Sundays 7:00 AM to 2:00 PM. Collection centre timings may vary — please check our Centres page for specific hours.",
  },
  {
    question: "Do you accept insurance or TPA?",
    answer: "We work with select insurance providers and TPAs. Please contact us with your insurance details, and we will confirm coverage and assist with the claim process.",
  },
  {
    question: "Is fasting required before blood tests?",
    answer: "Fasting (10-12 hours, water allowed) is required for tests like Fasting Blood Sugar, Lipid Profile, and certain hormone tests. For other tests, fasting is generally not needed. We will inform you of specific requirements when you book.",
  },
  {
    question: "How is CPL different from national chain labs?",
    answer: "CPL is a doctor-led lab where every report is reviewed by our senior pathologists — not just processed by machines. With 38+ years of local expertise, we combine the accuracy and range of a large lab with the personal attention and affordability of a trusted neighbourhood institution.",
  },
  {
    question: "What if my report shows abnormal results?",
    answer: "Our pathologists review every report. If results are critical or significantly abnormal, we proactively contact the patient and/or referring doctor. We also offer consultations with our pathologists to help you understand your results.",
  },
];

export const BLOG_POSTS = [
  {
    slug: "understanding-cbc-results",
    title: "Understanding Your Complete Blood Count (CBC) Results",
    excerpt: "A CBC is one of the most commonly ordered blood tests. Learn what each component measures and what your results mean for your health.",
    date: "2026-03-20",
    category: "Test Education",
    readTime: "5 min read",
  },
  {
    slug: "when-to-get-health-checkup",
    title: "When Should You Get a Full Body Health Check-Up?",
    excerpt: "Preventive health screenings can catch problems early. Here's a guide to when and how often you should get checked based on your age and risk factors.",
    date: "2026-03-15",
    category: "Preventive Health",
    readTime: "4 min read",
  },
  {
    slug: "diabetes-tests-explained",
    title: "Diabetes Tests Explained: FBS, PPBS, HbA1c, and More",
    excerpt: "Confused about the different diabetes tests? We break down what each test measures, when it's ordered, and what your numbers mean.",
    date: "2026-03-10",
    category: "Test Education",
    readTime: "6 min read",
  },
  {
    slug: "thyroid-panel-guide",
    title: "What Is a Thyroid Panel and Why Does It Matter?",
    excerpt: "Thyroid disorders are extremely common in India. Learn about T3, T4, and TSH tests, and what abnormal results could indicate.",
    date: "2026-03-05",
    category: "Test Education",
    readTime: "5 min read",
  },
];
