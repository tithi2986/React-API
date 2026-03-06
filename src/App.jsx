import React, { useState } from "react";

const App = () => {
  const [user, setUser] = useState({});

  const fetchUser = async (username) => {
    if (!username) {
      alert("Pls enter username");
      return;
    }

    const res = await fetch(`https://api.github.com/users/${username}`);
    const data = await res.json();
    setUser(data);
  };

  return (
    <div>
      <label>Enter username :  </label>
      <input type="text" required id="username" />

      <br /><br />

      <button
        onClick={() => {
          const username = document.getElementById("username").value;
          fetchUser(username);
        }}
      >
        Search
      </button>

      {user.name && (
        <div className="container ">
          <img src={user.avatar_url} alt="profile" width={80} className="rounded-circle" />
          <h1>Name :{user.name || "No Data Found"}</h1>
          <h2>Followers: {user.followers || "No Data Found"}</h2>
          <h2>Following: {user.following || "No Data Found"}</h2>
          <h2>Email : {user.email || "No Email ID" }</h2>
          <h2>Company : {user.company || "No company found"}</h2>
          <h3>Location : {user.location || "No Data Found"}</h3>
          <h3>Public Repository : {user.public_repos || "No repository"}</h3>
          <h3>Public Gits : {user.public_gists || "No Gits"}</h3>
          <h3>Created At : {user.created_at || "No Data Found"}</h3>
          <h3>Updated At : {user.updated_at || "No Data Found"}</h3>
        </div>
      )}
    </div>
  );
};

export default App;