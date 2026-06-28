import GithubCard from "./GithubCard";
import "./Body.css";
import { useEffect, useState } from "react";

function Body() {
  let [profileData, setProfileData] = useState([]);
  let [loading, setLoading] = useState(false);
  const [username, setUsername] = useState("");

  async function fetchData() {
    try {
      setLoading(true);

      const randomSince = Math.floor(Math.random() * 100000);

      const response = await fetch(
        `https://api.github.com/users?per_page=10&since=${randomSince}`,
      );

      const data = await response.json();
      console.log(profileData);
      console.log(typeof profileData);
      console.log(Array.isArray(profileData));
      setProfileData(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function fetchUser() {
    if (!username.trim()) return;

    try {
      setLoading(true);

      const response = await fetch(
        `https://api.github.com/users/${username.trim()}`,
      );

      const data = await response.json();

      if (response.ok) {
        setProfileData([data]);
      } else {
        setProfileData([]);
        alert("User not found");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <main id="body-container">
      <section id="search-input">
        <input
          type="text"
          placeholder="Enter GitHub username..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button onClick={fetchUser}>Search</button>
      </section>
      <section id="github-profile-container">
        {loading ? (
          <div className="spinner"></div>
        ) : (
          profileData.map((data) => <GithubCard key={data.id} data={data} />)
        )}
      </section>
    </main>
  );
}

export default Body;
