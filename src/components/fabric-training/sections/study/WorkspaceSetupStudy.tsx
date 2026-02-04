export default function WorkspaceSetupStudy() {
  return (
    <div className="space-y-6">
      <div className="card">
        <h2 className="section-title">What is a Fabric Workspace?</h2>
        <p className="study-text">
          A <strong>Fabric Workspace</strong> is your project container – like a folder that holds all your data workitems (Lakehouses, Warehouses, Data Pipelines, Power BI reports, etc.). 
        </p>
        <div className="callout-green mt-4">
          Think of it as a <strong>project</strong> in Azure – everything you build lives inside one workspace.
        </div>
      </div>

      <div className="card">
        <h2 className="section-title">What is a Lakehouse?</h2>
        <p className="study-text mb-4">
          A <strong>Lakehouse</strong> is where your raw and transformed data lives. It combines:
        </p>
        <ul className="list-disc ml-6 space-y-2 study-text">
          <li><strong>Unstructured storage</strong> (like S3/Blob Storage) – for CSVs, Parquet, JSON</li>
          <li><strong>Structured tables</strong> (like a database) – queryable and schema-managed</li>
          <li><strong>SQL queries</strong> and <strong>Spark notebooks</strong> – to read/transform data</li>
        </ul>
        <div className="callout-blue mt-4">
          In the "Lakehouse" section of Phase 4, we'll learn why Lakehouses are superior to traditional data warehouses for modern pipelines.
        </div>
      </div>

      <div className="card">
        <h2 className="section-title">Step 1: Sign in to Fabric</h2>
        <div className="space-y-3 study-text">
          <ol className="list-decimal ml-6 space-y-2">
            <li>Go to <code className="bg-black/30 px-2 py-1 rounded">fabric.microsoft.com</code></li>
            <li>Click <strong>"Sign in"</strong> (or start a free trial if you don't have Fabric yet)</li>
            <li>Use your Microsoft account or organization credentials</li>
            <li>Once signed in, you'll see the Fabric Home screen</li>
          </ol>
        </div>
      </div>

      <div className="card">
        <h2 className="section-title">Step 2: Create a Fabric Workspace</h2>
        <div className="space-y-4 study-text">
          <div>
            <strong>In the Fabric Home:</strong>
          </div>
          <ol className="list-decimal ml-6 space-y-2">
            <li>Look for <strong>"+ New workspace"</strong> button (top-left area)</li>
            <li>Click it and fill in:
              <ul className="list-disc ml-6 mt-2 space-y-1">
                <li><strong>Name:</strong> "FabricLearning" (or your preferred name)</li>
                <li><strong>Description:</strong> "Learning data pipelines with PySpark"</li>
                <li><strong>Advanced:</strong> Leave defaults (Workspace admins will be automatically set)</li>
              </ul>
            </li>
            <li>Click <strong>"Save"</strong></li>
            <li>Wait 30 seconds for the workspace to be created</li>
          </ol>
        </div>
        <div className="callout-green mt-4">
          You should now see your workspace in the left sidebar. Click it to enter.
        </div>
      </div>

      <div className="card">
        <h2 className="section-title">Step 3: Create Your First Lakehouse</h2>
        <div className="space-y-4 study-text">
          <div>
            <strong>Inside your new workspace:</strong>
          </div>
          <ol className="list-decimal ml-6 space-y-2">
            <li>Click <strong>"+ New item"</strong> (top-left area)</li>
            <li>Search for or click <strong>"Lakehouse"</strong></li>
            <li>Name it <strong>"sales_lakehouse"</strong> (we'll use this for the End-to-End project later)</li>
            <li>Click <strong>"Create"</strong></li>
            <li>Wait for Fabric to provision your Lakehouse (~1-2 minutes)</li>
          </ol>
        </div>
      </div>

      <div className="card">
        <h2 className="section-title">Step 4: Explore the Lakehouse Interface</h2>
        <div className="space-y-4">
          <div className="border-l-4 border-blue-500 pl-4 py-2">
            <h3 className="font-bold">Left Panel: Workspace Contents</h3>
            <p className="muted mt-1">Shows all items in your workspace (Lakehouses, Warehouses, Notebooks, Pipelines, etc.)</p>
          </div>

          <div className="border-l-4 border-blue-500 pl-4 py-2">
            <h3 className="font-bold">Main Area: Lakehouse Explorer</h3>
            <p className="muted mt-1">Two tabs:</p>
            <ul className="list-disc ml-6 mt-1 muted">
              <li><strong>"Files"</strong> – Raw data storage (upload CSVs, Parquet, etc.)</li>
              <li><strong>"Tables"</strong> – Structured, queryable tables (empty for now)</li>
            </ul>
          </div>

          <div className="border-l-4 border-green-500 pl-4 py-2">
            <h3 className="font-bold">Top Right: "Open notebook"</h3>
            <p className="muted mt-1">Creates a PySpark notebook attached to this Lakehouse (we'll use this in Phase 3)</p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="section-title">What You've Accomplished</h2>
        <div className="space-y-2 study-text">
          <div className="flex items-start gap-2">
            <span className="text-green-400">✓</span>
            <div>Created a Fabric Workspace (your project container)</div>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-green-400">✓</span>
            <div>Created a Lakehouse (your data storage + compute)</div>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-green-400">✓</span>
            <div>Explored the Lakehouse interface (Files and Tables tabs)</div>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-green-400">✓</span>
            <div>Set up your foundation for data pipeline development</div>
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="section-title">Common Questions</h2>
        <div className="space-y-4 study-text">
          <div>
            <strong className="text-amber-400">Q: Can I create multiple Lakehouses in one workspace?</strong>
            <p className="muted mt-1">Yes. You can organize your workspace with multiple Lakehouses (e.g., one per project or data source).</p>
          </div>
          <div>
            <strong className="text-amber-400">Q: What's the difference between a Lakehouse and a Warehouse?</strong>
            <p className="muted mt-1">We cover this in Phase 4. Short answer: Lakehouses are more flexible for raw → transformed data pipelines. Warehouses are optimized for pure SQL queries. We're using Lakehouses.</p>
          </div>
          <div>
            <strong className="text-amber-400">Q: Can I share my workspace with others?</strong>
            <p className="muted mt-1">Yes. In workspace settings, add members with different permission levels (Admin, Member, Viewer).</p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="section-title">Next Steps</h2>
        <p className="study-text">
          In <strong>Phase 2: Data Ingestion</strong>, we'll upload your first CSV file to the Lakehouse and learn how to query it.
        </p>
        <div className="callout-green mt-4">
          <strong>Keep your Fabric window open</strong> – you'll use this Lakehouse in every upcoming phase.
        </div>
      </div>
    </div>
  );
}
