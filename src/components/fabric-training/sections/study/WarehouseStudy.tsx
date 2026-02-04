export function WarehouseStudy() {
  return (
    <div className="section-content">
      <div className="card">
        <h3>🎯 Goals for this section</h3>
        <ul className="card-list">
          <li>Understand what a Fabric Warehouse is and how it differs from Lakehouse</li>
          <li>Create a Warehouse in your workspace</li>
          <li>Learn about schema enforcement and why it matters</li>
          <li>Understand when to use Warehouse vs Lakehouse</li>
        </ul>
      </div>

      <div className="card">
        <h3>What is a Fabric Warehouse?</h3>
        <p className="muted" style={{ marginBottom: '12px' }}>
          A Warehouse is a structured SQL database with strict schema enforcement — designed for reliable reporting.
        </p>
        <ul className="card-list">
          <li><strong>Schema Enforcement:</strong> Tables must match defined schema — no surprises</li>
          <li><strong>T-SQL Support:</strong> Full SQL experience for analysts and BI tools</li>
          <li><strong>Data Types:</strong> Strict typing prevents bad data from entering</li>
          <li><strong>Semantic Models:</strong> Direct integration with Power BI semantic layer</li>
        </ul>
      </div>

      <div className="card">
        <h3>Creating a Warehouse</h3>
        <ol className="card-list">
          <li>Open your Fabric workspace</li>
          <li>Click <strong>+ New</strong> → <strong>Warehouse</strong></li>
          <li>Name it descriptively: <code>wh_project_name</code></li>
          <li>Click <strong>Create</strong></li>
        </ol>
        <div className="code-block" style={{ marginTop: '12px' }}>
          <pre>{`Naming convention examples:
├── wh_sales           (production serving layer)
├── wh_finance         (finance department models)  
└── wh_marketing       (marketing analytics)`}</pre>
        </div>
      </div>

      <div className="card">
        <h3>Creating Tables in Warehouse</h3>
        <p className="muted" style={{ marginBottom: '12px' }}>
          Use T-SQL to create tables with explicit schemas:
        </p>
        <div className="code-block">
          <pre>{`-- Create a dimension table
CREATE TABLE dim_customer (
    customer_id     INT NOT NULL,
    customer_name   NVARCHAR(100) NOT NULL,
    email           NVARCHAR(255),
    created_date    DATE NOT NULL,
    is_active       BIT DEFAULT 1
);

-- Create a fact table
CREATE TABLE fact_sales (
    sale_id         BIGINT NOT NULL,
    customer_id     INT NOT NULL,
    product_id      INT NOT NULL,
    sale_date       DATE NOT NULL,
    quantity        INT NOT NULL,
    unit_price      DECIMAL(10,2) NOT NULL,
    total_amount    DECIMAL(12,2) NOT NULL
);`}</pre>
        </div>
      </div>

      <div className="card">
        <h3>Schema Enforcement: Your Safety Net</h3>
        <p className="muted" style={{ marginBottom: '12px' }}>
          Warehouse rejects data that doesn't match the schema. This is a feature, not a bug!
        </p>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.2)' }}>
              <th style={{ textAlign: 'left', padding: '8px', color: '#6ea8ff' }}>Issue</th>
              <th style={{ textAlign: 'left', padding: '8px', color: '#6ea8ff' }}>Lakehouse</th>
              <th style={{ textAlign: 'left', padding: '8px', color: '#6ea8ff' }}>Warehouse</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <td style={{ padding: '8px' }}>Wrong data type</td>
              <td style={{ padding: '8px' }}>⚠️ May succeed (schema evolution)</td>
              <td style={{ padding: '8px' }}>❌ Rejected with clear error</td>
            </tr>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <td style={{ padding: '8px' }}>NULL in NOT NULL column</td>
              <td style={{ padding: '8px' }}>⚠️ Allowed (no constraints)</td>
              <td style={{ padding: '8px' }}>❌ Rejected</td>
            </tr>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <td style={{ padding: '8px' }}>Extra columns</td>
              <td style={{ padding: '8px' }}>⚠️ Added to schema</td>
              <td style={{ padding: '8px' }}>❌ Rejected</td>
            </tr>
            <tr>
              <td style={{ padding: '8px' }}>Missing columns</td>
              <td style={{ padding: '8px' }}>⚠️ Fills with NULL</td>
              <td style={{ padding: '8px' }}>❌ Rejected (if required)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="callout">
        <div className="callout-label">
          <span className="callout-dot good" /> Best Practice
        </div>
        <p>
          Use Warehouse for your "serving layer" — the final destination for clean, 
          business-ready data that feeds Power BI. Let schema enforcement catch problems 
          before they reach your reports.
        </p>
      </div>

      <div className="card">
        <h3>Writing to Warehouse from PySpark</h3>
        <p className="muted" style={{ marginBottom: '12px' }}>
          Use <code>synapsesql</code> to write DataFrame results to Warehouse:
        </p>
        <div className="code-block">
          <pre>{`# Write to Warehouse (requires matching schema!)
df_clean.write.synapsesql(
    "wh_sales.dbo.fact_sales",
    mode="overwrite"  # or "append"
)

# Important: Schema must match EXACTLY
# - Column names
# - Column order  
# - Data types
# - Nullability`}</pre>
        </div>
      </div>

      <div className="callout">
        <div className="callout-label">
          <span className="callout-dot warn" /> AI Pitfall
        </div>
        <p>
          AI often ignores nullability and type mismatches. Always print your DataFrame 
          schema and compare it to the Warehouse table schema before writing. 
          <code>df.printSchema()</code> is your friend!
        </p>
      </div>

      <div className="card">
        <h3>Data Types Mapping: PySpark → Warehouse</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.2)' }}>
              <th style={{ textAlign: 'left', padding: '8px', color: '#6ea8ff' }}>PySpark Type</th>
              <th style={{ textAlign: 'left', padding: '8px', color: '#6ea8ff' }}>Warehouse Type</th>
              <th style={{ textAlign: 'left', padding: '8px', color: '#6ea8ff' }}>Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <td style={{ padding: '8px' }}><code>StringType</code></td>
              <td style={{ padding: '8px' }}><code>NVARCHAR</code></td>
              <td style={{ padding: '8px' }}>Specify length in Warehouse</td>
            </tr>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <td style={{ padding: '8px' }}><code>IntegerType</code></td>
              <td style={{ padding: '8px' }}><code>INT</code></td>
              <td style={{ padding: '8px' }}>Exact match</td>
            </tr>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <td style={{ padding: '8px' }}><code>LongType</code></td>
              <td style={{ padding: '8px' }}><code>BIGINT</code></td>
              <td style={{ padding: '8px' }}>Exact match</td>
            </tr>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <td style={{ padding: '8px' }}><code>DoubleType</code></td>
              <td style={{ padding: '8px' }}><code>FLOAT</code></td>
              <td style={{ padding: '8px' }}>May lose precision</td>
            </tr>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <td style={{ padding: '8px' }}><code>DecimalType</code></td>
              <td style={{ padding: '8px' }}><code>DECIMAL(p,s)</code></td>
              <td style={{ padding: '8px' }}>Match precision & scale</td>
            </tr>
            <tr>
              <td style={{ padding: '8px' }}><code>DateType</code></td>
              <td style={{ padding: '8px' }}><code>DATE</code></td>
              <td style={{ padding: '8px' }}>Exact match</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="callout">
        <div className="callout-label">
          <span className="callout-dot bad" /> Common Mistake
        </div>
        <p>
          Don't try to bypass schema errors by changing the Warehouse schema. If your data 
          doesn't fit, fix the data transformation in your notebook. Schema errors are 
          guardrails protecting your reports!
        </p>
      </div>
    </div>
  );
}
