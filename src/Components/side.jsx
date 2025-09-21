import React from "react";
import { Link } from "react-router-dom";
import "./side.css";

export default function Side() {
  const links = [
    { label: "בית", path: "/" },
    { label: "חדשות", path: "/news" },
    { label: "כלכלה", path: "/economy" },
    { label: "ספורט", path: "/sports" },
  ];

  return (
    <div className="cyber-sidebar">
      {links.map((link, i) => (
        <Link key={i} to={link.path} className="cyber-link">
          {link.label}
        </Link>
      ))}
    </div>
  );
}
