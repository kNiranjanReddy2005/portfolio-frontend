export const company = {
  name: "Naval Solution",
  shortName: "Naval",
  email: "briskodetechnology@gmail.com",
  hrEmail: "hr@briskodetechnology.com",
  phone: "+91 93483 54248 / +91 81178 56483",
  whatsapp: "https://wa.me/919348354248",
  address: "Plot no 222, District Center, Chandrasekharpur, Bhubaneswar, Odisha 751016",
  social: {
    facebook: "https://www.facebook.com/briskodetechnologypvtltd",
    linkedin: "https://www.linkedin.com/company/flyingdata-technology/posts/",
    instagram: "https://www.instagram.com/briskode_technology_pvtltd/"
  }
};

export const stats = [
  { value: "50+", label: "Projects" },
  { value: "100+", label: "Happy Clients" },
  { value: "2+", label: "Years Experience" },
  { value: "10+", label: "Awards" }
];

export const serviceGroups = {
  Development: [
    "Web Development",
    "Mobile App Development",
    "Software Development",
    "WordPress Development",
    "Shopify Development",
    "E-Commerce Solutions"
  ],
  "Design & Branding": ["UI/UX Design", "Branding Design"],
  "Digital Marketing": [
    "SEO Services",
    "Digital Marketing",
    "PPC Management",
    "Email Marketing",
    "Content Marketing & Blogging",
    "Reputation Management",
    "Analytics & Tracking"
  ],
  "Business Solutions": ["IT Consulting", "Cloud Solutions", "Public Relations (PR)"],
  "Industry Solutions": [
    "Real Estate Solutions",
    "Construction Solutions",
    "Cleaning Services Solutions",
    "Automotive Solutions"
  ]
};

export const portfolio = [
  ["AmaBuguda", "https://www.amabuguda.com/", "Govt"],
  ["Mudrasathi", "https://www.mudrasathi.com/", "Web"],
  ["Ashish Enterprises", "https://www.ashishenterprises.org/", "Enterprise"],
  ["SJ Classes", "https://www.sjclasses.co.in/", "Web"],
  ["Sailesh Mishra", "http://www.saileshmishra.com", "Web"],
  ["JJKM ORG", "http://www.jjkm.org.in", "Enterprise"],
  ["Trupti Trucknbus", "http://www.truptitrucknbus.com", "Enterprise"],
  ["Easy Soltechs", "http://www.easysoltechs.com", "Web"],
  ["Shaasya Swornam", "http://www.shaasyaswornam.com", "Web"],
  ["Ganjam NAC", "https://swachhganjam.in/", "Govt"],
  ["Gopalapur NAC", "https://swachhgopalpur.in", "Govt"],
  ["PB Associate", "https://pbassociate.in/", "Web"],
  ["Besthomedeveloper", "http://besthomedeveloper.com", "Web"],
  ["Pattachitra", "http://pattachitra.com", "Web"]
].map(([title, link, category], index) => ({
  title,
  link,
  category,
  image: `/assets/partner/project-${index + 1}.jpg`
}));

export const internships = [
  {
    title: "Web Developer Internship",
    duration: "3 Months",
    fee: "₹6,000 + ₹1,000 Reg Fee",
    skills: ["HTML", "CSS", "Bootstrap", "JavaScript", "Python Basics"]
  },
  {
    title: "Full Stack Developer Internship",
    duration: "6 Months",
    fee: "₹12,000 + ₹1,000 Reg Fee",
    skills: ["React", "Node.js", "MongoDB", "Express", "Cloud Deployment"]
  }
];

export const products = [
  "HRMS",
  "School Management",
  "Truck Association",
  "Hotel Management",
  "Real Estate ERP",
  "Billing System",
  "Institute Management Software",
  "Gym Management",
  "Waste Management Govt N.A.C"
].map((title) => {
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const demoLinks = {
    hrms: "https://nebolla.com/",
    "hotel-management": "https://hotel232.netlify.app/",
    "gym-management": "https://gym07.netlify.app/",
    "billing-system": "https://unisexsalonn.netlify.app/",
    "waste-management-govt-n-a-c": "https://amabuguda.com/",
    "real-estate-erp": "https://coxworld.org/",
    "truck-association": "https://truck-association-hub.vercel.app/login"
  };

  return {
    title,
    slug,
    subtitle: `${title} software designed for faster operations and cleaner reporting.`,
    description:
      "A scalable digital solution built to reduce manual work, improve visibility, and help teams manage everyday business processes with confidence.",
    features: ["Role-based access", "Dashboard analytics", "Secure records", "Responsive interface"],
    benefits: ["Save time", "Improve accuracy", "Centralize data", "Scale easily"],
    demo: demoLinks[slug] || "/contact"
  };
});

export const faqs = [
  {
    question: "How long does a typical project take?",
    answer:
      "A simple website usually takes 4-6 weeks. Larger web apps, mobile apps, or ERP solutions are scoped after discovery."
  },
  {
    question: "Do you provide support after launch?",
    answer:
      "Yes. Briskode provides support and maintenance plans so your product stays stable, secure, and updated."
  },
  {
    question: "Can you work with an existing codebase?",
    answer:
      "Yes. The team can improve, extend, modernize, or rebuild existing applications depending on project needs."
  }
];
