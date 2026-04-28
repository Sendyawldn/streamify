import React from "react";
import { Link } from "react-router-dom";

export default function RelatedMedia({ media }) {
  const items = Array.isArray(media) ? media : [];

  if (items.length === 0)
    return <p style={styles.empty}>No related videos found.</p>;

  return (
    <div style={styles.list}>
      {items.map((item, i) => (
        <div key={i} style={styles.card}>
          <Link to={"/media/" + item._id} style={styles.link}>
            <div style={styles.thumbnail}>
              <span style={styles.playIcon}>▶</span>
            </div>
            <div style={styles.info}>
              <h5 style={styles.title}>{item.title}</h5>
              <p style={styles.stats}>{item.views} views</p>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
}

const styles = {
  empty: { color: "#777", fontStyle: "italic" },
  list: { display: "flex", flexDirection: "column", gap: 10 },
  card: {
    display: "flex",
    border: "1px solid #ddd",
    borderRadius: 6,
    overflow: "hidden",
    backgroundColor: "#fff",
  },
  link: {
    display: "flex",
    textDecoration: "none",
    color: "inherit",
    width: "100%",
  },
  thumbnail: {
    width: 100,
    height: 75,
    backgroundColor: "#333",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  playIcon: { color: "#fff", fontSize: 24 },
  info: {
    padding: 10,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },
  title: { margin: "0 0 5px 0", fontSize: 14, color: "#222" },
  stats: { margin: 0, fontSize: 12, color: "#777" },
};
