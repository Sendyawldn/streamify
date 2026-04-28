import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { list } from "./api-user.js";

export default function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;

    list(signal).then((data) => {
      if (data && data.error) {
        console.log(data.error);
      } else {
        setUsers(data);
      }
    });

    return function cleanup() {
      abortController.abort();
    };
  }, []);

  const userItems = Array.isArray(users) ? users : [];

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>All Users</h2>
      <ul style={styles.list}>
        {userItems.map((item, i) => {
          return (
            <li key={i} style={styles.listItem}>
              <Link to={"/user/" + item._id} style={styles.link}>
                <div style={styles.avatar}>U</div>
                <span>{item.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const styles = {
  card: {
    maxWidth: 600,
    margin: "40px auto",
    padding: 20,
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    background: "#fff",
    borderRadius: 8,
  },
  title: { textAlign: "center", color: "#333" },
  list: { listStyle: "none", padding: 0 },
  listItem: { padding: "10px 0", borderBottom: "1px solid #eee" },
  link: {
    textDecoration: "none",
    color: "#1976d2",
    display: "flex",
    alignItems: "center",
    gap: 10,
    fontSize: 18,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: "50%",
    backgroundColor: "#ff5722",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
  },
};
