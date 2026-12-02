
import "./App.css";
import { useState } from "react";

const App = () => {

  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [repo, setRepo] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function searchUser(e) {
    e.preventDefault();
    setError("");
    setUser(null);
    setRepo([]);

    try {
      setLoading(true);
      let url = `https://api.github.com/users/${encodeURIComponent(username)}`;
      const res = await fetch(url);

      if (!res.ok) throw new Error("User not found");

      const data = await res.json();
      setUser(data);

      let url2 = `https://api.github.com/users/${encodeURIComponent(username)}/repos`;
      const res2 = await fetch(url2);

      if (!res2.ok) throw new Error("Repositories not found");

      const data2 = await res2.json();
      setRepo(data2);

    }
    catch (err) {
      setError(err.message);
    }
    finally {
      setLoading(false);
    }
  }

  return (<>
    <div className="container">
      <h1>Github Profile Viewer</h1>
      <form onSubmit={searchUser}>
        <input
          type="search"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter GitHub username"
        />
        <button type="submit">Search</button>
      </form>
    </div>

    <div className="profile">
      {loading && <p>Loading...</p>}

      {error && <p>{error}</p>}

      {user && (
        <div className="profile-data">
          <img src={user.avatar_url} alt="User avatar" />
          <h2>{user.login}</h2>
          <h2>{user.name}</h2>
          <a href={user.html_url} target="_blank" rel="noopener noreferrer">
            View Github
          </a>
        </div>
      )}
    </div>

    <div className="repos">
      {repo.length > 0 && (
        <div>
          <h1>Repository Detail</h1>
          {repo.map((val) => (
            <h2 key={val.id}>
              <a href={val.html_url} target="_blank" rel="noopener noreferrer">
                {val.name}
              </a>
            </h2>
          ))}
        </div>
      )}
    </div>
  </>);
};

export default App;
