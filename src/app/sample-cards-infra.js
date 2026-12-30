// Hand-written sample cards for infrastructure and security gaps. key: [[front, back]...]
export const INFRA_CARDS = {
  kubernetes: [
    ['Pod, Deployment or Service?', 'A Pod runs containers; a Deployment keeps a number of Pods running; a Service gives them one stable address.'],
    ['Readiness or liveness probe?', 'Readiness decides if a Pod gets traffic; liveness decides if it is restarted.'],
    ['What does `CrashLoopBackOff` mean?', 'The container keeps exiting and Kubernetes waits longer before each restart. Check `kubectl logs --previous`.'],
    ['Requests or limits?', 'Requests are what the scheduler reserves; limits are the most a container may use before it is throttled or killed.'],
  ],
  terraform: [
    ['What is Terraform state for?', 'It maps your code to the real resources, so Terraform knows what to create, change or destroy.'],
    ['Why keep state in a remote backend with locking?', 'So a team shares one copy and two applies cannot run at once.'],
    ['What does `terraform plan` show?', 'The changes it would make, without making them.'],
    ['When do you write a module?', 'When the same group of resources repeats, such as one network per environment.'],
  ],
  cicd: [
    ['Continuous delivery or continuous deployment?', 'Delivery: every change is ready to release with one click. Deployment: every green change goes out by itself.'],
    ['Why make the build reproducible?', 'So the artefact you tested is exactly the one you ship. Pin versions and build once.'],
    ['What is a canary release?', 'Sending a small share of traffic to the new version first, and rolling back if its metrics get worse.'],
    ['Where should secrets live in a pipeline?', 'In the CI secret store or a vault, injected at run time. Never in the repository.'],
  ],
  observability: [
    ['Logs, metrics or traces?', 'Logs tell what happened, metrics show how much and how often, traces follow one request across services.'],
    ['What are the four golden signals?', 'Latency, traffic, errors and saturation.'],
    ['Why alert on symptoms, not causes?', 'People care that checkout is slow, not that one CPU is busy. Fewer, more useful pages.'],
    ['What is an SLO?', 'A target for a service level, such as 99.9% of requests under 300 ms over 30 days.'],
  ],
  redis: [
    ['Cache-aside in one line?', 'Read the cache; on a miss, read the database and write the result into the cache with a TTL.'],
    ['What is a cache stampede?', 'Many requests miss the same expired key at once and all hit the database. Use a lock or early refresh.'],
    ['Which Redis type for a leaderboard?', 'A sorted set: `ZADD` to score, `ZREVRANGE` for the top.'],
    ['What happens when Redis runs out of memory?', 'It follows its eviction policy, such as `allkeys-lru`, or refuses writes if the policy is `noeviction`.'],
  ],
  kafka: [
    ['What decides the order of messages in Kafka?', 'Order holds only within one partition. Messages with the same key go to the same partition.'],
    ['What is a consumer group?', 'Consumers sharing the work of a topic; each partition is read by one consumer in the group.'],
    ['At-least-once delivery means you need what?', 'Idempotent consumers, because a message can arrive twice.'],
    ['Why does retention matter?', 'Kafka keeps messages for a set time or size, so a new consumer can replay history within it.'],
  ],
  security: [
    ['How do you prevent SQL injection?', 'Use parameterised queries. Never build SQL by joining strings with user input.'],
    ['What is XSS?', 'Running an attacker’s script in another user’s page. Escape output and set a Content Security Policy.'],
    ['What does CSRF exploit?', 'The browser sending cookies with a forged request. Use SameSite cookies and CSRF tokens.'],
    ['How should passwords be stored?', 'Hashed with a slow, salted algorithm such as bcrypt, scrypt or Argon2.'],
  ],
  http: [
    ['What does TLS give you?', 'Encryption, integrity, and proof of the server’s identity through its certificate.'],
    ['What changed in HTTP/2?', 'Many requests share one connection, with binary framing and header compression.'],
    ['What does `Cache-Control: no-store` mean?', 'Do not keep any copy of the response.'],
    ['What is CORS?', 'Browser rules for which other origins may read your responses, set by `Access-Control-Allow-*` headers.'],
  ],
};
