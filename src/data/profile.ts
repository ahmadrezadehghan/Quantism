export const profile = {
  name: "Ahmad Dehghan",
  academicName: "Seyed Ahmadreza Dehghanian",
  email: "ahmadrzdeh@gmail.com",
  phones: ["+98-930-040-4213"],
  site: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://quantism.vercel.app").origin,
  resume: "/Ahmad-Dehghan-Resume.pdf",
  founderRoles: ["Founder of MNC", "Founder of NNC"],
};

export const profiles = {
  github: { name: "GitHub", url: "https://github.com/ahmadrezadehghan" },
  linkedin: { name: "LinkedIn", url: "https://www.linkedin.com/in/ahmad-dehghan-035441185/" },
  instagram: { name: "Instagram", url: "https://www.instagram.com/ahmad.rza.dehghan/" },
  telegram: { name: "Telegram", url: "https://t.me/ahmadreza_dehghanian" },
  orcid: { name: "ORCID", url: "https://orcid.org/0009-0005-6007-6343" },
  scholar: { name: "Google Scholar", url: "https://scholar.google.com/citations?user=di6JwXMAAAAJ" },
  quantism: { name: "Quantism", url: profile.site },
};

export const education = [
  {
    degree: "M.Sc. in Software Engineering",
    period: "Sep 2023 – Feb 2026",
    gpa: "3.8 / 4.0",
    label: "Thesis",
    project: "Fine-Tuning GPT-3.5 for Structured Question Answering on Unstructured Telegram Financial Data",
    courses: "Advanced Software Engineering, Machine Learning, Software Testing, Advanced Algorithms, Big Data Analytics, Advanced Data Mining",
  },
  {
    degree: "B.Sc. in Computer Engineering",
    period: "Sep 2018 – Jul 2023",
    gpa: "3.6 / 4.0",
    label: "Undergraduate project",
    project: "Design and Implementation of an Intelligent Recommendation System Using Neural Collaborative Filtering",
    courses: "Data Structures and Algorithms, Artificial Intelligence, Computer Networks, Database Systems, Operating Systems, Machine Learning Fundamentals",
  },
];

export const references = [
  {
    name: "Bita Behrouzi",
    title: "Assistant Professor",
    emails: ["Bita.Behrouzi@mainehealth.org", "Bita.Behrouzi@tufts.edu"],
    phone: "603-276-9009",
  },
  {
    name: "Mohammad Ali Zare Chahooki",
    title: "Assistant Professor, Department of Computer Science",
    emails: ["chahooki@yazd.ac.ir"],
    phone: "989121400237",
  },
];
