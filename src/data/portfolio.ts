export type ExperienceEntry = {
  company: string;
  role: string;
  duration: string;
  location: string;
  impact: string[];
  logo: string;
};

export type ProjectEntry = {
  title: string;
  category: string;
  summary: string;
  problem: string;
  tech: string[];
  features: string[];
  github?: string;
  demo?: string;
  highlight?: string;
};

export type SkillCategory = {
  category: string;
  skills: { name: string; level: number }[];
};

export type EducationEntry = {
  institution: string;
  degree: string;
  duration: string;
  location: string;
  note: string;
  logo: string;
};

export type CertificationEntry = {
  title: string;
  issuer: string;
  year: string;
  badge: string;
};

export type AchievementEntry = {
  title: string;
  description: string;
};

export const experienceEntries: ExperienceEntry[] = [
  {
    company: "Nokia",
    role: "Software Intern — 5G Systems",
    duration: "Aug 2025 – Present",
    location: "Bengaluru, India",
    logo: "/assets/images/nokia.png",
    impact: [
      "Implemented containerized test automation for radio access software, reducing end-to-end test cycle time.",
      "Automated validation scripts in Python to improve regression coverage across communication layers.",
      "Collaborated with cross-functional teams to integrate CI/CD workflows for telecom feature releases.",
    ],
  },
  {
    company: "Robomanthan Pvt. Ltd.",
    role: "Robotics Intern",
    duration: "Jul 2025 – Aug 2025",
    location: "Bengaluru, India",
    logo: "/assets/images/robomanthan.png",
    impact: [
      "Designed and tested robotics control logic for sensor-driven mobile platforms.",
      "Built PCB layouts and verified signal integrity for robot motion subsystems.",
      "Delivered prototype demonstrations using low-latency telemetry and fault detection.",
    ],
  },
  {
    company: "Innovaskill Technologies",
    role: "Internship Trainee",
    duration: "Aug 2024 – Sep 2024",
    location: "Bengaluru, India",
    logo: "/assets/images/innovaskill.png",
    impact: [
      "Developed ladder logic workflows for PLC-based industrial automation systems.",
      "Simulated and optimized control sequences for production line operations.",
      "Improved project documentation, enabling quicker handover and system maintenance.",
    ],
  },
];

