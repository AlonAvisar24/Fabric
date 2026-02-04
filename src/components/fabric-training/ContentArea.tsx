import { useState, useEffect } from "react";
import { topicsData } from "./topicsData";
import { StudySection } from "./sections/StudySection";
import { QuizSection } from "./sections/QuizSection";
import { PuzzleSection } from "./sections/PuzzleSection";

interface ContentAreaProps {
  topicKey: string;
  currentMode: "study" | "quiz" | "puzzles";
  onModeChange: (mode: "study" | "quiz" | "puzzles") => void;
}

export function ContentArea({ topicKey, currentMode, onModeChange }: ContentAreaProps) {
  const [fadeIn, setFadeIn] = useState(true);
  const topic = topicsData[topicKey];

  useEffect(() => {
    setFadeIn(false);
    const timer = setTimeout(() => setFadeIn(true), 50);
    return () => clearTimeout(timer);
  }, [topicKey]);

  if (!topic) return null;

  return (
    <section className={`content-panel ${fadeIn ? "fade-in" : ""}`}>
      <div className="content-header">
        <h2>{topic.title}</h2>
        <div className="content-subtitle">{topic.subtitle}</div>
      </div>
      <div className="content-tabs">
        <button
          className={`content-tab ${currentMode === "study" ? "active" : ""}`}
          onClick={() => onModeChange("study")}
        >
          Study
        </button>
        <button
          className={`content-tab ${currentMode === "quiz" ? "active" : ""}`}
          onClick={() => onModeChange("quiz")}
        >
          Practice
        </button>
        <button
          className={`content-tab ${currentMode === "puzzles" ? "active" : ""}`}
          onClick={() => onModeChange("puzzles")}
        >
          Puzzles
        </button>
      </div>
      <div className="content-sections">
        {currentMode === "study" && <StudySection topicKey={topicKey} />}
        {currentMode === "quiz" && <QuizSection topicKey={topicKey} />}
        {currentMode === "puzzles" && <PuzzleSection topicKey={topicKey} />}
      </div>
      <div className="content-footer">
        <span>Tip: {topic.footerTip}</span>
        {topic.footerNext && (
          <span>
            Next:{" "}
            <a href={`#${topic.footerNext.hash}`} className="footer-link">
              {topic.footerNext.label}
            </a>
          </span>
        )}
      </div>
    </section>
  );
}
