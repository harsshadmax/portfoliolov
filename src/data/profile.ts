// Central content management — edit this file to update the portfolio.
export const RESUME_URL =
  "https://www.dropbox.com/scl/fi/sz9ik2vxneqddsefgbhki/harsshadresume.pdf?rlkey=vhhodng0b44y9hhgtzc7mh7yy&st=cg4rs8bf&dl=0";

// Drop a file at /public/images/profile.jpg (or change this path) to set the avatar.
// If the file is missing, the Hero falls back to a stylish "HP" placeholder.
export const PROFILE_IMAGE = "/images/profile.jpg";

export const profile = {
  name: "Harsshad PA",
  role: "Cybersecurity Researcher / OSINT Specialist / Future Red Team Operator",
  bio: "Passionate cybersecurity enthusiast focused on penetration testing, OSINT investigations, web application security, cloud technologies, and modern web deployment.",
  location: "Chennai, India",
  email: "harsshadpa@gmail.com",
  github: "https://github.com/harsshadmax",
  linkedin: "https://www.linkedin.com/in/harsshad-pa-215000370",
  resume: RESUME_URL,
  profileImage: PROFILE_IMAGE,
  stats: [
    { value: "5+", label: "Projects Built" },
    { value: "3", label: "Certifications in Progress" },
    { value: "15+", label: "Technologies Learned" },
    { value: "15+", label: "GitHub Contributions" },
  ],
};

export type ProjectStatus = "Completed" | "In Progress" | "Planned";

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  github?: string;
  demo?: string;
  image?: string;
  category: string;
  status: ProjectStatus;
  features?: string[];
  accent?: string;
}

export const projects: Project[] = [
  {
    title: "CyberRebel666",
    description:
      "A website focused on encryption and decryption functionalities designed to improve understanding of secure password handling and cryptographic concepts.",
    technologies: ["HTML", "CSS", "JavaScript", "Cryptography"],
    github: "https://github.com/harsshadmax/cyberrebel666.git",
    demo: "https://github.com/harsshadmax/cyberrebel666.git",
    category: "Cybersecurity Tool",
    status: "Completed",
    features: ["Encryption", "Decryption", "Password Security"],
    accent: "var(--neon-cyan)",
  },
  {
    title: "WisherOne",
    description:
      "A creative birthday wishing website designed to provide personalized celebration experiences through engaging user interactions.",
    technologies: ["HTML", "CSS", "JavaScript", "Vercel"],
    github: "https://github.com/harsshadmax/party-sparkle-link.git",
    demo: "https://github.com/harsshadmax/party-sparkle-link.git",
    category: "Web Development",
    status: "Completed",
    features: ["Personalized Greetings", "Interactive Design", "Modern UI"],
    accent: "var(--neon-purple)",
  },
];
