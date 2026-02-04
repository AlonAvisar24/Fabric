export function PySparkReadStudy() {
  return (
    <div className="section-content">
      <div className="card">
        <h3>Why this page exists</h3>
        <p>
          Developers will use AI. That's fine. The goal is to prevent "it runs" from becoming "it's
          correct". Every topic repeats the same pattern:{" "}
          <strong>Goal → SQL mental model → PySpark → AI pitfalls → QA checks</strong>.
        </p>
      </div>
      <div className="card-row">
        <div className="card">
          <h3>Goal</h3>
          <ul className="card-list">
            <li>Load a Fabric table into PySpark so we can transform it safely.</li>
            <li>
              Know what to check <span className="muted">before</span> writing any business logic.
            </li>
          </ul>
        </div>
        <div className="card">
          <h3>SQL mental model</h3>
          <p className="muted">Equivalent idea (not the actual code you must write):</p>
          <pre>
            <code>{`SELECT *
FROM prod_lake.dbo.TableName;`}</code>
          </pre>
        </div>
      </div>
      <div className="card">
        <h3>PySpark (Fabric-safe starter pattern)</h3>
        <pre>
          <code>{`from pyspark.sql import functions as F  # AI can write this; you must recognize it

df = spark.read.table("prod_lake.dbo.TableName")

# Mandatory first checks (actions):
df.printSchema()
df.show(5)
df.count()`}</code>
        </pre>
      </div>
      <div className="callout">
        <div className="callout-label">
          <span className="callout-dot bad" /> Common AI mistakes
        </div>
        <ul className="card-list">
          <li>
            Using <code>spark.read("...")</code> instead of <code>spark.read.table("...")</code>.
          </li>
          <li>Wrong lakehouse name / wrong schema path.</li>
          <li>Skipping checks, then debugging later when it's much harder.</li>
        </ul>
      </div>
      <div className="callout">
        <div className="callout-label">
          <span className="callout-dot good" /> QA checks (always)
        </div>
        <ul className="card-list">
          <li>
            <code>printSchema()</code> – confirm column types (casts later depend on this).
          </li>
          <li>
            <code>count()</code> – learn baseline row counts before joins/filters.
          </li>
          <li>
            <code>show(5)</code> – sanity check values (especially IDs & dates).
          </li>
        </ul>
      </div>
      <div className="callout">
        <div className="callout-label">
          <span className="callout-dot warn" /> "SQL as a base" habit
        </div>
        <p>
          Before writing PySpark, say the SQL out loud. If you can't describe the equivalent SQL,
          you'll struggle to debug AI-generated PySpark.
        </p>
      </div>
    </div>
  );
}
