export function WorkspaceSetupQuiz() {
  return (
    <div className="section-content">
      <div className="card">
        <h3>Practice – Workspace Setup</h3>
        <ul className="card-list">
          <li className="quiz-item" tabIndex={0}>
            When you create a new Fabric workspace, what is the first resource you should create before
            adding Lakehouses?
            <div className="answer-reveal">
              <strong>Answer:</strong> A Fabric capacity (or ensure your workspace is assigned to a capacity). Without capacity, you cannot create Lakehouses or other premium artifacts.
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            You've created a Lakehouse but notebooks can't read tables from it. What permission or
            setting might be missing?
            <div className="answer-reveal">
              <strong>Answer:</strong> Check that the notebook has the correct workspace permissions and that the Lakehouse tables are published (not just in draft/edit mode). Also verify you're using the correct table path: <code>spark.read.table("lakehouse_name.schema.table_name")</code>.
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            You want to organize your Lakehouse into Bronze/Silver/Gold layers. Where should you define
            this structure?
            <div className="answer-reveal">
              <strong>Answer:</strong> Create separate folders (or schemas) in the Lakehouse for each layer. Use naming conventions like <code>bronze_raw</code>, <code>silver_cleaned</code>, and <code>gold_business</code> to make layer intent clear. Document the layer rules in a README or wiki.
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            Your team member creates a new notebook in the workspace but can't find your shared Lakehouse.
            What's the most likely reason?
            <div className="answer-reveal">
              <strong>Answer:</strong> They don't have workspace-level access or the correct role (Contributor or Member). Ask them to check their workspace permissions or have an Admin invite them to the workspace.
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}

export function PySparkDistinctQuiz() {
  return (
    <div className="section-content">
      <div className="card">
        <h3>Practice – Select + distinct</h3>
        <ul className="card-list">
          <li className="quiz-item" tabIndex={0}>
            Why is using <code>distinct()</code> after a join sometimes a red flag?
            <div className="answer-reveal">
              <strong>Answer:</strong> It can hide a wrong join/cardinality problem (row
              multiplication). Better: fix the join keys/cardinality instead of deduping the symptom.
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            You need unique <code>UserID</code> rows. What check proves your DataFrame is truly
            unique?
            <div className="answer-reveal">
              <strong>Answer:</strong>{" "}
              <code>groupBy("UserID").count().filter("count &gt; 1")</code> returns 0 rows.
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            AI suggests <code>dropDuplicates(["UserID"])</code>. When is that acceptable, and what
            risk does it introduce?
            <div className="answer-reveal">
              <strong>Answer:</strong> Acceptable only when business rules say "pick one row per key"
              (and you define how). Risk: silently discarding valid records and making results
              non-deterministic if you don't sort/choose a rule.
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}

export function PySparkJoinQuiz() {
  return (
    <div className="section-content">
      <div className="card">
        <h3>Practice – Joins</h3>
        <ul className="card-list">
          <li className="quiz-item" tabIndex={0}>
            You expected the row count to stay the same after a LEFT JOIN, but it doubled. What is
            the most likely reason?
            <div className="answer-reveal">
              <strong>Answer:</strong> The right side has duplicate keys, turning 1:1 into 1:N and
              multiplying rows.
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            Why is selecting <code>*</code> after a join dangerous in PySpark?
            <div className="answer-reveal">
              <strong>Answer:</strong> You keep both copies of overlapping columns (e.g., two{" "}
              <code>UserID</code>), which leads to ambiguity errors later and makes it easy to
              accidentally use the wrong column.
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            Write (in words) what a safe rule is for overlapping column names after a join.
            <div className="answer-reveal">
              <strong>Answer:</strong> Always alias both tables and explicitly select columns from the
              desired side; rename overlapping columns intentionally.
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}

export function PySparkWriteQuiz() {
  return (
    <div className="section-content">
      <div className="card">
        <h3>Practice – Write</h3>
        <ul className="card-list">
          <li className="quiz-item" tabIndex={0}>
            Why can writing to Warehouse fail when writing to Lakehouse succeeds?
            <div className="answer-reveal">
              <strong>Answer:</strong> Warehouse enforces stricter schema/type/nullability rules;
              Lakehouse is more permissive (and may auto-handle some differences), so mismatches
              surface more often in Warehouse.
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            What are two QA checks you must do after a write?
            <div className="answer-reveal">
              <strong>Answer:</strong> (1) Read-back row count matches expected, and (2) schema/type
              checks match expectations (esp. timestamps, decimals, nullability).
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            When is <code>append</code> safer than <code>overwrite</code>?
            <div className="answer-reveal">
              <strong>Answer:</strong> When you're adding incremental data and want to avoid
              accidentally replacing the full table. Still requires dedupe/keys strategy.
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}

export function LakehouseQuiz() {
  return (
    <div className="section-content">
      <div className="card">
        <h3>Practice – Lakehouse</h3>
        <ul className="card-list">
          <li className="quiz-item" tabIndex={0}>
            What is the main advantage of Delta tables over regular Parquet files?
            <div className="answer-reveal">
              <strong>Answer:</strong> Delta tables provide ACID transactions, time travel (version history), schema enforcement, and support for UPDATE/DELETE operations — features that Parquet alone doesn't have.
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            Explain the Bronze/Silver/Gold pattern in one sentence each.
            <div className="answer-reveal">
              <strong>Answer:</strong> Bronze = raw data as-is from source (no transformations). Silver = cleaned, validated, standardized data (business rules applied). Gold = aggregated, business-ready data optimized for reporting.
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            Why might you create separate Lakehouses for each data layer instead of one Lakehouse with folders?
            <div className="answer-reveal">
              <strong>Answer:</strong> Separate Lakehouses allow different permissions per layer (analysts access Silver/Gold but not Bronze), clearer lineage tracking, independent refresh schedules, and simpler disaster recovery.
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            What happens if you overwrite a Lakehouse table and the schema has changed?
            <div className="answer-reveal">
              <strong>Answer:</strong> With Delta's default behavior (<code>mergeSchema=false</code>), the write fails. With <code>mergeSchema=true</code>, new columns are added but downstream consumers may break if they expect the old schema. Always communicate schema changes!
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            How can you query a Lakehouse table using SQL without creating a separate Warehouse?
            <div className="answer-reveal">
              <strong>Answer:</strong> Use the Lakehouse's built-in SQL endpoint. Every Lakehouse automatically gets a read-only SQL endpoint that lets you query Delta tables with T-SQL syntax.
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}

export function WarehouseQuiz() {
  return (
    <div className="section-content">
      <div className="card">
        <h3>Practice – Warehouse</h3>
        <ul className="card-list">
          <li className="quiz-item" tabIndex={0}>
            Why is a schema mismatch error "good news"?
            <div className="answer-reveal">
              <strong>Answer:</strong> It forces you to fix data types and structure before reaching production. Without these guardrails, you'd ship silent inconsistencies that break reports later.
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            What's the difference between writing to Lakehouse vs Warehouse from PySpark?
            <div className="answer-reveal">
              <strong>Answer:</strong> Lakehouse uses <code>df.write.saveAsTable()</code> (flexible schema). Warehouse uses <code>df.write.synapsesql()</code> (strict schema enforcement). Warehouse requires exact column name, order, and type matching.
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            You try to write to Warehouse and get "Cannot insert NULL into non-nullable column". What should you do?
            <div className="answer-reveal">
              <strong>Answer:</strong> Don't change the Warehouse schema to allow NULLs! Instead, fix your transformation: either filter out NULL rows, use <code>.fillna()</code> with a default value, or investigate why NULLs exist in source data.
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            When should you use a Warehouse instead of querying Lakehouse SQL endpoint directly?
            <div className="answer-reveal">
              <strong>Answer:</strong> Use Warehouse when you need: write access via SQL (INSERT/UPDATE), stronger data contracts for production reporting, integration with semantic models, or when you need to enforce NOT NULL constraints and strict typing.
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            What are two things you should verify before writing DataFrame to Warehouse?
            <div className="answer-reveal">
              <strong>Answer:</strong> (1) Print DataFrame schema with <code>df.printSchema()</code> and compare to Warehouse table definition. (2) Check for NULL values in columns that are NOT NULL in the target table.
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}

export function ExtractionQuiz() {
  return (
    <div className="section-content">
      <div className="card">
        <h3>Practice – Data Ingestion</h3>
        <ul className="card-list">
          <li className="quiz-item" tabIndex={0}>
            When would you prefer Copy Job over Dataflow Gen2?
            <div className="answer-reveal">
              <strong>Answer:</strong> Use Copy Job for: large volume bulk loads, simple source-to-destination copies with no transformations, when you need maximum performance, or when landing raw data in Bronze layer.
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            What are three signs that your Dataflow Gen2 is too complex?
            <div className="answer-reveal">
              <strong>Answer:</strong> (1) More than 15-20 transformation steps. (2) Logic changes frequently require editing multiple places. (3) Debugging takes longer than expected because steps are hard to trace. Consider splitting into Copy Job + Notebook instead.
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            Your Copy Job ran successfully but the destination table has 0 rows. What happened?
            <div className="answer-reveal">
              <strong>Answer:</strong> Common causes: source query returned no data (check filters/date ranges), column mapping failed silently, or the table was overwritten with empty data. Always add row count validation after pipeline runs!
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            Why should you land ingested data in Lakehouse Files first instead of directly to Tables?
            <div className="answer-reveal">
              <strong>Answer:</strong> Landing to Files keeps raw data exactly as received (forensic copy). If transformation logic changes later, you can reprocess from the raw files. Landing directly to Tables loses the original format.
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            What's the recommended approach for incremental data loads?
            <div className="answer-reveal">
              <strong>Answer:</strong> Track a watermark (e.g., last modified date or max ID). On each run: (1) read the watermark, (2) load only records newer than watermark, (3) append to target, (4) update watermark. Log row counts at each step!
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}

export function SemanticModelsQuiz() {
  return (
    <div className="section-content">
      <div className="card">
        <h3>Practice – Semantic Models</h3>
        <ul className="card-list">
          <li className="quiz-item" tabIndex={0}>
            What's the fastest way to detect a wrong grain in a fact table?
            <div className="answer-reveal">
              <strong>Answer:</strong> Run <code>SELECT COUNT(*), COUNT(DISTINCT primary_key) FROM fact_table</code>. If these don't match, you have duplicate keys. Also check if totals explode after joining — that signals grain mismatch.
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            Your Power BI report shows $10M in sales but the SQL query shows $8M. What are three things to check?
            <div className="answer-reveal">
              <strong>Answer:</strong> (1) Hidden filters in visuals or pages. (2) Relationships causing row multiplication (check cardinality). (3) "Blank" dimension rows from NULL foreign keys being counted differently. Compare row counts at each step.
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            Why is "bi-directional" cross-filtering usually a bad idea?
            <div className="answer-reveal">
              <strong>Answer:</strong> Bi-directional filtering creates ambiguous filter paths, can cause circular dependencies, and makes the model unpredictable. Stick to single-direction (Dimension → Fact) unless you have a very specific reason.
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            Where should DAX measures be defined — in Power BI Desktop or in the semantic model?
            <div className="answer-reveal">
              <strong>Answer:</strong> In the semantic model! This ensures all reports use the same measure definitions. "Total Sales" should mean exactly the same thing everywhere. Measures in individual reports create inconsistency.
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            What's the first thing to check if your time intelligence measures (YTD, same period last year) return wrong values?
            <div className="answer-reveal">
              <strong>Answer:</strong> Verify your date table is marked as a date table and has no gaps. The date table must have one row per day, be continuous, and be properly related to your fact table. Missing dates break time intelligence.
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}
