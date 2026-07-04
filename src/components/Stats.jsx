function Stats() {
  return (
    <section className="px-20 py-24">
      <h2 className="text-4xl font-bold text-blue-400">Coding Stats</h2>

      <div className="grid md:grid-cols-2 gap-8 mt-12">
        <div className="bg-white/10 p-8 rounded-xl">
          <h3 className="text-2xl font-bold">GitHub</h3>
          <p className="mt-4 text-gray-300">
            Contributions, repositories, and open-source work.
          </p>
        </div>

        <div className="bg-white/10 p-8 rounded-xl">
          <h3 className="text-2xl font-bold">LeetCode</h3>
          <p className="mt-4 text-gray-300">
            Problem-solving stats and progress.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Stats;