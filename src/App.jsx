// src/App.jsx
import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);

  // Function to fetch random user
  const fetchUser = () => {
    fetch("https://randomuser.me/api/")
      .then((res) => res.json())
      .then((data) => {
        setUser(data.results[0]);
      })
      .catch((error) => console.error("Error fetching user:", error));
  };

  // Fetch user on initial load
  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <div className="container">
      <h1>Random User Profile</h1>
      {user ? (
        <div className="card">
          <img src={user.picture.large} alt="User" className="avatar" />
          <h2>
            {user.name.title} {user.name.first} {user.name.last}
          </h2>
          <p><strong>Email:</strong> {user.email}</p>
          <p>
            <strong>Location:</strong> {user.location.state}, {user.location.country}
          </p>
          <div className="author">
            <p>Created by: <strong>Abhishek Kumar Pandey</strong></p>
          </div>
          <button className="refresh-button" onClick={fetchUser}>Refresh User</button>
        </div>
      ) : (
        <p>Loading user...</p>
      )}
    </div>
  );
}

export default App;
