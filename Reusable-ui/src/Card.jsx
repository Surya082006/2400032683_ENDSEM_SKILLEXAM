import React from "react";

export default function Card({ title, children, bg }) {
  return (
    <div
      style={{
        backgroundColor: bg || "#f2f2f2",
        padding: "20px",
        borderRadius: "10px",
        margin: "10px 0"
      }}
    >
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  );
}
