import React from "react";
import { FaLeaf } from "react-icons/fa";

export default function Navbar() {

  return (
    <nav
      style={{
        width: "100%",
        background: "linear-gradient(90deg, #207b2b 0%, #2e8b57 100%)",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        padding: "0 40px",
        height: 64,
        fontWeight: 700,
        fontSize: 22,
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
      }}
    >
      <FaLeaf size={32} style={{ marginRight: 12 }} />
      <span>Omdena AI Carbon Agent</span>
    </nav>
  );
}

