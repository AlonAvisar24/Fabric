import { topicsData, topicsList } from "./topicsData";

interface SidebarProps {
  currentTopic: string;
  onTopicChange: (topicKey: string) => void;
  searchQuery: string;
}

export function Sidebar({ currentTopic, onTopicChange, searchQuery }: SidebarProps) {
  const filteredTopics = topicsList.filter((topic) => {
    if (!searchQuery) return true;
    const searchLower = searchQuery.toLowerCase();
    const topicData = topicsData[topic.key];
    const searchableText = `${topic.title} ${topic.searchKeywords} ${topicData.title}`.toLowerCase();
    return searchableText.includes(searchLower);
  });

  return (
    <nav className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-title">Sections</div>
        <div className="sidebar-hint">
          Keep the structure consistent:
          <span className="muted"> Goal → SQL mental model → PySpark → AI pitfalls → QA checks</span>
        </div>
      </div>
      <div className="sidebar-list">
        {filteredTopics.map((topic) => (
          <a
            key={topic.key}
            href={`#${topic.key}`}
            className={`sidebar-item ${currentTopic === topic.key ? "active" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              onTopicChange(topic.key);
            }}
          >
            <span>{topic.title}</span>
            <span className="sidebar-badge">{topic.badge}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
