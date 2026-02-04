export function PySparkJoinStudy() {
  return (
    <div className="section-content">
      <div className="card">
        <h3>Goal</h3>
        <ul className="card-list">
          <li>Join two DataFrames without ambiguous columns or silent row multiplication.</li>
          <li>Always know the driver table + expected row counts.</li>
        </ul>
      </div>
      <div className="card-row">
        <div className="card">
          <h3>SQL mental model</h3>
          <pre>
            <code>{`SELECT t.TaskID, t.UserID, u.UserName
FROM Tasks t
LEFT JOIN Users u
  ON t.UserID = u.UserID;`}</code>
          </pre>
        </div>
        <div className="card">
          <h3>PySpark safe pattern</h3>
          <pre>
            <code>{`from pyspark.sql import functions as F

tasks_df = spark.read.table("prod_lake.dbo.Tasks")
users_df = spark.read.table("prod_lake.dbo.Users")

df_joined = (
  tasks_df.alias("t")
  .join(
    users_df.alias("u"),
    F.col("t.UserID") == F.col("u.UserID"),
    "left"
  )
  .select(
    F.col("t.TaskID"),
    F.col("t.UserID"),
    F.col("u.UserName").alias("UserName")
  )
)

# QA:
tasks_df.count()
df_joined.count()
df_joined.filter(F.col("UserName").isNull()).count()`}</code>
          </pre>
        </div>
      </div>
      <div className="callout">
        <div className="callout-label">
          <span className="callout-dot bad" /> Common AI mistakes
        </div>
        <ul className="card-list">
          <li>
            Joining without aliases, then referencing <code>UserID</code> later (ambiguous).
          </li>
          <li>
            Using <code>select("*")</code> after join (brings both copies of overlapping columns).
          </li>
          <li>
            Fixing duplicates with <code>distinct()</code> instead of understanding cardinality.
          </li>
        </ul>
      </div>
      <div className="callout">
        <div className="callout-label">
          <span className="callout-dot good" /> Mandatory QA checks
        </div>
        <ul className="card-list">
          <li>Row count before/after join (explain any increase).</li>
          <li>Null rate on joined columns (did the join match?).</li>
          <li>Check duplicates on the join key in the "dimension" side.</li>
        </ul>
      </div>
    </div>
  );
}
