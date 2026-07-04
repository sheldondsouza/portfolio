import { useEffect, useState } from "react";
import axios from "axios";

function GithubStats() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios
      .get("https://api.github.com/users/sheldondsouza")
      .then((res) => setData(res.data));
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <section className="px-20 py-24">
      <h2 className="text-4xl font-bold text-blue-400">GitHub Stats</h2>

      <div className="mt-8 bg-white/10 p-8 rounded-xl">
        <p>Repositories: {data.public_repos}</p>
        <p>Followers: {data.followers}</p>
        <p>Following: {data.following}</p>
      </div>
    </section>
  );
}

export default GithubStats;