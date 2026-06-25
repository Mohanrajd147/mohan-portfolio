import { motion } from "framer-motion";
function Certifications() {
  return (
    <motion.section
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
      id="certifications"
      className="max-w-6xl mx-auto px-8 py-24"
    >
      <h2 className="text-4xl font-bold text-blue-500 mb-10">
        Certifications
      </h2>

      <div className="grid md:grid-cols-2 gap-6">

  <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
    <h3 className="text-xl font-semibold mb-4">
      NPTEL Certifications
    </h3>

    <ul className="text-gray-400 space-y-3">
      <li>✓ Cloud Computing - NPTEL</li>
      <li>✓ Introduction To Industry 4.0 And Industrial Internet Of Things - NPTEL</li>
    </ul>
  </div>

  <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
    <h3 className="text-xl font-semibold mb-4">
      Professional Certifications
    </h3>

    <ul className="text-gray-400 space-y-3">
      <li>✓ Java Full Stack Development - JSpiders</li>
      <li>✓ 3D Printing Certificate</li>
    </ul>
  </div>

</div>
    </motion.section>
  );
}

export default Certifications;