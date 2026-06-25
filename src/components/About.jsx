import { motion } from "framer-motion";
function About() {
  return (
    <motion.section
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
      id="about"
      className="max-w-6xl mx-auto px-8 py-24"
    >
      <h2 className="text-4xl font-bold text-blue-500 mb-8">
        About Me
      </h2>

      <p className="text-gray-300 leading-9 text-lg">
        I am Mohan Raj D, a Computer Science and Engineering
        graduate (2025) passionate about software development,
        backend engineering and building scalable applications.

        I have hands-on experience in Java, Spring Boot,
        Hibernate, JDBC, SQL and frontend technologies.
        I enjoy solving real-world problems and continuously
        improving my technical skills.
      </p>
    </motion.section>
  );
}

export default About;