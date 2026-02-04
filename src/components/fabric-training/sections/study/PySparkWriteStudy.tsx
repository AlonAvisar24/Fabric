export function PySparkWriteStudy() {
  return (
    <div className="section-content">
      <div className="card">
        <h3>Goal</h3>
        <ul className="card-list">
          <li>Persist a DataFrame as a table for downstream use.</li>
          <li>Understand what breaks (schema mismatches) and why that's good.</li>
        </ul>
      </div>
      <div className="card-row">
        <div className="card">
          <h3>Lakehouse write</h3>
          <pre>
            <code>{`(df_result
  .write
  .mode("overwrite")  # or "append"
  .saveAsTable("silver_lake.dbo.Tasks_With_Users")
)

# QA:
spark.read.table("silver_lake.dbo.Tasks_With_Users").count()`}</code>
          </pre>
        </div>
        <div className="card">
          <h3>Warehouse write (Fabric)</h3>
          <pre>
            <code>{`# Requires Fabric synapsesql writer
(df_result
  .write
  .mode("overwrite")
  .synapsesql("Dev_Warehouse.dbo.Tasks_With_Users")
)`}</code>
          </pre>
          <p className="muted">
            Warehouse is stricter: schema mismatch issues are common and should be fixed intentionally.
          </p>
        </div>
      </div>
      <div className="callout">
        <div className="callout-label">
          <span className="callout-dot bad" /> Common AI mistakes
        </div>
        <ul className="card-list">
          <li>
            Overwriting a table with a different schema and expecting Spark to "just handle it".
          </li>
          <li>Writing without validating row counts, then discovering missing data in BI.</li>
        </ul>
      </div>
      <div className="callout">
        <div className="callout-label">
          <span className="callout-dot good" /> QA checks
        </div>
        <ul className="card-list">
          <li>Count before write vs after read-back.</li>
          <li>Schema compare (especially timestamps, nullability).</li>
        </ul>
      </div>
    </div>
  );
}
