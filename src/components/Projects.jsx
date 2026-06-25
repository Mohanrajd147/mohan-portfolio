import { motion } from "framer-motion";
const projects = [
  {
    title: "Speech To Text System",
    tech: "Python, Speech Recognition",
    description:
      "Real-time speech recognition application that converts spoken language into text and improves accessibility.",
    github: "https://github.com/Mohanrajd147/deaf-project",
  },
  {
    title: "Product Catalog System",
    tech: "Java, JDBC, SQL",
    description:
      "Spring Boot based product management platform with CRUD operations and REST APIs.",
    github: "https://github.com/Mohanrajd147/phasezero-catalog-service",
  },
  {
    title: "Employee Management System",
    tech: "Java, Spring Boot, MySQL",
    description:
      "Full-stack employee management application for maintaining employee records and operations.",
    github: "https://github.com/Mohanrajd147/EMS-FullStack",
  },
  {
    title: "Knight Bite Website",
    tech: "HTML, CSS, JavaScript",
    description:
      "Responsive food delivery website developed using modern frontend technologies.",
    github: "https://github.com/Mohanrajd147/Knight-Bite",
  },
];

function Projects() {
  return (
    <motion.section
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
      id="projects"
      className="max-w-6xl mx-auto px-8 py-24"
    >
      <h2 className="text-4xl font-bold text-blue-500 mb-10">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <div
            key={project.title}
            className="bg-slate-900 border border-slate-800 p-8 rounded-xl hover:-translate-y-2 hover:border-blue-500 transition-all duration-300"
          >
            <h3 className="text-2xl font-semibold mb-3">
              {project.title}
            </h3>

            <p className="text-gray-400">
  {project.tech}
</p>

<p className="text-gray-400 mt-3 leading-7">
  {project.description}
</p>
<div className="mt-5">
  <a
    href={project.github}
    target="_blank"
    rel="noreferrer"
    className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition"
  >
    View Code
  </a>
</div>
            
          </div>
        ))}
      </div>
    </motion.section>
  );
}

export default Projects;