export const projectEntries: ProjectEntry[] = [
  {
    title: "Amazon Clone UI",
    category: "Software",
    highlight: "Modern storefront prototype built with design-first polish.",
    summary: "A premium e-commerce landing experience that demonstrates responsive UI design, cart interactions, and polished front-end structure.",
    problem: "Recruiters and engineering leaders need to see clean product design and practical web engineering in a portfolio project.",
    tech: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    features: [
      "Pixel-perfect layout and adaptive mobile design",
      "High-performance CSS interactions and reusable card design",
      "Polished CTA flows for a shopping experience preview",
    ],
    github: "https://github.com/manjunathcshekar/amazon-clone",
  },
  {
    title: "Virtual E-Tongue",
    category: "AI/ML",
    highlight: "A novel sensor-inspired quality assessment system for intelligent material analysis.",
    summary: "An AI-driven system that simulates sensor fusion and predictive analytics for quality grading in a software-defined experiment.",
    problem: "Subjective evaluation is unreliable for material quality; this project provides a data-driven machine learning alternative.",
    tech: ["Python", "Scikit-learn", "Pandas", "Data Visualization"],
    features: [
      "Custom feature engineering for sensor-like inputs",
      "Predictive model validation with cross-fold testing",
      "Dynamic reports for classification and anomaly detection",
    ],
    github: "https://github.com/manjunathcshekar/Virtual-E-Tongue",
  },
  {
    title: "5G Protocol Testbench",
    category: "Networking",
    highlight: "A structured validation suite for next-generation communication stacks.",
    summary: "A concept workbench for telecom protocol verification and integration testing in a 5G environment.",
    problem: "Complex radio software requires repeatable testing and reliable validation across evolving protocol versions.",
    tech: ["Python", "Docker", "Shell", "CI/CD"],
    features: [
      "Automated scenario generation for protocol edge cases",
      "Containerized infrastructure for consistent test execution",
      "Integration readiness checks to accelerate deployment handoff",
    ],
  },
  {
    title: "IoT Monitoring Platform",
    category: "Embedded Systems",
    highlight: "A hardware-software bridge for remote telemetry and real-time visualization.",
    summary: "A lightweight IoT solution built for embedded devices, remote sensing, and dashboard-level monitoring.",
    problem: "Field devices need secure data collection and live telemetry without sacrificing reliability.",
    tech: ["C", "Arduino", "MQTT", "Node.js"],
    features: [
      "Secure publish-subscribe architecture for sensor data",
      "Web-based dashboard with status indicators",
      "Modular device firmware for rapid prototype updates",
    ],
  },
  {
    title: "FPGA Timing Accelerator",
    category: "VLSI",
    highlight: "A demonstration of hardware-aware timing optimization and verification flow.",
    summary: "A showcase of VLSI design thinking through efficient data-path control and timing closure strategies.",
    problem: "Hardware-software integration projects need clarity on performance tradeoffs and implementation discipline.",
    tech: ["Verilog", "FPGA", "Quartus", "Timing Analysis"],
    features: [
      "Synchronous design with optimized pipeline stages",
      "Timing-aware simulation for critical path analysis",
      "Documentation of hardware interface and layout assumptions",
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Software Engineering",
    skills: [
      { name: "System Design", level: 92 },
      { name: "Architecture", level: 88 },
      { name: "Debugging", level: 86 },
    ],
  },
  {
    category: "Programming Languages",
    skills: [
      { name: "Python", level: 94 },
      { name: "C/C++", level: 88 },
      { name: "JavaScript", level: 84 },
    ],
  },
  {
    category: "Networking",
    skills: [
      { name: "5G / Telecom", level: 86 },
      { name: "TCP/IP", level: 82 },
      { name: "Wi-Fi / MQTT", level: 78 },
    ],
  },
  {
    category: "AI / ML",
    skills: [
      { name: "Modeling", level: 82 },
      { name: "Data Processing", level: 85 },
      { name: "Visualization", level: 76 },
    ],
  },
  {
    category: "Embedded / IoT",
    skills: [
      { name: "Firmware", level: 88 },
      { name: "Sensor Systems", level: 81 },
      { name: "Real-time Control", level: 80 },
    ],
  },
  {
    category: "VLSI / Hardware",
    skills: [
      { name: "RTL Design", level: 78 },
      { name: "Timing Analysis", level: 72 },
      { name: "FPGA Prototyping", level: 80 },
    ],
  },
  {
    category: "Cloud / DevOps",
    skills: [
      { name: "Docker", level: 85 },
      { name: "CI/CD", level: 78 },
      { name: "Linux", level: 84 },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git", level: 90 },
      { name: "VS Code", level: 90 },
      { name: "Figma", level: 70 },
    ],
  },
];

export const educationEntries: EducationEntry[] = [
  {
    institution: "BNM Institute of Technology",
    degree: "B.E. in Electronics & Communication Engineering",
    duration: "2022 – 2026",
    location: "Bengaluru, India",
    note: "Autonomous, VTU-affiliated program with a focus on embedded systems, communications, and AI applications.",
    logo: "/assets/images/bnmitlogo.png",
  },
  {
    institution: "National College Jayanagar",
    degree: "Pre-University",
    duration: "2020 – 2021",
    location: "Bengaluru, India",
    note: "Specialized in Physics, Chemistry, and Mathematics with strong engineering foundation.",
    logo: "/assets/images/ncjlogo.png",
  },
  {
    institution: "Appollo National Public School",
    degree: "ICSE Secondary Education",
    duration: "2019 – 2020",
    location: "Bengaluru, India",
    note: "Academic excellence in science and technology with extracurricular leadership exposure.",
    logo: "/assets/images/anpslogo.png",
  },
];

export const certificationEntries: CertificationEntry[] = [
  {
    title: "Cisco Networking Fundamentals",
    issuer: "Cisco Networking Academy",
    year: "2025",
    badge: "Networking",
  },
  {
    title: "AI & ML Foundations",
    issuer: "Coursera",
    year: "2024",
    badge: "AI/ML",
  },
  {
    title: "Embedded Systems Architecture",
    issuer: "Udemy",
    year: "2024",
    badge: "Embedded",
  },
];

export const achievementEntries: AchievementEntry[] = [
  {
    title: "Nokia Internship Selection",
    description: "Chosen for a competitive telecom internship focused on 5G systems and software validation.",
  },
  {
    title: "Robotics Prototype Delivery",
    description: "Built a sensor-driven robotic control prototype during a fast-paced internship.",
  },
  {
    title: "Automation Project Completion",
    description: "Implemented PLC workflows that improved test coverage and handoff quality.",
  },
  {
    title: "Academic Distinction",
    description: "Consistent top performance across engineering coursework and technical projects.",
  },
];
