import React from "react";
import { Link } from "react-router-dom";

export default function MediaList({ media }) {
  const items = Array.isArray(media) ? media : [];

  return (
    <div style={styles.grid}>
      {items.map((item, i) => (
        <div key={i} style={styles.card}>
          <Link to={"/media/" + item._id} style={styles.link}>
            {/* simple thumbnail placeholder */}
            <div style={styles.thumbnail}>
              <span style={styles.playIcon}>▶</span>
            </div>
            <div style={styles.info}>
              <h4 style={styles.title}>{item.title}</h4>
              <p style={styles.genre}>{item.genre}</p>
              <div style={styles.stats}>
                <span>{item.views} views</span>
                <span> • </span>
                <span>
                  {item.postedBy ? item.postedBy.name : "Unknown User"}
                </span>
              </div>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: 20,
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: "#fff",
    transition: "transform 0.2s",
  },
  link: { textDecoration: "none", color: "inherit" },
  thumbnail: {
    height: 140,
    backgroundColor: "#333",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  playIcon: { color: "#fff", fontSize: 40 },
  info: { padding: 10 },
  title: { margin: "0 0 5px 0", fontSize: 16, color: "#222" },
  genre: { margin: "0 0 10px 0", fontSize: 13, color: "#1976d2" },
  stats: { fontSize: 12, color: "#777", display: "flex", gap: 5 },
};
