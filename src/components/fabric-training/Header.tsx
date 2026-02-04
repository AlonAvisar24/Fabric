import { useState, useEffect } from "react";
import { Search, Moon, Sun } from "lucide-react";

interface HeaderProps {
  currentMode: "study" | "quiz" | "puzzles";
  onModeChange: (mode: "study" | "quiz" | "puzzles") => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function Header({ currentMode, onModeChange, searchQuery, onSearchChange }: HeaderProps) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const savedTheme = (localStorage.getItem("theme") as "dark" | "light") || "dark";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };

  return (
    <header className="header">
      <div className="header-wrapper">
        <div className="header-topbar">
          <div className="brand">
            <div className="logo" aria-hidden="true" />
            <div>
              <h1>Fabric Training – AI-Aware</h1>
              <p>Practical guardrails for SQL devs learning PySpark in Microsoft Fabric</p>
            </div>
          </div>
          <div className="header-actions">
            <div className="search-box">
              <Search className="search-icon" size={16} />
              <input
                type="text"
                placeholder="Search: join, distinct, write, lakehouse..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
              />
            </div>
            <button
              className={`mode-pill ${currentMode === "study" ? "active" : ""}`}
              onClick={() => onModeChange("study")}
            >
              Study
            </button>
            <button
              className={`mode-pill ${currentMode === "quiz" ? "active" : ""}`}
              onClick={() => onModeChange("quiz")}
            >
              Practice
            </button>
            <button
              className={`mode-pill ${currentMode === "puzzles" ? "active" : ""}`}
              onClick={() => onModeChange("puzzles")}
            >
              Puzzles
            </button>
            <button className="mode-pill theme-toggle" onClick={toggleTheme}>
              {theme === "dark" ? (
                <>
                  <Moon size={14} /> Dark
                </>
              ) : (
                <>
                  <Sun size={14} /> Light
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
