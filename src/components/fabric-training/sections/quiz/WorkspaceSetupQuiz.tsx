export function WorkspaceSetupQuiz() {
  return (
    <div className="section-content">
      <div className="card">
        <h3>Practice – Workspace Setup</h3>
        <ul className="card-list">
          <li className="quiz-item" tabIndex={0}>
            When you create a new Fabric workspace, what is the first resource you should create before
            adding Lakehouses?
            <div className="answer-reveal">
              <strong>Answer:</strong> A Fabric capacity (or ensure your workspace is assigned to a capacity). Without capacity, you cannot create Lakehouses or other premium artifacts.
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            You've created a Lakehouse but notebooks can't read tables from it. What permission or
            setting might be missing?
            <div className="answer-reveal">
              <strong>Answer:</strong> Check that the notebook has the correct workspace permissions and that the Lakehouse tables are published (not just in draft/edit mode). Also verify you're using the correct table path: <code>spark.read.table("lakehouse_name.schema.table_name")</code>.
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            You want to organize your Lakehouse into Bronze/Silver/Gold layers. Where should you define
            this structure?
            <div className="answer-reveal">
              <strong>Answer:</strong> Create separate folders (or schemas) in the Lakehouse for each layer. Use naming conventions like <code>bronze_raw</code>, <code>silver_cleaned</code>, and <code>gold_business</code> to make layer intent clear. Document the layer rules in a README or wiki.
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            Your team member creates a new notebook in the workspace but can't find your shared Lakehouse.
            What's the most likely reason?
            <div className="answer-reveal">
              <strong>Answer:</strong> They don't have workspace-level access or the correct role (Contributor or Member). Ask them to check their workspace permissions or have an Admin invite them to the workspace.
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}
