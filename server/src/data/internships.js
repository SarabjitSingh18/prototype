const internships = [
    {
    id: 1,
    title: "Web Developer Intern",
    description: "Frontend + backend tasks",
    skills: ["javascript", "react", "node"],
    min_education: "btech",
    sector: "IT",
    location: { state: "Delhi", district: "Central", remote: true },
    tags: ["web", "frontend", "mern"]
  },
  {
    id: 2,
    title: "Data Analyst Intern",
    description: "Work on data cleaning and visualization",
    skills: ["excel", "sql", "python"],
    min_education: "undergrad",
    sector: "Analytics",
    location: { state: "Maharashtra", district: "Mumbai", remote: false },
    tags: ["data", "sql", "excel"]
  },
  {
    id: 3,
    title: "Machine Learning Intern",
    description: "Develop ML models for predictive analytics",
    skills: ["python", "tensorflow", "pandas"],
    min_education: "mtech",
    sector: "AI/ML",
    location: { state: "Karnataka", district: "Bangalore", remote: true },
    tags: ["ml", "ai", "python"]
  },
  {
    id: 4,
    title: "Digital Marketing Intern",
    description: "Assist in SEO and content marketing strategies",
    skills: ["seo", "content writing", "analytics"],
    min_education: "undergrad",
    sector: "Marketing",
    location: { state: "Delhi", district: "South", remote: false },
    tags: ["seo", "content", "marketing"]
  },
  {
    id: 5,
    title: "Graphic Design Intern",
    description: "Create visual content for social media campaigns",
    skills: ["photoshop", "illustrator", "canva"],
    min_education: "bfa",
    sector: "Design",
    location: { state: "Maharashtra", district: "Pune", remote: true },
    tags: ["design", "graphics", "photoshop"]
  },
  {
    id: 6,
    title: "Business Development Intern",
    description: "Identify new business opportunities and partnerships",
    skills: ["communication", "negotiation", "market research"],
    min_education: "mba",
    sector: "Business",
    location: { state: "Uttar Pradesh", district: "Noida", remote: false },
    tags: ["business", "development", "sales"]
  },
  {
    id: 7,
    title: "Cybersecurity Intern",
    description: "Assist in securing company networks and systems",
    skills: ["network security", "ethical hacking", "firewalls"],
    min_education: "btech",
    sector: "IT",
    location: { state: "Tamil Nadu", district: "Chennai", remote: true },
    tags: ["security", "network", "hacking"]
  },
  {
    id: 8,
    title: "Finance Intern",
    description: "Support in financial analysis and reporting",
    skills: ["excel", "financial modeling", "accounting"],
    min_education: "bcom",
    sector: "Finance",
    location: { state: "Delhi", district: "West", remote: false },
    tags: ["finance", "accounting", "excel"]
  },
  {
    id: 9,
    title: "HR Intern",
    description: "Assist in recruitment and employee engagement",
    skills: ["communication", "recruitment", "employee relations"],
    min_education: "mba",
    sector: "Human Resources",
    location: { state: "Maharashtra", district: "Mumbai", remote: true },
    tags: ["hr", "recruitment", "communication"]
  },
  {
    id: 10,
    title: "Content Writing Intern",
    description: "Write articles and blogs for the company website",
    skills: ["writing", "seo", "content creation"],
    min_education: "ba",
    sector: "Content",
    location: { state: "Karnataka", district: "Bangalore", remote: false },
    tags: ["writing", "content", "seo"]
  },
  {
    id: 11,
    title: "Software Development Intern",
    description: "Develop and test software applications",
    skills: ["java", "spring", "hibernate"],
    min_education: "btech",
    sector: "IT",
    location: { state: "Andhra Pradesh", district: "Visakhapatnam", remote: true },
    tags: ["java", "development", "software"]
  },
  {
    id: 12,
    title: "Product Management Intern",
    description: "Assist in product lifecycle management",
    skills: ["product strategy", "market analysis", "roadmapping"],
    min_education: "mba",
    sector: "Product",
    location: { state: "Gujarat", district: "Ahmedabad", remote: false },
    tags: ["product", "management", "strategy"]
  },
  {
    id: 13,
    title: "Sales Intern",
    description: "Support sales team in lead generation and closing deals",
    skills: ["communication", "negotiation", "crm"],
    min_education: "bba",
    sector: "Sales",
    location: { state: "Rajasthan", district: "Jaipur", remote: true },
    tags: ["sales", "communication", "crm"]
  },
  {
    id: 14,
    title: "Supply Chain Intern",
    description: "Assist in logistics and supply chain management",
    skills: ["logistics", "inventory management", "procurement"],
    min_education: "bba",
    sector: "Operations",
    location: { state: "Madhya Pradesh", district: "Indore", remote: false },
    tags: ["supply chain", "logistics", "operations"]
  },
  {
    id: 15,
    title: "Legal Intern",
    description: "Support legal team in research and documentation",
    skills: ["legal research", "contract drafting", "litigation"],
    min_education: "llb",
    sector: "Legal",
    location: { state: "Uttarakhand", district: "Dehradun", remote: true },
    tags: ["legal", "research", "litigation"]
  },
  {
    id: 16,
    title: "Event Management Intern",
    description: "Coordinate and manage company events",
    skills: ["event planning", "logistics", "vendor management"],
    min_education: "bba",
    sector: "Events",
    location: { state: "Haryana", district: "Gurugram", remote: false },
    tags: ["event", "management", "planning"]
  },
  {
    id: 17,
    title: "Architecture Intern",
    description: "Assist in designing building plans and models",
    skills: ["autocad", "sketchup", "revit"],
    min_education: "barch",
    sector: "Architecture",
    location: { state: "Uttar Pradesh", district: "Lucknow", remote: true },
    tags: ["architecture", "design", "autocad"]
  },
  {
    id: 18,
    title: "Public Relations Intern",
    description: "Manage media relations and company image",
    skills: ["media relations", "press releases", "communication"],
    min_education: "bcom",
    sector: "Public Relations",
    location: { state: "Punjab", district: "Chandigarh", remote: false },
    tags: ["public relations", "media", "communication"]
  },
  {
    id: 19,
    title: "Quality Assurance Intern",
    description: "Test and ensure quality of software products",
    skills: ["manual testing", "automation", "bug tracking"],
    min_education: "btech",
    sector: "IT",
    location: { state: "Telangana", district: "Hyderabad", remote: true },
    tags: ["qa", "testing", "automation"]
  },
  {
    id: 20,
    title: "Video Editing Intern",
    description: "Edit and produce video content for marketing",
    skills: ["premiere pro", "after effects", "final cut pro"],
    min_education: "bfa",
    sector: "Media",
    location: { state: "Maharashtra", district: "Mumbai", remote: false },
    tags: ["video editing", "media", "production"]
  },
  {
    id: 21,
    title: "Cloud Computing Intern",
    description: "Work with cloud platforms and services",
    skills: ["aws", "azure", "docker"],
    min_education: "btech",
    sector: "IT",
    location: { state: "Kerala", district: "Kochi", remote: true },
    tags: ["cloud", "aws", "docker"]
  },
  {
    id: 22,
    title: "Blockchain Intern",
    description: "Develop and test blockchain applications",
    skills: ["solidity", "ethereum", "web3"],
    min_education: "btech",
    sector: "Fintech",
    location: { state: "Delhi", district: "East", remote: false },
    tags: ["blockchain", "ethereum", "solidity"]
  },
  {
    id: 23,
    title: "Game Development Intern",
    description: "Design and develop interactive games",
    skills: ["unity", "c#", "game design"],
    min_education: "btech",
    sector: "Gaming",
    location: { state: "Madhya Pradesh", district: "Bhopal", remote: true },
    tags: ["game development", "unity", "c#"]
  },
  {
    id: 24,
    title: "SEO Intern",
    description: "Optimize website content for search engines",
    skills: ["seo", "keyword research", "analytics"],
    min_education: "bba",
    sector: "Marketing",
    location: { state: "Uttarakhand", district: "Dehradun", remote: false },
    tags: ["seo", "marketing", "analytics"]
  },
  // ... add more
];

export default internships;
