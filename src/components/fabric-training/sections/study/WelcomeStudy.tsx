export default function WelcomeStudy() {
  return (
    <div className="space-y-6">
      <div className="card">
        <h2 className="section-title">What You'll Build</h2>
        <p className="study-text">
          By the end of this guide, you'll create a <strong>complete data pipeline</strong> that:
        </p>
        <ul className="list-disc ml-6 space-y-2 study-text mt-3">
          <li>Ingests data from CSV files and SQL databases</li>
          <li>Transforms raw data using PySpark notebooks</li>
          <li>Organizes data in Bronze/Silver/Gold layers</li>
          <li>Serves clean data through a Warehouse</li>
          <li>Connects to Power BI via semantic models for interactive reports</li>
        </ul>
      </div>

      <div className="card">
        <h2 className="section-title">Who This Is For</h2>
        <p className="study-text">
          This guide is designed for <strong>complete beginners to Microsoft Fabric</strong> who:
        </p>
        <ul className="list-disc ml-6 space-y-2 study-text mt-3">
          <li>Have basic SQL knowledge</li>
          <li>Want to learn modern data engineering</li>
          <li>Need to build production-ready pipelines</li>
          <li>Are coming from traditional SQL Server/database backgrounds</li>
        </ul>
        <div className="callout-green mt-4">
          <strong>No prior PySpark, Python, or Fabric experience required.</strong> We'll explain everything step-by-step.
        </div>
      </div>

      <div className="card">
        <h2 className="section-title">Learning Path — Developer Workflow</h2>
        <p className="study-text mb-4">
          The guide follows the <strong>natural order of building a data project</strong>:
        </p>
        
        <div className="space-y-4">
          <div className="border-l-4 border-blue-500 pl-4 py-2">
            <h3 className="font-bold">Step 1: Workspace Setup</h3>
            <p className="muted">Create your Fabric workspace — the container for all your data assets</p>
          </div>

          <div className="border-l-4 border-blue-500 pl-4 py-2">
            <h3 className="font-bold">Step 2: Create Lakehouse</h3>
            <p className="muted">Set up flexible Delta storage for exploration and transformation (Bronze/Silver/Gold)</p>
          </div>

          <div className="border-l-4 border-blue-500 pl-4 py-2">
            <h3 className="font-bold">Step 3: Create Warehouse</h3>
            <p className="muted">Set up structured storage with strict schemas for reliable reporting</p>
          </div>

          <div className="border-l-4 border-amber-500 pl-4 py-2">
            <h3 className="font-bold">Step 4: Data Ingestion</h3>
            <p className="muted">Load source data using Copy Job and Dataflow Gen2</p>
          </div>

          <div className="border-l-4 border-purple-500 pl-4 py-2">
            <h3 className="font-bold">Steps 5-8: PySpark Transformations</h3>
            <p className="muted">Read → Filter → Join → Write: Transform data in notebooks</p>
          </div>

          <div className="border-l-4 border-green-500 pl-4 py-2">
            <h3 className="font-bold">Step 9: Semantic Models & Power BI</h3>
            <p className="muted">Connect your Warehouse to Power BI for reporting</p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="section-title">How to Use This Platform</h2>
        <div className="space-y-4 study-text">
          <div>
            <strong className="text-blue-400">📖 Study Mode</strong> – Read concepts, mental models, and code examples
          </div>
          <div>
            <strong className="text-amber-400">❓ Practice Mode</strong> – Answer questions (hover to reveal answers)
          </div>
          <div>
            <strong className="text-green-400">🧩 Puzzles Mode</strong> – Test your understanding with interactive challenges
          </div>
        </div>

        <div className="callout-amber mt-4">
          <strong>AI Warning:</strong> This guide includes "AI pitfalls" – common mistakes that AI assistants make when generating Fabric code. Learning these will help you review and fix AI-generated code effectively.
        </div>
      </div>

      <div className="card">
        <h2 className="section-title">Prerequisites</h2>
        <p className="study-text mb-3">
          Before starting, make sure you have:
        </p>
        <ul className="list-disc ml-6 space-y-2 study-text">
          <li>Access to a <strong>Microsoft Fabric workspace</strong> (free trial available)</li>
          <li>Basic familiarity with SQL (SELECT, JOIN, WHERE)</li>
          <li>A web browser (Fabric is cloud-based)</li>
        </ul>
        
        <div className="callout-green mt-4">
          Don't have Fabric access yet? Sign up for a free trial at <code className="bg-black/30 px-2 py-1 rounded">fabric.microsoft.com</code>
        </div>
      </div>

      <div className="card">
        <h2 className="section-title">Ready to Start?</h2>
        <p className="study-text">
          Click <strong>"1. Workspace Setup"</strong> in the sidebar to begin your journey, or use the navigation at the bottom of each page.
        </p>
        <div className="callout-green mt-4">
          <strong>Pro Tip:</strong> Complete topics in order. Each lesson builds on the previous one, following how you'd actually build a real project!
        </div>
      </div>
    </div>
  );
}
