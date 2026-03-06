require("dotenv").config();
const mongoose = require("mongoose");
const Admin = require("./models/Admin");
const Hero = require("./models/Hero");
const About = require("./models/About");
const { Skill, TechBadge } = require("./models/Skill");
const Project = require("./models/Project");
const Education = require("./models/Education");
const { ContactInfo } = require("./models/Contact");
const Footer = require("./models/Footer");

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected to MongoDB");

  // Admin
  const adminCount = await Admin.countDocuments();
  if (adminCount === 0) {
    await Admin.create({ username: "admin", password: "admin123" });
    console.log("✅ Admin created: admin / admin123");
  }

  // Hero
  if (!(await Hero.findOne())) {
    await Hero.create({
      name: "Md. Sabbir Hosen",
      navName: "Md. Sabbir Hosen",
      title: "Full Stack Developer",
      tagline: "Passionate about building scalable web applications with MERN stack, NestJS, and modern technologies.",
      availableForOpportunities: true,
      stats: [
        { value: "500+", label: "Problems Solved" },
        { value: "10+", label: "Projects Built" },
        { value: "40+", label: "Achievements" },
      ],
      navLinks: [
        { label: "About", href: "#about", order: 1 },
        { label: "Skills", href: "#skills", order: 2 },
        { label: "Projects", href: "#projects", order: 3 },
        { label: "Experience", href: "#experience", order: 4 },
        { label: "Contact", href: "#contact", order: 5 },
      ],
      socialLinks: [
        { platform: "GitHub", url: "https://github.com/", icon: "github", order: 1 },
        { platform: "LinkedIn", url: "https://linkedin.com/", icon: "linkedin", order: 2 },
        { platform: "Twitter", url: "https://twitter.com/", icon: "twitter", order: 3 },
      ],
    });
    console.log("✅ Hero seeded");
  }

  // About
  if (!(await About.findOne())) {
    await About.create({
      sectionTitle: "About Me",
      sectionSubtitle: "Passionate about creating digital experiences that make a difference",
      bio: "Hello! I'm Md. Sabbir Hosen, a passionate Computer Science student at Rajshahi Science and Technology University with a strong focus on full-stack development. I specialize in MERN stack, NestJS, and modern technologies.\n\nMy journey in software development is driven by a love for problem solving. I've solved over 500 problems across various platforms like LeetCode, Codeforces, and OJ. As Vice President of CSE Club at PSTU, I've led workshops and mentored students, while building production-ready applications that serve real users.",
      traits: [
        { icon: "code", title: "Clean Code", description: "Writing maintainable and scalable solutions", order: 1 },
        { icon: "lightbulb", title: "Problem Solving", description: "Finding innovative solutions to complex challenges", order: 2 },
        { icon: "refresh", title: "Continuous Learning", description: "Always staying up-to-date with the latest technologies", order: 3 },
      ],
    });
    console.log("✅ About seeded");
  }

  // Skills
  if ((await Skill.countDocuments()) === 0) {
    await Skill.insertMany([
      { name: "React.js", category: "Frontend", percentage: 90, order: 1 },
      { name: "Next.js", category: "Frontend", percentage: 85, order: 2 },
      { name: "TypeScript", category: "Frontend", percentage: 80, order: 3 },
      { name: "Tailwind CSS", category: "Frontend", percentage: 90, order: 4 },
      { name: "Node.js", category: "Backend", percentage: 88, order: 1 },
      { name: "Express.js", category: "Backend", percentage: 85, order: 2 },
      { name: "NestJS", category: "Backend", percentage: 75, order: 3 },
      { name: "JWT", category: "Backend", percentage: 80, order: 4 },
      { name: "MongoDB", category: "Database & Tools", percentage: 90, order: 1 },
      { name: "PostgreSQL", category: "Database & Tools", percentage: 70, order: 2 },
      { name: "Docker", category: "Database & Tools", percentage: 65, order: 3 },
      { name: "Git", category: "Database & Tools", percentage: 90, order: 4 },
    ]);
    console.log("✅ Skills seeded");
  }

  // Tech Badges
  if ((await TechBadge.countDocuments()) === 0) {
    const badges = ["GitHub","JavaScript","React","Redux","Next.js","Node.js","Express","NestJS","MongoDB","MySQL","PostgreSQL","Prisma","TypeScript","REST","GraphQL","Docker","AWS","Figma","Slack","Jira","Git","HTML","CSS","Tailwind"];
    await TechBadge.insertMany(badges.map((name, i) => ({ name, order: i })));
    console.log("✅ Tech badges seeded");
  }

  // Projects
  if ((await Project.countDocuments()) === 0) {
    await Project.insertMany([
      {
        title: "CodeMD Web-based IDE",
        tag: "Featured",
        description: "A full-featured web-based IDE supporting multi-language execution and AI-powered code assistance using Cokai API...",
        techStack: ["MERN Stack", "TypeScript", "Redux", "Monaco Editor", "Socket.IO"],
        githubUrl: "https://github.com/",
        liveUrl: "https://liveurl.com/",
        isFeatured: true, order: 1,
      },
      {
        title: "AI Website Builder Platform",
        tag: "Released",
        description: "An AI-powered website builder using intelligent AI/Builder Story that transforms user prompts into production-ready websites with full-on generation and error handling.",
        techStack: ["React", "Express", "TypeScript", "OpenAI", "MongoDB"],
        githubUrl: "https://github.com/",
        liveUrl: "https://liveurl.com/",
        isFeatured: true, order: 2,
      },
      {
        title: "NestJS Content Management API",
        tag: "",
        description: "A production-grade CMS API built with NestJS, featuring role-based access control, content versioning, and media management.",
        techStack: ["NestJS", "TypeScript", "PostgreSQL", "JWT"],
        githubUrl: "https://github.com/",
        liveUrl: "",
        isFeatured: false, order: 1,
      },
      {
        title: "E-Commerce Backend API",
        tag: "",
        description: "Complete e-commerce backend with product management, order processing, payment integration, and inventory tracking.",
        techStack: ["Node.js", "Express", "MongoDB", "Stripe"],
        githubUrl: "https://github.com/",
        liveUrl: "",
        isFeatured: false, order: 2,
      },
      {
        title: "AI Portfolio Job Search Platform",
        tag: "",
        description: "An intelligent job search platform built using React with AI-powered resume matching and job recommendation algorithms.",
        techStack: ["PHP", "MySQL", "React", "+2"],
        githubUrl: "https://github.com/",
        liveUrl: "",
        isFeatured: false, order: 3,
      },
    ]);
    console.log("✅ Projects seeded");
  }

  // Education
  if ((await Education.countDocuments()) === 0) {
    await Education.insertMany([
      {
        type: "education",
        degree: "B.Sc. in Computer Science and Engineering",
        institution: "Pabna University of Science and Technology",
        startDate: "January 2020",
        endDate: "December 2025",
        current: true,
        description: "Focused on software engineering, web development, data structures and algorithms. Active leader as Vice President of CSE Club.",
        highlights: [
          "Part of CSE Club (2022 – December 2025)",
          "Led 5+ workshops with 100+ participants",
          "Coordinated 10+ SPTU & National level events",
          "Mentored 20+ students on technology projects and skills",
        ],
        order: 1,
      },
    ]);
    console.log("✅ Education seeded");
  }

  // Contact Info
  if (!(await ContactInfo.findOne())) {
    await ContactInfo.create({
      sectionTitle: "Get In Touch",
      sectionSubtitle: "Have a project in mind or want to discuss opportunities? I'd love to hear from you!",
      letsConnectTitle: "Let's Connect",
      letsConnectSubtitle: "I'm always open for discussing new opportunities, interesting projects, or just having a conversation about technology and development.",
      email: "sabbir@example.com",
      phone: "+880 1234-567890",
      location: "Dhaka, Bangladesh",
      availableFor: ["Freelance Projects", "Full-time Opportunities", "Consulting", "Technical Discussions"],
      sendMessageTitle: "Send Message",
      sendMessageSubtitle: "Fill out the form below and I'll get back to you as soon as possible",
    });
    console.log("✅ Contact info seeded");
  }

  // Footer
  if (!(await Footer.findOne())) {
    await Footer.create({
      name: "Md. Sabbir Hosen",
      bio: "Full Stack Developer passionate about creating digital experiences with modern technologies.",
      quickLinks: [
        { label: "About", href: "#about", order: 1 },
        { label: "Skills", href: "#skills", order: 2 },
        { label: "Projects", href: "#projects", order: 3 },
        { label: "Experience", href: "#experience", order: 4 },
        { label: "Contact", href: "#contact", order: 5 },
      ],
      connectLinks: [
        { platform: "GitHub", url: "https://github.com/", icon: "github", order: 1 },
        { platform: "LinkedIn", url: "https://linkedin.com/", icon: "linkedin", order: 2 },
        { platform: "Twitter", url: "https://twitter.com/", icon: "twitter", order: 3 },
        { platform: "Facebook", url: "https://facebook.com/", icon: "facebook", order: 4 },
      ],
      copyright: "© 2024 Md. Sabbir Hosen. All rights reserved.",
    });
    console.log("✅ Footer seeded");
  }

  console.log("\n🎉 Database seeded successfully!");
  console.log("🔐 Login: admin / admin123");
  process.exit(0);
}

seed().catch((err) => { console.error(err); process.exit(1); });
