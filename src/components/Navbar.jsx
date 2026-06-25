import React from "react";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-950/90 backdrop-blur-md border-b border-slate-800 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-blue-500">
          MR
        </h1>

        <ul className="hidden md:flex gap-8 text-gray-300">
  <li><a href="#home"
  className="hover:text-blue-500 transition">Home</a></li>
  <li><a href="#education"
className="hover:text-blue-500 transition">Education</a></li>
  <li>
  <a
    href="#about"
    className="hover:text-blue-500 transition"
  >
    About
  </a>
</li>
  <li><a href="#skills"
  className="hover:text-blue-500 transition">Skills</a></li>
<li><a href="#projects"
className="hover:text-blue-500 transition">Projects</a></li>
<li><a href="#certifications"
className="hover:text-blue-500 transition">Certifications</a></li>
<li><a href="#achievements"
className="hover:text-blue-500 transition">Achievements</a></li>
<li><a href="#contact"
className="hover:text-blue-500 transition">Contact</a></li>
</ul>
      </div>
    </nav>
  );
}

export default Navbar;