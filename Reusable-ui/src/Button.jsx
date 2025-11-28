import React from "react";

export default function Button({ text, color, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: color,
        padding: "10px 20px",
        border: "none",
        borderRadius: "6px",
        color: "white",
        cursor: "pointer"
      }}
    >
      {text}
    </button>
  );
}
