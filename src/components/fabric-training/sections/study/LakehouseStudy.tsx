export function LakehouseStudy() {
  return (
    <div className="section-content">
      <div className="card">
        <h3>🎯 Goals for this section</h3>
        <ul className="card-list">
          <li>Understand what a Lakehouse is and when to use it</li>
          <li>Create your first Lakehouse in a Fabric workspace</li>
          <li>Learn the Bronze/Silver/Gold data layer pattern</li>
          <li>Know when Lakehouse is the right choice vs Warehouse</li>
        </ul>
      </div>

      <div className="card">
        <h3>What is a Lakehouse?</h3>
        <p className="muted" style={{ marginBottom: '12px' }}>
          A Lakehouse combines the flexibility of a data lake with the structure of a data warehouse.
        </p>
        <ul className="card-list">
          <li><strong>Delta Tables:</strong> Store data in Delta format — versioned, ACID-compliant, and queryable</li>
          <li><strong>Files Section:</strong> Store raw files (CSV, JSON, Parquet) before processing</li>
          <li><strong>SQL Endpoint:</strong> Query your Delta tables using T-SQL without moving data</li>
          <li><strong>Notebooks:</strong> Use PySpark or Spark SQL for transformations</li>
        </ul>
      </div>

      <div className="card">
        <h3>Creating a Lakehouse</h3>
        <ol className="card-list">
          <li>Open your Fabric workspace</li>
          <li>Click <strong>+ New</strong> → <strong>Lakehouse</strong></li>
          <li>Name it descriptively: <code>lh_project_name</code> (prefix helps identify asset type)</li>
          <li>Click <strong>Create</strong></li>
        </ol>
        <div className="code-block" style={{ marginTop: '12px' }}>
          <pre>{`Naming convention examples:
├── lh_sales_bronze     (raw ingested data)
├── lh_sales_silver     (cleaned/validated data)  
└── lh_sales_gold       (business-ready aggregates)`}</pre>
        </div>
      </div>

      <div className="card">
        <h3>Bronze / Silver / Gold Pattern</h3>
        <p className="muted" style={{ marginBottom: '12px' }}>
          Organize your data by quality level. Each layer has a clear purpose:
        </p>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.2)' }}>
              <th style={{ textAlign: 'left', padding: '8px', color: '#6ea8ff' }}>Layer</th>
              <th style={{ textAlign: 'left', padding: '8px', color: '#6ea8ff' }}>Purpose</th>
              <th style={{ textAlign: 'left', padding: '8px', color: '#6ea8ff' }}>Who Uses It</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <td style={{ padding: '8px' }}><span style={{ color: '#cd7f32' }}>🥉 Bronze</span></td>
              <td style={{ padding: '8px' }}>Raw data, as-is from source. No transformations.</td>
              <td style={{ padding: '8px' }}>Data engineers (debugging, reprocessing)</td>
            </tr>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <td style={{ padding: '8px' }}><span style={{ color: '#c0c0c0' }}>🥈 Silver</span></td>
              <td style={{ padding: '8px' }}>Cleaned, validated, standardized. Business rules applied.</td>
              <td style={{ padding: '8px' }}>Data analysts, data scientists</td>
            </tr>
            <tr>
              <td style={{ padding: '8px' }}><span style={{ color: '#ffd700' }}>🥇 Gold</span></td>
              <td style={{ padding: '8px' }}>Aggregated, business-ready. Optimized for reporting.</td>
              <td style={{ padding: '8px' }}>BI tools, Power BI, end users</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>Lakehouse Explorer</h3>
        <p className="muted" style={{ marginBottom: '12px' }}>
          The Lakehouse UI has three main sections:
        </p>
        <div className="code-block">
          <pre>{`Lakehouse Explorer
├── 📁 Tables/          ← Delta tables (queryable via SQL)
│   ├── customers
│   ├── orders
│   └── products
├── 📁 Files/           ← Raw files (CSV, JSON, Parquet)
│   ├── raw_uploads/
│   └── staging/
└── 🔗 SQL endpoint     ← T-SQL access to your tables`}</pre>
        </div>
      </div>

      <div className="callout">
        <div className="callout-label">
          <span className="callout-dot good" /> Best Practice
        </div>
        <p>
          Create separate Lakehouses for each layer (Bronze, Silver, Gold) rather than mixing 
          layers in one Lakehouse. This makes permissions, lineage, and debugging much cleaner.
        </p>
      </div>

      <div className="callout">
        <div className="callout-label">
          <span className="callout-dot warn" /> AI Pitfall
        </div>
        <p>
          AI often suggests "just overwrite the table" without considering schema drift or
          downstream dependencies. Always validate schema compatibility before overwrites.
        </p>
      </div>

      <div className="card">
        <h3>Lakehouse vs Warehouse: When to Use Each</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.2)' }}>
              <th style={{ textAlign: 'left', padding: '8px', color: '#6ea8ff' }}>Use Case</th>
              <th style={{ textAlign: 'left', padding: '8px', color: '#40d39c' }}>Lakehouse</th>
              <th style={{ textAlign: 'left', padding: '8px', color: '#ffcc66' }}>Warehouse</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <td style={{ padding: '8px' }}>Data exploration</td>
              <td style={{ padding: '8px' }}>✅ Flexible schema</td>
              <td style={{ padding: '8px' }}>❌ Too rigid</td>
            </tr>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <td style={{ padding: '8px' }}>PySpark transformations</td>
              <td style={{ padding: '8px' }}>✅ Native support</td>
              <td style={{ padding: '8px' }}>❌ SQL only</td>
            </tr>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <td style={{ padding: '8px' }}>Production reporting</td>
              <td style={{ padding: '8px' }}>⚠️ Less strict</td>
              <td style={{ padding: '8px' }}>✅ Schema enforced</td>
            </tr>
            <tr>
              <td style={{ padding: '8px' }}>Semantic models</td>
              <td style={{ padding: '8px' }}>⚠️ Can work</td>
              <td style={{ padding: '8px' }}>✅ Recommended</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="callout">
        <div className="callout-label">
          <span className="callout-dot bad" /> Common Mistake
        </div>
        <p>
          Don't skip the Silver layer! Going directly from Bronze to Gold hides data quality 
          issues and makes debugging impossible. Each layer should have one clear responsibility.
        </p>
      </div>
    </div>
  );
}
