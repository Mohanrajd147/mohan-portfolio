import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col lg:flex-row items-center justify-between px-8 lg:px-20 pt-28"
    >
      <div className="max-w-xl">
        <p className="text-blue-400 mb-3">
          👋 Hello, I'm
        </p>

        <h1 className="text-6xl font-bold">
          Mohan Raj D
        </h1>

        <h2 className="text-4xl text-blue-500 mt-3 font-semibold">
          Software Engineer
        </h2>
        <p className="text-gray-400 mt-3 text-lg">
  Java Developer | Spring Boot | SQL | Backend Development
</p>

        <p className="mt-6 text-gray-400 leading-8">
          BE Computer Science & Engineering Graduate (2025).
          Passionate about building scalable applications using
          Java, Spring Boot, SQL and modern web technologies.
        </p>

        <div className="flex gap-4 mt-8">
          <a
            href="#projects"
            className="bg-blue-600 px-6 py-3 rounded-xl"
          >
            View Projects
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            className="border border-slate-700 px-6 py-3 rounded-xl"
          >
            Resume
          </a>
        </div>
       <div className="flex gap-6 mt-8 text-3xl text-blue-500">
  <a
    href="https://github.com/Mohanrajd147"
    target="_blank"
    rel="noreferrer"
    className="hover:scale-110 transition duration-300"
  >
    <FaGithub />
  </a>

  <a
    href="https://www.linkedin.com/in/link-mohanraj/"
    target="_blank"
    rel="noreferrer"
    className="hover:scale-110 transition duration-300"
  >
    <FaLinkedin />
  </a>
</div>
<div className="flex flex-wrap gap-10 mt-10">
  <div className="text-center">
    <h3 className="text-3xl font-bold text-blue-500">4+</h3>
    <p className="text-gray-400">Projects</p>
  </div>

  <div className="text-center">
    <h3 className="text-3xl font-bold text-blue-500">9+</h3>
    <p className="text-gray-400">Skills</p>
  </div>

  <div className="text-center">
    <h3 className="text-3xl font-bold text-blue-500">82+</h3>
    <p className="text-gray-400">LeetCode Problems</p>
  </div>

  <div className="text-center">
    <h3 className="text-3xl font-bold text-blue-500">2025</h3>
    <p className="text-gray-400">Graduate</p>
  </div>

  <div className="text-center">
    <h3 className="text-3xl font-bold text-blue-500">Java</h3>
    <p className="text-gray-400">Primary Skill</p>
  </div>
</div>
      </div>

      <div className="mt-10 lg:mt-0">
        <img
          src="/mohan.png"
          alt="Mohan Raj"
          className="w-[380px] rounded-3xl shadow-2xl"
        />
      </div>
    </section>
  );
}

export default Hero;