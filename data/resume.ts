import { ResumeData } from '../types';

export const resumeData: ResumeData = {
  personal: {
    name: "JINESH CHUDASAMA",
    title: "SENIOR EXECUTIVE - IT SECURITY",
    tagline: "Enhancing digital resilience through VAPT, Cloud Security, and Threat Intelligence.",
    location: "Mumbai, India",
    email: "jineshc13.work@gmail.com",
    github: "github.com/JineshC13",
    linkedin: "linkedin.com/in/Jinesh-chudasama"
  },
  about: "I am a Cyber Security professional with a Bachelor's in Computer Engineering and Honors in Cyber Security. Currently serving as a Senior Executive - IT Security at Bandhan AMC, I lead initiatives in Brand & Dark Web Monitoring, VAPT, and Cloud Security. I have a strong track record of closing 1,000+ incidents, strengthening email security protocols, and performing rigorous threat modeling. As a keen Bug Bounty Hunter, I combine offensive tradecraft with defensive strategies to protect critical assets.",
  skills: [
    {
      name: "Core Expertise (Advanced)",
      skills: ["Nessus", "Burp Suite", "Nmap", "OWASP ZAP", "CloudSEK", "Cymulate", "VAPT"]
    },
    {
      name: "Operational (Intermediate)",
      skills: ["GCP Security", "Threat Modeling", "Hardening (CIS)", "Email Security", "Red Teaming", "Incident Response"]
    },
    {
      name: "Exposure & Tools",
      skills: ["Morphisec", "SentinelOne", "Active Directory Security", "SAST", "Cloud Armor", "VPC"]
    }
  ],
  experience: [
    {
      id: "exp-1",
      role: "Senior Executive - IT Security",
      company: "Bandhan AMC",
      period: "Jun 2024 - Present",
      description: "Leading security operations including brand monitoring, vulnerability assessment, and cloud infrastructure security.",
      achievements: [
        "Led Brand & Dark Web Monitoring (CloudSEK) — closed 1,000+ incidents and analyzed 50,000+ events.",
        "Performed Internal/External VAPT (apps, servers, DBs) using Nessus, Burp, Nmap, ZAP; ensured CIS compliance.",
        "Supported Red Teaming & AD Security by validating vendor findings and retesting exploited vectors.",
        "Executed Adversary Simulations (BAS/CART) to test security tools detection capabilities.",
        "Strengthened Email Security (DMARC, SPF, DKIM) and assisted SOC with EDR investigations (SentinelOne)."
      ],
      tech: ["GCP", "CloudSEK", "Nessus", "SentinelOne", "Burp Suite"]
    }
  ],
  projects: [
    {
      id: "proj-1",
      title: "Bug Bounty Hunting",
      description: "Active participation in bug bounty programs, acknowledged for identifying critical vulnerabilities and contributing to enhanced digital security across various platforms.",
      tech: ["Web Security", "Exploitation", "Reporting"],
      category: "Red Team",
      link: "https://github.com/JineshC13"
    },
    {
      id: "proj-2",
      title: "Adversary Simulation (BAS)",
      description: "Executed Breach and Attack Simulations (BAS/CART) to validate security tool detection capabilities, reviewing gaps and recommending countermeasures for the organization.",
      tech: ["Cymulate", "Attack Simulation", "Defense Evasion"],
      category: "Research"
    },
    {
      id: "proj-3",
      title: "GCP Security Hardening",
      description: "Comprehensive review and remediation of GCP Security Posture, including VPC firewall rules, Cloud Armor configurations, and SCC findings analysis.",
      tech: ["GCP", "Cloud Armor", "VPC"],
      category: "DevSecOps"
    }
  ],
  certifications: [
    { name: "B.E. Computer Engineering", issuer: "Shah & Anchor Kutchhi Engg. College", date: "2024" },
    { name: "Honors in Cyber Security", issuer: "Mumbai University", date: "2024" },
    { name: "Bandhan AMC Star Award", issuer: "Quarterly Performance", date: "2025" }
  ]
};