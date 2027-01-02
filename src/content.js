
export const profile = {
  name: "Nanami Buchanan",
  intro: "Computer science student at UT Austin who designs software and builds it.",
  about: "I've taken a medical device feature from Figma mockups to a tested app, and led a hackathon team from idea to finished product in 24 hours. I'm also earning a certificate in Design Strategies, and I speak Japanese.",
  email: "ncb996@eid.utexas.edu",
  github: "https://github.com/Nanamib",
  linkedin: "https://www.linkedin.com/in/nanami-buchanan",
  resume: "/resume.pdf",
};

export const projects = [
  {
    name: "DermaTone",
    tech: "React, Vite, Tailwind CSS, FastAPI, Python, Claude Sonnet Vision",
    problem: "Bias in healthcare technology. DermaTone is a skin analysis app with prompts tailored for deeper skin tones.",
    built: "I led a team of 4 and co-developed the full-stack app. It classifies skin tone on the 10-level Monk scale and returns possible conditions, confidence, and urgency. I also built a unit-tested fuzzy search over 20+ dermatology terms.",
    challenge: "Keeping image analysis fast and affordable. We downscaled images to 1024px, cached prompts, and added lighting checks that flag poor photos.",
    result: "We went from concept to final product in 24 hours at HookemHacks 2025.",
    code: "", 
  },
  {
    name: "Typing Speed Test",
    tech: "JavaScript, HTML, LocalStorage",
    problem: "", 
    built: "A typing test inspired by MonkeyType that calculates WPM, net WPM, and accuracy as you type, and saves your performance history in the browser.",
    challenge: "", 
    result: "",
    code: "", 
  },
];

export const experience = [
  {
    role: "Software Engineering Intern, R&D",
    place: "Prytime Medical Devices",
    dates: "June – July 2026",
    points: [
      "Owned the radiology and eFAST ultrasound review feature for ARTI-PRO, from Figma mockups through .NET MAUI implementation and testing.",
      "Engineered offline case management so users can create and load patient scenarios without a network.",
      "Surfaced about 100 bugs and improvement areas before launch, with about 80% resolved.",
    ],
  },
  {
    role: "Student Analyst (SOC Trainee)",
    place: "UT Regional Security Operations Center",
    dates: "From January 2027",
    points: [
      "Security operations training in alert triage, investigation workflows, and technical report writing.",
      "Investigating simulated incidents using log analysis and the MITRE ATT&CK framework.",
    ],
  },
];

export const about = {
  education: "B.S. in Computer Science, Certificate in Design Strategies, The University of Texas at Austin. Expected 2029.",
  skills: {
    Languages: "Java, Python, JavaScript, C, C#, SQL, ARM64 Assembly",
    "Web and apps": "React, FastAPI, Vite, Tailwind CSS, Bootstrap, .NET MAUI",
    Tools: "Git, Linux, Figma",
  },
  activities: [
    "Jr. Webmaster, Association of Black Computer Scientists",
    "Senator, Texas herScript",
    "Student volunteer and speaker, CS Roadshow",
    "AWS ReachBack, Fall 2026 cohort",
  ],
};