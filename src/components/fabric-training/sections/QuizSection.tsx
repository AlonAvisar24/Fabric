import { PySparkReadQuiz } from "./quiz/PySparkReadQuiz";
import {
  WorkspaceSetupQuiz,
  PySparkDistinctQuiz,
  PySparkJoinQuiz,
  PySparkWriteQuiz,
  LakehouseQuiz,
  WarehouseQuiz,
  ExtractionQuiz,
  SemanticModelsQuiz,
} from "./quiz/index";

interface QuizSectionProps {
  topicKey: string;
}

export function QuizSection({ topicKey }: QuizSectionProps) {
  switch (topicKey) {
    case "workspace-setup":
      return <WorkspaceSetupQuiz />;
    case "pyspark-read":
      return <PySparkReadQuiz />;
    case "pyspark-distinct":
      return <PySparkDistinctQuiz />;
    case "pyspark-join":
      return <PySparkJoinQuiz />;
    case "pyspark-write":
      return <PySparkWriteQuiz />;
    case "fabric-lakehouse":
      return <LakehouseQuiz />;
    case "fabric-warehouse":
      return <WarehouseQuiz />;
    case "extraction":
      return <ExtractionQuiz />;
    case "semantic-models":
      return <SemanticModelsQuiz />;
    default:
      return <div>Topic not found</div>;
  }
}
