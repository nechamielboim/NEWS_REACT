import React from "react";
import "./Header.css";
import { Link } from "react-router-dom";

export default function Header() {
  const sections = [
    { label: "main", path: "/", highlight: true },
    { label: "news", path: "/news" },
    { label: "economy", path: "/economy" },
    { label: "sports", path: "/sports" },
    { label: "culture", path: "/culture" },
    { label: "galleries", path: "/galleries" },
    { label: "video", path: "/video" },
  ];
  
  return (
    <header className="header-dark">
      <div className="header-container">
        <nav className="header-nav">
          {sections.map((s, i) => (
            <Link
              key={i}
              to={s.path} 
              className={`header-link ${s.highlight ? "highlight" : ""}`}
            >
              {s.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );

}
