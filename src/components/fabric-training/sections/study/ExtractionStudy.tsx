export function ExtractionStudy() {
  return (
    <div className="section-content">
      <div className="card">
        <h3>🎯 Goals for this section</h3>
        <ul className="card-list">
          <li>Understand the two main ingestion tools: Copy Job and Dataflow Gen2</li>
          <li>Know when to use each tool</li>
          <li>Set up your first data ingestion pipeline</li>
          <li>Learn best practices for pipeline observability</li>
        </ul>
      </div>

      <div className="card">
        <h3>Data Ingestion: Getting Data Into Fabric</h3>
        <p className="muted" style={{ marginBottom: '12px' }}>
          Before you can transform data, you need to get it from source systems into your Lakehouse. 
          Fabric provides two primary tools:
        </p>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.2)' }}>
              <th style={{ textAlign: 'left', padding: '8px', color: '#6ea8ff' }}>Tool</th>
              <th style={{ textAlign: 'left', padding: '8px', color: '#6ea8ff' }}>Best For</th>
              <th style={{ textAlign: 'left', padding: '8px', color: '#6ea8ff' }}>Complexity</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <td style={{ padding: '8px' }}><strong>Copy Job</strong></td>
              <td style={{ padding: '8px' }}>Simple bulk data movement, no transforms</td>
              <td style={{ padding: '8px' }}>🟢 Low</td>
            </tr>
            <tr>
              <td style={{ padding: '8px' }}><strong>Dataflow Gen2</strong></td>
              <td style={{ padding: '8px' }}>Light transforms, column mapping, filtering</td>
              <td style={{ padding: '8px' }}>🟡 Medium</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>Copy Job: Simple Bulk Movement</h3>
        <p className="muted" style={{ marginBottom: '12px' }}>
          Use Copy Job when you need to move data as-is from source to destination.
        </p>
        <ul className="card-list">
          <li><strong>Use Cases:</strong> Database tables, files from blob storage, initial data loads</li>
          <li><strong>Strengths:</strong> Fast, reliable, handles large volumes</li>
          <li><strong>Limitations:</strong> No transformations — just copy</li>
        </ul>
        <div className="code-block" style={{ marginTop: '12px' }}>
          <pre>{`Copy Job Setup:
1. + New → Data Pipeline → Copy Data
2. Source: Connect to your data source
   - SQL Server, Azure SQL, Blob Storage, etc.
3. Destination: Your Lakehouse Files or Tables
4. Mapping: Auto-map columns (verify!)
5. Schedule: Set refresh frequency`}</pre>
        </div>
      </div>

      <div className="card">
        <h3>Creating a Copy Job</h3>
        <ol className="card-list">
          <li>In your workspace, click <strong>+ New</strong> → <strong>Data Pipeline</strong></li>
          <li>Name it: <code>pipeline_ingest_source_name</code></li>
          <li>Add a <strong>Copy Data</strong> activity</li>
          <li>Configure <strong>Source</strong>:
            <ul style={{ marginLeft: '20px', marginTop: '8px' }}>
              <li>Select connection type (e.g., Azure SQL)</li>
              <li>Provide connection string / credentials</li>
              <li>Select table or write a query</li>
            </ul>
          </li>
          <li>Configure <strong>Destination</strong>:
            <ul style={{ marginLeft: '20px', marginTop: '8px' }}>
              <li>Select your Lakehouse</li>
              <li>Choose: Files (raw) or Tables (Delta)</li>
              <li>Set table name and write mode</li>
            </ul>
          </li>
          <li>Run and validate</li>
        </ol>
      </div>

      <div className="callout">
        <div className="callout-label">
          <span className="callout-dot good" /> Best Practice
        </div>
        <p>
          For Copy Jobs, always land data in the <strong>Bronze layer</strong> first. 
          Keep it raw, keep it simple. Transform in notebooks later.
        </p>
      </div>

      <div className="card">
        <h3>Dataflow Gen2: Light Transformations</h3>
        <p className="muted" style={{ marginBottom: '12px' }}>
          Use Dataflow Gen2 when you need simple transforms during ingestion:
        </p>
        <ul className="card-list">
          <li><strong>Column selection:</strong> Only bring columns you need</li>
          <li><strong>Data type conversion:</strong> Fix types at source</li>
          <li><strong>Filtering:</strong> Remove unwanted rows early</li>
          <li><strong>Renaming:</strong> Standardize column names</li>
          <li><strong>Merging:</strong> Combine tables from same source</li>
        </ul>
        <div className="code-block" style={{ marginTop: '12px' }}>
          <pre>{`Dataflow Gen2 Interface:
┌─────────────────────────────────────────────┐
│  Power Query Editor                          │
│  ┌──────────┐   ┌──────────┐   ┌──────────┐ │
│  │  Source  │ → │ Transform│ → │   Dest   │ │
│  └──────────┘   └──────────┘   └──────────┘ │
│                                              │
│  Applied Steps:                              │
│  1. Source                                   │
│  2. Promoted Headers                         │
│  3. Changed Type                             │
│  4. Removed Columns                          │
│  5. Filtered Rows                            │
└─────────────────────────────────────────────┘`}</pre>
        </div>
      </div>

      <div className="callout">
        <div className="callout-label">
          <span className="callout-dot warn" /> AI Pitfall
        </div>
        <p>
          AI tends to recommend building everything in a single Dataflow. In reality, 
          complex Dataflows become unmaintainable. If you have more than 10-15 steps, 
          consider splitting into Copy Job + Notebook.
        </p>
      </div>

      <div className="card">
        <h3>Decision Guide: Copy Job vs Dataflow Gen2</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.2)' }}>
              <th style={{ textAlign: 'left', padding: '8px', color: '#6ea8ff' }}>Scenario</th>
              <th style={{ textAlign: 'left', padding: '8px', color: '#40d39c' }}>Use Copy Job</th>
              <th style={{ textAlign: 'left', padding: '8px', color: '#ffcc66' }}>Use Dataflow</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <td style={{ padding: '8px' }}>Full table load, no changes</td>
              <td style={{ padding: '8px' }}>✅</td>
              <td style={{ padding: '8px' }}></td>
            </tr>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <td style={{ padding: '8px' }}>Need to filter source rows</td>
              <td style={{ padding: '8px' }}></td>
              <td style={{ padding: '8px' }}>✅</td>
            </tr>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <td style={{ padding: '8px' }}>Large volume (&gt;1M rows)</td>
              <td style={{ padding: '8px' }}>✅ (faster)</td>
              <td style={{ padding: '8px' }}>⚠️</td>
            </tr>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <td style={{ padding: '8px' }}>Column renaming needed</td>
              <td style={{ padding: '8px' }}></td>
              <td style={{ padding: '8px' }}>✅</td>
            </tr>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <td style={{ padding: '8px' }}>Merge multiple tables</td>
              <td style={{ padding: '8px' }}></td>
              <td style={{ padding: '8px' }}>✅</td>
            </tr>
            <tr>
              <td style={{ padding: '8px' }}>Complex business logic</td>
              <td style={{ padding: '8px' }}>Copy → Notebook</td>
              <td style={{ padding: '8px' }}>❌ Too complex</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>Pipeline Observability</h3>
        <p className="muted" style={{ marginBottom: '12px' }}>
          Always add logging to your pipelines. Future-you will thank you!
        </p>
        <ul className="card-list">
          <li><strong>Row counts:</strong> Log source count vs destination count</li>
          <li><strong>Timestamps:</strong> Log start time, end time, duration</li>
          <li><strong>Watermarks:</strong> Track last loaded date for incremental loads</li>
          <li><strong>Alerts:</strong> Set up failure notifications</li>
        </ul>
        <div className="code-block" style={{ marginTop: '12px' }}>
          <pre>{`-- Create a pipeline log table
CREATE TABLE pipeline_log (
    run_id          UNIQUEIDENTIFIER,
    pipeline_name   NVARCHAR(100),
    source_table    NVARCHAR(100),
    rows_read       INT,
    rows_written    INT,
    start_time      DATETIME2,
    end_time        DATETIME2,
    status          NVARCHAR(20)
);`}</pre>
        </div>
      </div>

      <div className="callout">
        <div className="callout-label">
          <span className="callout-dot bad" /> Common Mistake
        </div>
        <p>
          Don't skip validation after ingestion! Always verify row counts match expectations. 
          A pipeline that "succeeds" but loads 0 rows is worse than one that fails loudly.
        </p>
      </div>

      <div className="card">
        <h3>Scheduling Pipelines</h3>
        <p className="muted" style={{ marginBottom: '12px' }}>
          Set up recurring refreshes based on business needs:
        </p>
        <ul className="card-list">
          <li><strong>Daily:</strong> Most common for reporting (run overnight)</li>
          <li><strong>Hourly:</strong> For near-real-time dashboards</li>
          <li><strong>Weekly:</strong> For slowly-changing reference data</li>
          <li><strong>On-demand:</strong> Triggered by events or manual runs</li>
        </ul>
      </div>
    </div>
  );
}
