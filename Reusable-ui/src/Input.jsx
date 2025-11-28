import React from "react";

export default function Input({ placeholder, value, onChange, width, type }) {
  return (
    <input
      type={type || "text"}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={{
        padding: "10px",
        borderRadius: "5px",
        border: "1px solid #ccc",
        width: width || "200px"
      }}
    />
  );
}
