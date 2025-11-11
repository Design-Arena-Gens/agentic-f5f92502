"use client";

import { motion } from "framer-motion";
import { FaReact, FaAngular, FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { SiTypescript, SiJavascript, SiTailwindcss, SiNextdotjs, SiRedux } from "react-icons/si";

export default function Home() {
  const skills = [
    { name: "React", icon: FaReact, color: "#61DAFB" },
    { name: "Angular", icon: FaAngular, color: "#DD0031" },
    { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
    { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
    { name: "Redux", icon: SiRedux, color: "#764ABC" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  ];

  const projects = [
    {
      title: "E-Commerce Platform",
      tech: "React, Redux, TypeScript",
      description: "Full-featured e-commerce application with cart management, payment integration, and real-time inventory tracking.",
      highlights: ["State Management", "Payment APIs", "Responsive Design"]
    },
    {
      title: "Enterprise Dashboard",
      tech: "Angular, RxJS, Material UI",
      description: "Complex admin dashboard for data visualization and management with role-based access control.",
      highlights: ["Real-time Data", "Advanced Charts", "RBAC"]
    },
    {
      title: "Social Media App",
      tech: "Next.js, React, TailwindCSS",
      description: "Modern social platform with infinite scroll, image uploads, and real-time notifications.",
      highlights: ["SSR/SSG", "Optimistic UI", "WebSockets"]
    },
    {
      title: "Task Management Tool",
      tech: "Angular, NgRx, Firebase",
      description: "Collaborative task management with drag-and-drop, real-time updates, and team features.",
      highlights: ["Drag & Drop", "Real-time Sync", "Team Collaboration"]
    }
  ];

  const experience = [
    {
      role: "Frontend Developer",
      company: "Tech Solutions Inc.",
      period: "2022 - Present",
      achievements: [
        "Led migration from Angular to React for core product, reducing bundle size by 40%",
        "Implemented component library used across 5+ projects",
        "Mentored 3 junior developers in modern frontend practices"
      ]
    },
    {
      role: "Junior Frontend Developer",
      company: "Digital Innovations Ltd.",
      period: "2021 - 2022",
      achievements: [
        "Built responsive web applications using Angular and React",
        "Improved page load performance by 60% through code splitting",
        "Collaborated with UX team to implement pixel-perfect designs"
      ]
    }
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Frontend Developer
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8">
              3 Years of Experience | React & Angular Specialist
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
              Passionate about building beautiful, performant, and accessible web applications.
              Specialized in modern JavaScript frameworks with a focus on user experience and clean code.
            </p>
            <div className="flex gap-4 justify-center">
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition"
              >
                View Projects
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition"
              >
                Get in Touch
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 bg-gray-50 dark:bg-slate-800">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-12"
          >
            Technical Skills
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
                className="bg-white dark:bg-slate-700 p-6 rounded-xl shadow-lg flex flex-col items-center gap-3"
              >
                <skill.icon size={48} style={{ color: skill.color }} />
                <span className="font-semibold">{skill.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-12"
          >
            Work Experience
          </motion.h2>
          <div className="space-y-8">
            {experience.map((job, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg"
              >
                <h3 className="text-2xl font-bold mb-2">{job.role}</h3>
                <p className="text-primary font-semibold mb-2">{job.company}</p>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{job.period}</p>
                <ul className="space-y-2">
                  {job.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-primary mt-1">▹</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-gray-50 dark:bg-slate-800">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-12"
          >
            Featured Projects
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white dark:bg-slate-700 p-6 rounded-xl shadow-lg"
              >
                <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                <p className="text-primary font-semibold mb-3">{project.tech}</p>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.highlights.map((highlight, i) => (
                    <span
                      key={i}
                      className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-6"
          >
            Get In Touch
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xl text-gray-600 dark:text-gray-300 mb-12"
          >
            I'm currently open to new opportunities and interesting projects.
            Let's build something amazing together!
          </motion.p>
          <div className="flex justify-center gap-6">
            <motion.a
              href="mailto:developer@example.com"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-white p-4 rounded-full hover:bg-blue-600 transition"
            >
              <FaEnvelope size={24} />
            </motion.a>
            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-white p-4 rounded-full hover:bg-blue-600 transition"
            >
              <FaGithub size={24} />
            </motion.a>
            <motion.a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-white p-4 rounded-full hover:bg-blue-600 transition"
            >
              <FaLinkedin size={24} />
            </motion.a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-gray-50 dark:bg-slate-800 text-center">
        <p className="text-gray-600 dark:text-gray-400">
          © 2025 Frontend Developer Portfolio. Built with Next.js, React & Tailwind CSS.
        </p>
      </footer>
    </main>
  );
}
