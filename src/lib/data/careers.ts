export type JobDepartment = "Engineering" | "Sales" | "Support" | "Operations" | "Marketing";
export type JobType = "Full-time" | "Part-time" | "Contract";

export interface JobListing {
  id: string;
  title: string;
  department: JobDepartment;
  location: string;
  type: JobType;
  description: string;
  requirements: string[];
  benefits: string[];
  postedDate: string;
}

export const CAREER_JOBS: JobListing[] = [
  {
    id: "sales-executive-power-tools",
    title: "Senior Sales Executive - Power Tools",
    department: "Sales",
    location: "Colombo, Sri Lanka",
    type: "Full-time",
    description: "We are looking for an experienced Sales Executive to lead our power tools division. You will be responsible for managing B2B relationships with construction firms, expanding our dealer network, and driving revenue growth for top-tier brands like Makita and DeWalt.",
    requirements: [
      "Minimum 3 years of experience in B2B sales, preferably in construction or industrial equipment.",
      "Proven track record of meeting and exceeding sales targets.",
      "Excellent communication and negotiation skills in English and Sinhala (Tamil is a plus).",
      "Valid driver's license and willingness to travel island-wide."
    ],
    benefits: [
      "Competitive base salary + performance-based commission.",
      "Company vehicle and fuel allowance.",
      "Comprehensive health insurance.",
      "Annual performance bonuses."
    ],
    postedDate: "2026-06-15"
  },
  {
    id: "service-engineer-generators",
    title: "Service Engineer - Generators",
    department: "Engineering",
    location: "Colombo, Sri Lanka",
    type: "Full-time",
    description: "Join our expert technical team as a Service Engineer specialized in industrial generators. You will be responsible for the installation, commissioning, maintenance, and repair of heavy-duty generator sets across various client sites.",
    requirements: [
      "BSc/HND in Electrical or Mechanical Engineering.",
      "At least 2 years of hands-on experience with industrial generators (Honda, Kohler, etc.).",
      "Strong diagnostic and troubleshooting skills.",
      "Ability to read and interpret complex electrical diagrams.",
      "Willingness to respond to emergency breakdowns."
    ],
    benefits: [
      "Industry-leading remuneration package.",
      "Continuous factory training from international brands.",
      "Health and life insurance coverage.",
      "Overtime and on-call allowances."
    ],
    postedDate: "2026-07-02"
  },
  {
    id: "customer-support-specialist",
    title: "Customer Support Specialist",
    department: "Support",
    location: "Colombo, Sri Lanka",
    type: "Full-time",
    description: "Be the first point of contact for our valued clients. The Customer Support Specialist will handle inquiries regarding product specifications, warranty claims, and service scheduling, ensuring a premium customer experience.",
    requirements: [
      "Diploma or Degree in Business Administration, Communications, or related field.",
      "1-2 years of experience in customer service or a call center environment.",
      "Exceptional verbal and written communication skills.",
      "Proficiency in CRM software and MS Office.",
      "Strong problem-solving attitude with a high degree of empathy."
    ],
    benefits: [
      "Competitive salary package.",
      "Regular training and career development opportunities.",
      "Friendly and collaborative work environment.",
      "Health insurance."
    ],
    postedDate: "2026-07-10"
  },
  {
    id: "logistics-coordinator",
    title: "Logistics Coordinator",
    department: "Operations",
    location: "Peliyagoda, Sri Lanka",
    type: "Full-time",
    description: "We are seeking a highly organized Logistics Coordinator to manage inventory flow, oversee warehouse operations, and coordinate island-wide deliveries ensuring our dealers and clients receive their equipment on time.",
    requirements: [
      "Diploma in Logistics, Supply Chain Management, or equivalent.",
      "Minimum 2 years of experience in warehouse and transport management.",
      "Familiarity with ERP systems and inventory tracking software.",
      "Ability to work in a fast-paced environment and manage multiple priorities."
    ],
    benefits: [
      "Competitive remuneration.",
      "Performance-based incentives.",
      "Health and accident insurance.",
      "Company transport to the facility."
    ],
    postedDate: "2026-07-18"
  }
];

export const getJobById = (id: string): JobListing | undefined => {
  return CAREER_JOBS.find((job) => job.id === id);
};

export const getJobsByFilters = (department: JobDepartment | "All", type: JobType | "All"): JobListing[] => {
  return CAREER_JOBS.filter((job) => {
    const matchDept = department === "All" || job.department === department;
    const matchType = type === "All" || job.type === type;
    return matchDept && matchType;
  });
};
