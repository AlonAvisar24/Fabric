import WelcomeStudy from "./study/WelcomeStudy";
import { PySparkReadStudy } from "./study/PySparkReadStudy";
import { PySparkDistinctStudy } from "./study/PySparkDistinctStudy";
import { PySparkJoinStudy } from "./study/PySparkJoinStudy";
import { PySparkWriteStudy } from "./study/PySparkWriteStudy";
import { LakehouseStudy } from "./study/LakehouseStudy";
import { WarehouseStudy } from "./study/WarehouseStudy";
import { ExtractionStudy } from "./study/ExtractionStudy";
import { SemanticModelsStudy } from "./study/SemanticModelsStudy";
import WorkspaceSetupStudy from "./study/WorkspaceSetupStudy";

interface StudySectionProps {
  topicKey: string;
}

export function StudySection({ topicKey }: StudySectionProps) {
  switch (topicKey) {
    case "welcome":
      return <WelcomeStudy />;
    case "pyspark-read":
      return <PySparkReadStudy />;
    case "pyspark-distinct":
      return <PySparkDistinctStudy />;
    case "pyspark-join":
      return <PySparkJoinStudy />;
    case "pyspark-write":
      return <PySparkWriteStudy />;
    case "fabric-lakehouse":
      return <LakehouseStudy />;
    case "fabric-warehouse":
      return <WarehouseStudy />;
    case "extraction":
      return <ExtractionStudy />;
    case "semantic-models":
      return <SemanticModelsStudy />;
    case "workspace-setup":
      return <WorkspaceSetupStudy />;
    default:
      return <div>Topic not found</div>;
  }
}
