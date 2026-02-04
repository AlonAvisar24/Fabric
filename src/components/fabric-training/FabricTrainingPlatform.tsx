import { useState, useEffect } from "react";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { ContentArea } from "./ContentArea";
import { topicsData } from "./topicsData";
import "../../styles/fabric-training.css";

export function FabricTrainingPlatform() {
  const [currentTopic, setCurrentTopic] = useState("pyspark-read");
  const [currentMode, setCurrentMode] = useState<"study" | "quiz" | "puzzles">("study");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "") || "pyspark-read";
      setCurrentTopic(hash);
      setCurrentMode("study");
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleTopicChange = (topicKey: string) => {
    window.location.hash = topicKey;
    setCurrentTopic(topicKey);
    setCurrentMode("study");
  };

  const handleModeChange = (mode: "study" | "quiz" | "puzzles") => {
    setCurrentMode(mode);
  };

  return (
    <div className="fabric-training">
      <Header
        currentMode={currentMode}
        onModeChange={handleModeChange}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <main className="main-content">
        <div className="content-wrapper">
          <div className="grid-layout">
            <Sidebar
              currentTopic={currentTopic}
              onTopicChange={handleTopicChange}
              searchQuery={searchQuery}
            />
            <ContentArea
              topicKey={currentTopic}
              currentMode={currentMode}
              onModeChange={handleModeChange}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
