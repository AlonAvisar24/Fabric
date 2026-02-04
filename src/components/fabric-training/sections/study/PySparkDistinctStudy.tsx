export function PySparkDistinctStudy() {
  return (
    <div className="section-content">
      <div className="card">
        <h3>Goal</h3>
        <ul className="card-list">
          <li>Create a new DataFrame from an existing one with only selected columns.</li>
          <li>Return unique rows (distinct) to build dimensions / lookup tables.</li>
        </ul>
      </div>
      <div className="card-row">
        <div className="card">
          <h3>SQL mental model</h3>
          <pre>
            <code>{`SELECT DISTINCT
  UserID,
  DepartmentID
FROM prod_lake.dbo.Users;`}</code>
          </pre>
        </div>
        <div className="card">
          <h3>PySpark</h3>
          <pre>
            <code>{`from pyspark.sql import functions as F

users_df = spark.read.table("prod_lake.dbo.Users")
df_distinct = (
  users_df
  .select("UserID", "DepartmentID")
  .distinct()
)

df_distinct.show(5)
df_distinct.count()`}</code>
          </pre>
        </div>
      </div>
      <div className="callout">
        <div className="callout-label">
          <span className="callout-dot bad" /> Common AI mistakes
        </div>
        <ul className="card-list">
          <li>
            Trying <code>distinct("UserID")</code> (not valid). Use{" "}
            <code>select(...).distinct()</code>.
          </li>
          <li>Using distinct to "fix" duplicates without understanding why duplicates exist.</li>
        </ul>
      </div>
      <div className="callout">
        <div className="callout-label">
          <span className="callout-dot good" /> QA checks
        </div>
        <ul className="card-list">
          <li>
            Check uniqueness:{" "}
            <code>df_distinct.groupBy("UserID").count().filter("count &gt; 1")</code>
          </li>
          <li>
            Confirm types before joins: <code>printSchema()</code>
          </li>
        </ul>
      </div>
    </div>
  );
}
