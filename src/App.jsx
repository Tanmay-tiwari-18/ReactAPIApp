import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch data");
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container">
      <div className="header">
        <h1>Users Directory</h1>
        <p>Fetched from JSONPlaceholder API</p>
      </div>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search users by name, email, or company..."
          className="search-bar"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {loading && <p className="loading">Loading...</p>}
      {error && <p className="error">{error}</p>}

      <div className="grid">
        {users
          .filter(
            (user) =>
              user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
              user.company.name
                .toLowerCase()
                .includes(searchQuery.toLowerCase())
          )
          .map((user) => (
          <div key={user.id} className="card">
            <div className="card-header">
              <div className="avatar">
                {user.name.charAt(0)}
              </div>
              <span className="badge">{user.company.name}</span>
            </div>

            <h3>{user.name}</h3>

            <div className="info">
              <p>📧 {user.email}</p>
              <p>📞 {user.phone}</p>
              <p>🌐 {user.website}</p>
              <p>📍 {user.address.city}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;