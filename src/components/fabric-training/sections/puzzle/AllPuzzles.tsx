import { useState, useEffect } from "react";

interface PuzzleOptionsProps {
  correct: string;
  choices: string[];
}

function PuzzleOptions({ correct, choices }: PuzzleOptionsProps) {
  const [shuffled, setShuffled] = useState<string[]>([]);

  useEffect(() => {
    const shuffleArray = (array: string[]) => {
      const shuffled = [...array];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled;
    };

    setShuffled(shuffleArray(choices));
  }, [choices]);

  return (
    <div className="puzzle-options">
      {shuffled.map((choice, index) => (
        <div
          key={index}
          className="puzzle-option"
          data-correct={choice === correct ? "true" : "false"}
        >
          {choice}
        </div>
      ))}
    </div>
  );
}

export function PySparkReadPuzzle() {
  return (
    <div className="section-content">
      <div className="card">
        <h3>🧩 Puzzle 1 — Which read syntax is INCORRECT for Fabric Lakehouse tables?</h3>
        <p className="muted">Identify the pattern that will fail when reading from a Lakehouse table.</p>
        <PuzzleOptions
          correct='spark.read.format("delta").load("prod_lake.dbo.Orders")'
          choices={[
            'spark.read.table("prod_lake.dbo.Orders")',
            'spark.table("prod_lake.dbo.Orders")',
            'spark.sql("SELECT * FROM prod_lake.dbo.Orders")',
            'spark.read.format("delta").load("prod_lake.dbo.Orders")',
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          In Fabric, use <code>spark.read.table(...)</code> or <code>spark.table(...)</code>. The <code>.format("delta").load(...)</code> pattern is for file paths, not table names.
        </div>
      </div>
      <div className="card">
        <h3>🧩 Puzzle 2 — What's the FIRST thing to check after loading a table?</h3>
        <p className="muted">You just ran: <code>df = spark.read.table("prod_lake.dbo.Sales")</code></p>
        <PuzzleOptions
          correct="df.printSchema() — verify column names and data types"
          choices={[
            "df.count() — check how many rows exist",
            "df.printSchema() — verify column names and data types",
            "df.show(10) — preview sample data",
            "df.write.mode('overwrite').saveAsTable(...) — save immediately",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          Schema determines everything downstream (casts, joins, filters). Always verify data types BEFORE transformations.
        </div>
      </div>
      <div className="card">
        <h3>🧩 Puzzle 3 — Spot the lazy execution trap</h3>
        <p className="muted">A developer wrote this and wonders why nothing appears:</p>
        <pre className="code-block">
          <code>{`df = spark.read.table("prod_lake.dbo.Users")
df.select("UserID", "UserName")
df.filter(col("Status") == "Active")`}</code>
        </pre>
        <p className="muted" style={{ marginTop: "8px" }}>What's the issue?</p>
        <PuzzleOptions
          correct="No action was triggered — transformations are lazy"
          choices={[
            "Wrong import statement for col()",
            "Filter syntax should use .where() instead",
            "No action was triggered — transformations are lazy",
            "Table name is missing the schema prefix",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          <code>select()</code> and <code>filter()</code> are <strong>transformations</strong> (lazy). You need an <strong>action</strong> like <code>.show()</code>, <code>.count()</code>, or <code>.write()</code> to execute.
        </div>
      </div>
      <div className="card">
        <h3>🧩 Puzzle 4 — AI generated this — what's wrong?</h3>
        <pre className="code-block">
          <code>{`from pyspark.sql.functions import *
df = spark.read("prod_lake.dbo.Transactions")
df.show()`}</code>
        </pre>
        <PuzzleOptions
          correct="spark.read() should be spark.read.table()"
          choices={[
            "Import should be: from pyspark.sql import functions as F",
            "spark.read() should be spark.read.table()",
            "show() requires a number: df.show(5)",
            "Missing df.cache() for performance",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          <code>spark.read()</code> doesn't exist. Correct syntax: <code>spark.read.table("...")</code>. (Also: <code>import *</code> is bad practice, but that's a separate issue.)
        </div>
      </div>
    </div>
  );
}

export function PySparkDistinctPuzzle() {
  return (
    <div className="section-content">
      <div className="card">
        <h3>🧩 Puzzle 1 — Pick the correct translation</h3>
        <p className="muted">
          SQL: <code>SELECT DISTINCT UserID FROM Users</code>
        </p>
        <PuzzleOptions
          correct='users_df.select("UserID").distinct()'
          choices={[
            'users_df.distinct("UserID")',
            'users_df.select("UserID").distinct()',
            'users_df.selectDistinct("UserID")',
            'users_df.unique("UserID")',
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          Distinct is a DataFrame-wide operation after selecting the needed columns.
        </div>
      </div>
      <div className="card">
        <h3>🧩 Puzzle 2 — What's the real fix?</h3>
        <p className="muted">
          You used <code>distinct()</code> after a join to remove duplicates. Best next action?
        </p>
        <PuzzleOptions
          correct="Check dimension key uniqueness"
          choices={[
            "Add more distinct()",
            "Check dimension key uniqueness",
            "Ignore; duplicates happen",
            "Cache the DataFrame",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          Fix cardinality at the source: duplicates usually mean the right-side key isn't unique.
        </div>
      </div>
    </div>
  );
}

export function PySparkJoinPuzzle() {
  return (
    <div className="section-content">
      <div className="card">
        <h3>🧩 Puzzle 1 — Order the steps (safe LEFT JOIN)</h3>
        <p className="muted">Put the steps in the correct order.</p>
        <ol className="card-list">
          <li>A. Join Tasks to Users</li>
          <li>B. Validate Users.UserID uniqueness</li>
          <li>C. Select explicit columns</li>
          <li>D. Read Tasks and Users tables</li>
        </ol>
        <PuzzleOptions
          correct="D→B→A→C"
          choices={["A→D→B→C", "D→B→A→C", "D→A→C→B", "B→D→A→C"]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          Validate the dimension before joining, then explicitly select to avoid ambiguity.
        </div>
      </div>
      <div className="card">
        <h3>🧩 Puzzle 2 — Choose the correct pipeline</h3>
        <p className="muted">Which pipeline is production-safe?</p>
        <PuzzleOptions
          correct="Read → Validate keys → Join → Select"
          choices={[
            "Read → Join → Select → Validate",
            "Read → Validate keys → Join → Select",
            "Join → Read → Validate → Select",
            "Read → Join → Validate → Select",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          If you validate after the join, you've already multiplied rows and polluted results.
        </div>
      </div>
      <div className="card">
        <h3>🧩 Puzzle 3 — Spot the hidden bug</h3>
        <p className="muted">
          After a LEFT JOIN, the row count doubled. AI suggests <code>distinct()</code>. What's the
          real issue?
        </p>
        <PuzzleOptions
          correct="Duplicate keys on the right side"
          choices={[
            "Missing index",
            "Spark caching issue",
            "Duplicate keys on the right side",
            "Wrong join type",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          Duplicate keys on the right side turn your join into 1→N and multiply rows.{" "}
          <code>distinct()</code> hides the symptom.
        </div>
      </div>
      <div className="card">
        <h3>🧩 Puzzle 4 — Ambiguous columns</h3>
        <p className="muted">Which rule best prevents ambiguous column bugs?</p>
        <PuzzleOptions
          correct="Always alias + explicitly select"
          choices={[
            "Rename columns later",
            "Use select(*) carefully",
            "Always alias + explicitly select",
            "Drop duplicate columns after join",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          Aliases + explicit selects make column ownership obvious and prevent "mystery columns".
        </div>
      </div>
    </div>
  );
}

export function PySparkWritePuzzle() {
  return (
    <div className="section-content">
      <div className="card">
        <h3>🧩 Puzzle 1 — Correct write target</h3>
        <p className="muted">Which is the correct Lakehouse write call?</p>
        <PuzzleOptions
          correct='df.write.mode("overwrite").saveAsTable("silver_lake.dbo.MyTable")'
          choices={[
            'df.write.mode("overwrite").save("silver_lake.dbo.MyTable")',
            'df.write.mode("overwrite").saveAsTable("silver_lake.dbo.MyTable")',
            'spark.write.table("silver_lake.dbo.MyTable")',
            'df.saveAsTable("silver_lake.dbo.MyTable")',
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          Lakehouse tables are saved with <code>saveAsTable</code> (not <code>save</code>).
        </div>
      </div>
      <div className="card">
        <h3>🧩 Puzzle 2 — Order the production-safe steps</h3>
        <p className="muted">Pick the best order.</p>
        <PuzzleOptions
          correct="Validate → Write → Read-back QA"
          choices={[
            "Write → Validate → Read-back QA",
            "Validate → Read-back QA → Write",
            "Validate → Write → Read-back QA",
            "Read-back QA → Write → Validate",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          You validate inputs first, write once, then verify the persisted result.
        </div>
      </div>
      <div className="card">
        <h3>🧩 Puzzle 3 — Why did Warehouse write fail?</h3>
        <p className="muted">Most common real-world reason?</p>
        <PuzzleOptions
          correct="Schema / nullability mismatch"
          choices={[
            "Spark caching",
            "Too many partitions",
            "Schema / nullability mismatch",
            "Because overwrite is forbidden",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          Warehouse is strict: type + nullability mismatches are frequent (timestamps are a classic).
        </div>
      </div>
      <div className="card">
        <h3>🧩 Puzzle 4 — Best "after write" QA</h3>
        <p className="muted">Which check is the best immediate confirmation?</p>
        <PuzzleOptions
          correct="Read-back row count matches expected"
          choices={[
            "Cache the table",
            "Read-back row count matches expected",
            "Assume write succeeded",
            "Only check one sample row",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          Reading back and comparing row counts catches missing writes, partial writes, and wrong
          filters quickly.
        </div>
      </div>
    </div>
  );
}

export function WorkspaceSetupPuzzle() {
  return (
    <div className="section-content">
      <div className="card">
        <h3>🧩 Puzzle 1 — What must exist BEFORE creating a Lakehouse?</h3>
        <p className="muted">A new user tries to create a Lakehouse but gets an error.</p>
        <PuzzleOptions
          correct="Fabric capacity assignment"
          choices={[
            "A SQL database in Azure",
            "Fabric capacity assignment",
            "Active Power BI subscription",
            "At least 10 tables defined",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          Lakehouses are premium resources requiring capacity. Without capacity, the workspace cannot provision them.
        </div>
      </div>
      <div className="card">
        <h3>🧩 Puzzle 2 — You create a Lakehouse but teammates can't see it. What's likely missing?</h3>
        <p className="muted">You published a Lakehouse. Your team member in the same workspace can't find it.</p>
        <PuzzleOptions
          correct="They don't have Contributor or Member role in the workspace"
          choices={[
            "The Lakehouse is stored in a private region",
            "They don't have Contributor or Member role in the workspace",
            "The Lakehouse needs a SQL endpoint enabled first",
            "Their browser cache is outdated",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          Workspace role determines artifact visibility. Guest or Viewer roles cannot see or access Lakehouses. Admin must add them as Member or Contributor.
        </div>
      </div>
      <div className="card">
        <h3>🧩 Puzzle 3 — What should you create FIRST in your Lakehouse to stay organized?</h3>
        <PuzzleOptions
          correct="Separate schemas/folders for Bronze, Silver, Gold layers"
          choices={[
            "Indexes on all tables",
            "Separate schemas/folders for Bronze, Silver, Gold layers",
            "Power BI semantic models",
            "Backup copies of raw data",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          Layer structure (Bronze/Silver/Gold) defines your data governance model early. It prevents confusion and makes debugging/maintenance much easier later.
        </div>
      </div>
    </div>
  );
}

export function LakehousePuzzle() {
  return (
    <div className="section-content">
      <div className="card">
        <h3>🧩 Puzzle 1 — What is the main difference between Lakehouse Files and Tables?</h3>
        <PuzzleOptions
          correct="Files = raw storage (CSV, Parquet), Tables = Delta format with SQL access"
          choices={[
            "Files are slower than Tables",
            "Files = raw storage (CSV, Parquet), Tables = Delta format with SQL access",
            "Tables can only store numbers",
            "Files are automatically backed up, Tables are not",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          Files section stores any file format as-is. Tables section uses Delta format which enables SQL queries, ACID transactions, and time travel. Use Files for raw ingestion, Tables for queryable data.
        </div>
      </div>
      <div className="card">
        <h3>🧩 Puzzle 2 — You see data in Bronze but it's missing schema definition. What's the risk?</h3>
        <PuzzleOptions
          correct="Downstream queries may fail or produce wrong results silently"
          choices={[
            "The data will automatically repair itself",
            "Downstream queries may fail or produce wrong results silently",
            "Power BI will ignore the table",
            "The Lakehouse will delete the data",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          Without schema clarity, joins assume wrong keys, filters silently fail, and aggregations become unreliable. Always document layer intent.
        </div>
      </div>
      <div className="card">
        <h3>🧩 Puzzle 3 — Which statement about Delta tables is TRUE?</h3>
        <PuzzleOptions
          correct="Delta tables support UPDATE and DELETE operations"
          choices={[
            "Delta tables are slower than Parquet files",
            "Delta tables cannot be queried with SQL",
            "Delta tables support UPDATE and DELETE operations",
            "Delta tables require a separate license",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          Delta format brings database-like capabilities to the Lakehouse: UPDATE, DELETE, MERGE operations, plus time travel and schema enforcement. This is what makes "Lakehouse" different from just a data lake.
        </div>
      </div>
      <div className="card">
        <h3>🧩 Puzzle 4 — Is overwriting Bronze layers ever acceptable?</h3>
        <PuzzleOptions
          correct="Only if you control ALL downstream dependencies and document the change"
          choices={[
            "Never — always append instead",
            "Only if you control ALL downstream dependencies and document the change",
            "Always — it's exploration, mistakes don't matter",
            "Only on weekends",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          Overwrite can break notebooks/models downstream. Safe overwrite requires: (1) checking dependencies, (2) backward compatible schema, (3) team notification.
        </div>
      </div>
    </div>
  );
}

export function WarehousePuzzle() {
  return (
    <div className="section-content">
      <div className="card">
        <h3>🧩 Puzzle 1 — A write to Warehouse fails but Lakehouse accepts the same data. Why?</h3>
        <PuzzleOptions
          correct="Warehouse enforces strict schema rules; Lakehouse is more permissive"
          choices={[
            "Warehouse is temporarily down",
            "Warehouse enforces strict schema rules; Lakehouse is more permissive",
            "You need to restart your notebook",
            "Lakehouse is newer so it's better engineered",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          Warehouse validates: (1) type mismatches, (2) nullability, (3) precision/scale. Lakehouse auto-coerces. Schema errors in Warehouse are guardrails — fix the data, not the error.
        </div>
      </div>
      <div className="card">
        <h3>🧩 Puzzle 2 — Which mismatch will cause a write to fail?</h3>
        <p className="muted">Target schema: <code>OrderID INT NOT NULL</code></p>
        <PuzzleOptions
          correct="Sending NULL or a string like '123' instead of integer"
          choices={[
            "Sending extra whitespace in the data",
            "Sending NULL or a string like '123' instead of integer",
            "Sending uppercase instead of lowercase letters",
            "Sending with a different column name comment",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          Type and nullability constraints are hard-enforced. <code>NOT NULL</code> rejects <code>NULL</code> values. <code>INT</code> rejects strings. Cast/validate before write.
        </div>
      </div>
      <div className="card">
        <h3>🧩 Puzzle 3 — What's the correct way to write from PySpark to Warehouse?</h3>
        <PuzzleOptions
          correct='df.write.synapsesql("wh_name.dbo.table_name")'
          choices={[
            'df.write.saveAsTable("wh_name.dbo.table_name")',
            'df.write.synapsesql("wh_name.dbo.table_name")',
            'df.write.warehouse("wh_name.dbo.table_name")',
            'df.toWarehouse("wh_name.dbo.table_name")',
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          <code>saveAsTable()</code> is for Lakehouse Delta tables. For Warehouse, you must use <code>synapsesql()</code> which respects the Warehouse's strict schema rules.
        </div>
      </div>
      <div className="card">
        <h3>🧩 Puzzle 4 — You get "column count mismatch" error. What should you do?</h3>
        <PuzzleOptions
          correct="Check df.printSchema() and compare to Warehouse table definition"
          choices={[
            "Add more columns to the Warehouse table",
            "Check df.printSchema() and compare to Warehouse table definition",
            "Use mode('ignore') to skip the error",
            "Restart the Spark session",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          Warehouse requires exact column match (names, order, types). Always print and compare schemas before writing. Fix the DataFrame to match the target, not vice versa.
        </div>
      </div>
    </div>
  );
}

export function ExtractionPuzzle() {
  return (
    <div className="section-content">
      <div className="card">
        <h3>🧩 Puzzle 1 — When should you use Copy Job vs Dataflow Gen2?</h3>
        <PuzzleOptions
          correct="Copy Job for simple bulk movement; Dataflow for light transformations"
          choices={[
            "Always use Copy Job — it's simpler",
            "Always use Dataflow — it's newer",
            "Copy Job for simple bulk movement; Dataflow for light transformations",
            "Pick randomly; they're equivalent",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          Copy Job handles volume efficiently but no transforms. Dataflow handles logic but slower at scale. Match tool to task: movement → Copy, light logic → Dataflow, complex logic → Notebook.
        </div>
      </div>
      <div className="card">
        <h3>🧩 Puzzle 2 — Your pipeline ran but destination has 0 rows. What's MOST likely?</h3>
        <PuzzleOptions
          correct="Source query returned no data (check filters/date range)"
          choices={[
            "The pipeline needs more memory",
            "Source query returned no data (check filters/date range)",
            "Destination table is read-only",
            "You forgot to click 'Run' twice",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          Empty results are often caused by: (1) date filters that exclude all data, (2) wrong table/database selected, (3) source credentials expired. Always log row counts at each step!
        </div>
      </div>
      <div className="card">
        <h3>🧩 Puzzle 3 — Your Dataflow Gen2 has 47 steps and logic is duplicated. What's the issue?</h3>
        <PuzzleOptions
          correct="Too much logic should move to PySpark; Dataflow is becoming unmaintainable"
          choices={[
            "You need to buy more licenses",
            "Too much logic should move to PySpark; Dataflow is becoming unmaintainable",
            "Dataflow steps auto-deduplicate; no issue",
            "You should delete half the steps",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          Dataflow is best for UI-friendly ingestion, not complex ETL. PySpark notebooks scale better for business logic. Refactor complex Dataflows into hybrid: Dataflow (ingestion) → PySpark (logic).
        </div>
      </div>
      <div className="card">
        <h3>🧩 Puzzle 4 — Where should raw ingested data land first?</h3>
        <PuzzleOptions
          correct="Lakehouse Files or Bronze layer — keep it raw"
          choices={[
            "Directly into Warehouse for immediate reporting",
            "Lakehouse Files or Bronze layer — keep it raw",
            "Semantic model for self-service access",
            "Power BI dataset for speed",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          Landing raw data preserves original format for debugging and reprocessing. Bronze layer is your "forensic copy". Transform to Silver/Gold in subsequent steps, not during ingestion.
        </div>
      </div>
    </div>
  );
}

export function SemanticModelsPuzzle() {
  return (
    <div className="section-content">
      <div className="card">
        <h3>🧩 Puzzle 1 — Your totals in Power BI don't match SQL. Where's the first place to check?</h3>
        <PuzzleOptions
          correct="Is the fact table grain (uniqueness) actually defined correctly?"
          choices={[
            "Check if your Power BI filter is wrong",
            "Is the fact table grain (uniqueness) actually defined correctly?",
            "Rebuild your entire model",
            "It's a browser bug; refresh the cache",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          Wrong grain silently duplicates during joins. Verify uniqueness: <code>groupBy(...key...).count().filter(count &gt; 1)</code> returns 0 rows. Models inherit grain problems; fix data first.
        </div>
      </div>
      <div className="card">
        <h3>🧩 Puzzle 2 — What's the correct relationship direction?</h3>
        <p className="muted">Between dim_customer and fact_sales</p>
        <PuzzleOptions
          correct="dim_customer (one) → fact_sales (many), single direction"
          choices={[
            "fact_sales → dim_customer, bi-directional",
            "dim_customer (one) → fact_sales (many), single direction",
            "Both tables should be many-to-many",
            "No relationship needed — use DAX instead",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          Dimension tables filter fact tables (1:*). Single-direction from dimension to fact prevents ambiguous filter paths. Bi-directional should be avoided unless you have a specific need.
        </div>
      </div>
      <div className="card">
        <h3>🧩 Puzzle 3 — Should measures compensate for bad grain or should you fix the grain?</h3>
        <PuzzleOptions
          correct="Always fix the grain; measures are for business logic, not data defects"
          choices={[
            "Use measures to hide grain issues — users don't need to know",
            "Always fix the grain; measures are for business logic, not data defects",
            "Either approach works equally well",
            "Measures automatically fix grain problems",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          Measures that hide structural defects are technical debt. Other users/reports will make different assumptions. Fix root cause (grain) once; all models benefit.
        </div>
      </div>
      <div className="card">
        <h3>🧩 Puzzle 4 — Where should DAX measures be defined?</h3>
        <PuzzleOptions
          correct="In the semantic model, not individual Power BI reports"
          choices={[
            "In each Power BI report that needs them",
            "In the semantic model, not individual Power BI reports",
            "In the Warehouse as computed columns",
            "In the Lakehouse using Spark SQL",
          ]}
        />
        <div className="answer-reveal">
          <strong>Why:</strong>
          <br />
          Centralizing measures in the semantic model ensures "Total Sales" means the same thing everywhere. Measures in individual reports create inconsistency and maintenance nightmares.
        </div>
      </div>
    </div>
  );
}

