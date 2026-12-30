// The sample gaps. [key, skill, postings that asked for it (of 20), how well you know it, starter deck or none]
export const GAPS = [
  ['sql', 'SQL', 14, 1, 'SQL'], ['docker', 'Docker', 10, 0, 'Cloud and Containers'], ['python', 'Python', 16, 3, 'Python'],
  ['dsa', 'Data structures and algorithms', 15, 2, 'Data Structures and Algorithms'], ['system', 'System design', 12, 1, 'System Design'],
  ['git', 'Git', 9, 3, 'Git'], ['linux', 'Linux and networking', 8, 2, 'Linux and Networking'], ['llm', 'LLMs and RAG', 7, 0, 'LLM and RAG Basics'],
  ['react', 'React', 13, 2], ['typescript', 'TypeScript', 11, 2], ['rest', 'REST API design', 10, 1], ['graphql', 'GraphQL', 4, 0],
  ['node', 'Node.js', 8, 2], ['a11y', 'Web accessibility', 5, 1], ['java', 'Java and Spring Boot', 9, 1], ['go', 'Go', 6, 0],
  ['kubernetes', 'Kubernetes', 12, 1], ['terraform', 'Terraform', 7, 0], ['cicd', 'CI/CD pipelines', 10, 2], ['observability', 'Observability', 6, 1],
  ['redis', 'Caching with Redis', 5, 1], ['kafka', 'Kafka and event streaming', 6, 0], ['security', 'Web security (OWASP)', 7, 1], ['http', 'HTTP and TLS', 5, 2],
  ['spark', 'Apache Spark', 6, 0], ['stats', 'Statistics and A/B tests', 8, 1], ['ml', 'Machine learning basics', 9, 1], ['airflow', 'Data pipeline orchestration', 5, 1],
  ['testing', 'Automated testing', 11, 2], ['behavioural', 'Behavioural interviews', 14, 2],
];

// Ratings in the last four weeks, beyond the SQL ones. [card key, card number, days ago, rating]
export const RATED = [
  ['docker', 0, 1, 'Good'], ['docker', 1, 3, 'Again'], ['docker', 2, 6, 'Hard'], ['python', 0, 2, 'Easy'], ['python', 1, 2, 'Good'], ['python', 2, 9, 'Good'],
  ['dsa', 0, 1, 'Good'], ['dsa', 1, 4, 'Hard'], ['dsa', 2, 4, 'Again'], ['dsa', 0, 12, 'Good'], ['system', 0, 2, 'Again'], ['system', 1, 5, 'Hard'],
  ['system', 2, 5, 'Good'], ['git', 0, 3, 'Easy'], ['git', 1, 3, 'Easy'], ['git', 2, 10, 'Good'], ['linux', 0, 6, 'Good'], ['linux', 1, 6, 'Again'],
  ['llm', 0, 1, 'Again'], ['llm', 1, 1, 'Hard'], ['llm', 2, 2, 'Good'], ['react', 0, 2, 'Good'], ['react', 1, 7, 'Good'], ['typescript', 0, 3, 'Hard'],
  ['typescript', 1, 3, 'Good'], ['rest', 0, 4, 'Good'], ['rest', 1, 4, 'Again'], ['node', 0, 8, 'Easy'], ['java', 0, 5, 'Hard'], ['java', 1, 14, 'Good'],
  ['kubernetes', 0, 1, 'Again'], ['kubernetes', 1, 2, 'Hard'], ['kubernetes', 0, 9, 'Again'], ['terraform', 0, 6, 'Good'], ['cicd', 0, 3, 'Easy'],
  ['observability', 0, 11, 'Good'], ['kafka', 0, 2, 'Again'], ['security', 0, 5, 'Good'], ['security', 1, 18, 'Hard'], ['stats', 0, 2, 'Good'],
  ['stats', 1, 2, 'Again'], ['ml', 0, 7, 'Good'], ['testing', 0, 4, 'Good'], ['behavioural', 0, 1, 'Good'], ['behavioural', 1, 22, 'Easy'],
];
