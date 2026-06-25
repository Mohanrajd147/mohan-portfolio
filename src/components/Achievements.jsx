function Achievements() {
  return (
    <section
      id="achievements"
      className="max-w-6xl mx-auto px-8 py-24"
    >
      <h2 className="text-4xl font-bold text-blue-500 mb-10">
        Achievements
      </h2>

      <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
        <h3 className="text-xl font-semibold">
          LeetCode Problem Solving
        </h3>

        <p className="text-gray-400 mt-3">
          Solved 82+ coding problems covering Arrays, Strings,
          Collections Framework, Searching, Sorting, Hashing,
          Recursion and Data Structures.
        </p>

        <p className="text-blue-500 mt-3 font-medium">
          82+ Problems Solved
        </p>

        <a
          href="https://leetcode.com/u/mohanraj1404/"
          target="_blank"
          rel="noreferrer"
          className="inline-block mt-4 bg-orange-500 px-4 py-2 rounded-lg hover:bg-orange-600 transition"
        >
          View LeetCode Profile
        </a>
      </div>
    </section>
  );
}

export default Achievements;