// Hand-written sample cards for data, ML and interview gaps. key: [[front, back]...]
export const DATA_CARDS = {
  spark: [
    ['Transformation or action?', 'Transformations such as `filter` are lazy; actions such as `count` run the job.'],
    ['What causes a shuffle?', 'Wide operations such as `groupBy` and `join`, which move rows between partitions.'],
    ['When do you broadcast a join?', 'When one side is small enough to copy to every executor, which avoids a shuffle.'],
    ['What is data skew?', 'A few keys hold most rows, so a few tasks run far longer. Salt the keys or split the hot ones.'],
  ],
  stats: [
    ['What does a p-value of 0.03 mean?', 'If there were no real effect, data this extreme would turn up about 3% of the time.'],
    ['Why fix the sample size before an A/B test?', 'Peeking and stopping when it looks good inflates false positives.'],
    ['Mean or median for salaries?', 'Median. A few very high values pull the mean up.'],
    ['What is statistical power?', 'The chance the test detects an effect of a given size when it is really there. 80% is common.'],
  ],
  ml: [
    ['What is overfitting?', 'The model learns noise in the training data and does worse on new data.'],
    ['Precision or recall for fraud alerts?', 'Recall, if a missed fraud costs more than a false alarm; then tune precision so analysts are not flooded.'],
    ['Why keep a separate test set?', 'To measure performance on data the model and your tuning never saw.'],
    ['What is data leakage?', 'Training on information that will not be there at prediction time, such as a future column.'],
  ],
  airflow: [
    ['What is a DAG in Airflow?', 'A set of tasks and their dependencies, with no cycles, run on a schedule.'],
    ['Why make tasks idempotent?', 'So a retry or a backfill gives the same result instead of duplicate rows.'],
    ['What is a backfill?', 'Running a pipeline for past dates, for example after fixing a bug.'],
    ['Where should heavy processing run?', 'In the warehouse or a compute job the task triggers, not on the scheduler workers.'],
  ],
  testing: [
    ['Unit, integration or end-to-end?', 'Unit tests one piece fast; integration tests pieces together; end-to-end drives the real app like a user.'],
    ['What makes a test flaky?', 'Timing, shared state, network calls or random data. Fix the cause rather than retrying.'],
    ['Mock or fake?', 'A mock checks how it was called; a fake is a working lightweight version, such as an in-memory database.'],
    ['What does 100% coverage not prove?', 'That the assertions are right. Lines can run without being checked.'],
  ],
  behavioural: [
    ['What does STAR stand for?', 'Situation, Task, Action, Result. Spend most of the time on Action and Result.'],
    ['How do you answer “Tell me about a failure”?', 'Pick a real one, own your part, and end with what you changed afterwards.'],
    ['How long should a story take?', 'About two minutes. Lead with the result if the interviewer seems short of time.'],
  ],
};
