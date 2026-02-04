import {
  PySparkReadPuzzle,
  PySparkDistinctPuzzle,
  PySparkJoinPuzzle,
  PySparkWritePuzzle,
  WorkspaceSetupPuzzle,
  LakehousePuzzle,
  WarehousePuzzle,
  ExtractionPuzzle,
  SemanticModelsPuzzle,
} from "./puzzle/index";

interface PuzzleSectionProps {
  topicKey: string;
}

export function PuzzleSection({ topicKey }: PuzzleSectionProps) {
  switch (topicKey) {
    case "workspace-setup":
      return <WorkspaceSetupPuzzle />;
    case "pyspark-read":
      return <PySparkReadPuzzle />;
    case "pyspark-distinct":
      return <PySparkDistinctPuzzle />;
    case "pyspark-join":
      return <PySparkJoinPuzzle />;
    case "pyspark-write":
      return <PySparkWritePuzzle />;
    case "fabric-lakehouse":
      return <LakehousePuzzle />;
    case "fabric-warehouse":
      return <WarehousePuzzle />;
    case "extraction":
      return <ExtractionPuzzle />;
    case "semantic-models":
      return <SemanticModelsPuzzle />;
    default:
      return (
        <div className="section-content">
          <div className="card">
            <h3>Puzzles</h3>
            <p className="muted">No puzzles for this topic yet.</p>
          </div>
        </div>
      );
  }
}
