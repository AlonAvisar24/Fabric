export function PySparkReadQuiz() {
  return (
    <div className="section-content">
      <div className="card">
        <h3>Practice – Read table</h3>
        <ul className="card-list">
          <li className="quiz-item" tabIndex={0}>
            You run <code>spark.read.table("prod_lake.dbo.Users")</code> and later your join
            duplicates rows. What are the first 2 checks you should run on <code>Users</code> before
            joining?
            <div className="answer-reveal">
              <strong>Answer:</strong> (1) Check uniqueness of join key (e.g.,{" "}
              <code>groupBy(UserID).count().filter(count &gt; 1)</code>), and (2) confirm the key
              type matches the other table (<code>printSchema()</code> / cast).
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            AI gives you code with no imports. Which single import is the most common minimal start
            for DataFrame logic?
            <div className="answer-reveal">
              <strong>Answer:</strong> <code>from pyspark.sql import functions as F</code>
            </div>
          </li>
          <li className="quiz-item" tabIndex={0}>
            What does "lazy execution" mean in practice? Name 2 actions that trigger execution.
            <div className="answer-reveal">
              <strong>Answer:</strong> Transformations build a plan but don't run until an action.
              Actions include <code>count()</code>, <code>show()</code>, <code>collect()</code>, and
              any <code>write</code>.
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}
