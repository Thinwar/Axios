import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function UserList() {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => setListOfUser(response.data))
      .catch((error) => console.error("Failed to fetch users:", error));
  }, []);

  return (
    <div className="user-list">
      <h2>Users</h2>
      <ul>
        {listOfUser.map((user) => (
          <li key={user.id}>
            <strong>{user.name}</strong> &ndash; {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
