import { motion } from "framer-motion";
const skills = [
  "Java",
  "SQL",
  "HTML",
  "CSS",
  "JavaScript",
  "JDBC",
  "Hibernate",
  "Spring Boot",
  "Linux",
];

function Skills() {
  return (
    <motion.section
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
      id="skills"
      className="max-w-6xl mx-auto px-8 py-24"
    >
      <h2 className="text-4xl font-bold text-blue-500 mb-10">
        Skills
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {skills.map((skill) => (
          <div
            key={skill}
            className="bg-slate-900 border border-slate-800 p-6 rounded-xl"
          >
            <h3 className="text-xl font-semibold">
              {skill}
            </h3>
          </div>
        ))}
      </div>
    </motion.section>
  );
}

export default Skills;