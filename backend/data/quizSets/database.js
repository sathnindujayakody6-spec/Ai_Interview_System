module.exports = [
  // Set 3 (21-30)
  {
    topic: 'Database',
    question: 'What is the difference between `WHERE` and `HAVING` in a SQL `SELECT` query?',
    options: [
      'WHERE filters individual rows before grouping, whereas HAVING filters aggregated groups after GROUP BY',
      'HAVING filters rows before joins occur',
      'WHERE can filter aggregate functions like SUM(amount) > 100',
      'There is no difference; HAVING is just an alias for WHERE'
    ],
    correctAnswer: 'WHERE filters individual rows before grouping, whereas HAVING filters aggregated groups after GROUP BY',
    explanation: 'Filter as many rows as possible in WHERE first so GROUP BY processes fewer rows.'
  },
  {
    topic: 'Database',
    question: 'Which SQL aggregate function counts ONLY non-NULL values in a specific column `email`?',
    options: ['COUNT(email)', 'COUNT(*)', 'SUM(email)', 'TOTAL(email)'],
    correctAnswer: 'COUNT(email)',
    explanation: 'COUNT(*) counts every row including NULLs, whereas COUNT(col) skips NULL values in that column.'
  },
  {
    topic: 'Database',
    question: 'What is the difference between `UNION` and `UNION ALL` in SQL?',
    options: [
      'UNION removes duplicate rows (requiring a sort/hash pass), whereas UNION ALL preserves all rows directly and is faster',
      'UNION ALL removes duplicates and UNION keeps them',
      'UNION joins columns horizontally like INNER JOIN',
      'UNION ALL only works on integer columns'
    ],
    correctAnswer: 'UNION removes duplicate rows (requiring a sort/hash pass), whereas UNION ALL preserves all rows directly and is faster',
    explanation: 'Prefer UNION ALL whenever duplicates are impossible or acceptable to avoid deduplication overhead.'
  },
  {
    topic: 'Database',
    question: 'In many-to-many relational modeling (e.g. Students and Courses), what table sits between them holding both foreign keys together?',
    options: [
      'A junction (bridge/associative) table with a composite primary key across both foreign keys',
      'A materialized log trigger',
      'A full outer join view',
      'A denormalized BLOB column'
    ],
    correctAnswer: 'A junction (bridge/associative) table with a composite primary key across both foreign keys',
    explanation: 'Associative junction tables (like enrollments(student_id, course_id)) decompose M:N links into two 1:N relationships.'
  },
  {
    topic: 'Database',
    question: 'What does `ON DELETE CASCADE` on a Foreign Key constraint instruct the database to do when a parent row is deleted?',
    options: [
      'Automatically delete all matching child rows referencing that parent row',
      'Reject the parent deletion with a constraint error',
      'Set the child foreign key column to NULL',
      'Move the child rows into an archive table'
    ],
    correctAnswer: 'Automatically delete all matching child rows referencing that parent row',
    explanation: 'ON DELETE CASCADE maintains referential integrity by removing dependent child records automatically.'
  },
  {
    topic: 'Database',
    question: 'What is Third Normal Form (3NF) in relational schema normalization?',
    options: [
      'The table is in 2NF and has no transitive dependencies (every non-key attribute depends ONLY on the primary key, not another non-key column)',
      'All data is stored in a single flat denormalized table',
      'Every column allows comma-separated lists of values',
      'Every table must contain at least 3 indexes'
    ],
    correctAnswer: 'The table is in 2NF and has no transitive dependencies (every non-key attribute depends ONLY on the primary key, not another non-key column)',
    explanation: '3NF eliminates update, insert, and delete anomalies caused by transitive non-key dependencies.'
  },
  {
    topic: 'Database',
    question: 'What is a "Phantom Read" in SQL transaction isolation levels?',
    options: [
      'Re-executing a range query inside the same transaction sees newly inserted or deleted rows committed by another concurrent transaction',
      'Reading uncommitted dirty bytes from a crashed disk',
      'A query returning NULL instead of 0',
      'Reading stale cached values from browser localStorage'
    ],
    correctAnswer: 'Re-executing a range query inside the same transaction sees newly inserted or deleted rows committed by another concurrent transaction',
    explanation: 'SERIALIZABLE isolation (or predicate/range locks) prevents phantom reads.'
  },
  {
    topic: 'Database',
    question: 'Which SQL isolation level guarantees transactions behave as if executed strictly one after another with zero concurrency anomalies?',
    options: ['SERIALIZABLE', 'READ UNCOMMITTED', 'READ COMMITTED', 'REPEATABLE READ'],
    correctAnswer: 'SERIALIZABLE',
    explanation: 'SERIALIZABLE prevents dirty reads, non-repeatable reads, and phantom reads at higher locking/conflict cost.'
  },
  {
    topic: 'Database',
    question: 'What is a "Covering Index" in SQL performance tuning?',
    options: [
      'An index that includes all columns needed by a query so the database answers the query directly from the index without touching the main table heap (Index-Only Scan)',
      'An index placed on every single column separately',
      'A backup copy of the table stored on SSD',
      'A hash index used exclusively for primary keys'
    ],
    correctAnswer: 'An index that includes all columns needed by a query so the database answers the query directly from the index without touching the main table heap (Index-Only Scan)',
    explanation: 'Covering indexes (via composite keys or INCLUDE columns) eliminate random table page lookups.'
  },
  {
    topic: 'Database',
    question: 'In a multi-column B-Tree index on `(last_name, first_name)`, why can `WHERE last_name = "Silva"` use the index while `WHERE first_name = "Nimal"` usually cannot?',
    options: [
      'B-Tree composite indexes follow the leftmost prefix rule: rows are sorted primarily by last_name, then by first_name within each last_name',
      'SQL forbids querying the second column in WHERE clauses',
      'B-Tree indexes only index string lengths',
      'first_name is automatically hashed instead of indexed'
    ],
    correctAnswer: 'B-Tree composite indexes follow the leftmost prefix rule: rows are sorted primarily by last_name, then by first_name within each last_name',
    explanation: 'Without fixing the leading column (last_name), matching first_name values are scattered across the tree.'
  },

  // Set 4 (31-40)
  {
    topic: 'Database',
    question: 'What does a SQL Window Function (`ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC)`) do differently from `GROUP BY`?',
    options: [
      'Computes rankings or running aggregates across related rows while preserving every individual input row instead of collapsing groups',
      'Deletes duplicate rows from the underlying table',
      'Requires creating a permanent temporary table first',
      'Only works inside MongoDB aggregation pipelines'
    ],
    correctAnswer: 'Computes rankings or running aggregates across related rows while preserving every individual input row instead of collapsing groups',
    explanation: 'Window functions keep row-level detail while adding partition-aware ranks, lags, or running totals.'
  },
  {
    topic: 'Database',
    question: 'What is the difference between `RANK()` and `DENSE_RANK()` when two rows tie for 1st place?',
    options: [
      'RANK() assigns 1, 1, 3 (skipping 2), whereas DENSE_RANK() assigns 1, 1, 2 (no gap)',
      'DENSE_RANK() assigns unique sequential numbers 1, 2, 3 even on ties',
      'RANK() throws an error on duplicate values',
      'There is no difference when ORDER BY is present'
    ],
    correctAnswer: 'RANK() assigns 1, 1, 3 (skipping 2), whereas DENSE_RANK() assigns 1, 1, 2 (no gap)',
    explanation: 'ROW_NUMBER() assigns 1, 2, 3; RANK() leaves gaps after ties; DENSE_RANK() leaves no gaps.'
  },
  {
    topic: 'Database',
    question: 'What is a CTE (`WITH active_users AS (...)`) in SQL?',
    options: [
      'A Common Table Expression: a named temporary result set scoped to a single SQL statement that improves readability and enables recursive queries',
      'A permanent materialized view stored on disk',
      'A stored procedure trigger',
      'A database encryption key'
    ],
    correctAnswer: 'A Common Table Expression: a named temporary result set scoped to a single SQL statement that improves readability and enables recursive queries',
    explanation: 'CTEs break complex multi-step queries into readable named blocks and support WITH RECURSIVE trees/graphs.'
  },
  {
    topic: 'Database',
    question: 'Why does keyset (cursor-based) pagination (`WHERE id > last_seen_id ORDER BY id LIMIT 20`) outperform large `OFFSET 100000 LIMIT 20`?',
    options: [
      'OFFSET forces the database to scan and discard 100,000 rows first, whereas keyset pagination jumps straight to the next page via an index seek',
      'OFFSET returns duplicate random rows from different tables',
      'Keyset pagination caches every table row in browser cookies',
      'OFFSET only works on tables without primary keys'
    ],
    correctAnswer: 'OFFSET forces the database to scan and discard 100,000 rows first, whereas keyset pagination jumps straight to the next page via an index seek',
    explanation: 'Keyset pagination keeps page fetches O(log N) regardless of how deep the user paginates.'
  },
  {
    topic: 'Database',
    question: 'What is "Optimistic Locking" in concurrent database updates?',
    options: [
      'Reads a row version/timestamp without holding a DB lock, and updates with `WHERE id = ? AND version = ?`, failing/retrying if another writer bumped version first',
      'Locks the entire database table before every SELECT',
      'Disables ACID transactions completely',
      'Assumes no concurrent requests can ever arrive'
    ],
    correctAnswer: 'Reads a row version/timestamp without holding a DB lock, and updates with `WHERE id = ? AND version = ?`, failing/retrying if another writer bumped version first',
    explanation: 'Optimistic concurrency avoids long-held lock contention while preventing lost updates.'
  },
  {
    topic: 'Database',
    question: 'When is "Pessimistic Locking" (`SELECT ... FOR UPDATE`) appropriate in a relational database?',
    options: [
      'High-contention workflows like deducting inventory or bank balances where conflicting concurrent updates would otherwise cause frequent retries',
      'Read-only public blog article queries',
      'Bulk importing static lookup CSV files',
      'Querying analytics dashboards over historical logs'
    ],
    correctAnswer: 'High-contention workflows like deducting inventory or bank balances where conflicting concurrent updates would otherwise cause frequent retries',
    explanation: 'SELECT ... FOR UPDATE locks selected rows until the transaction commits or rolls back.'
  },
  {
    topic: 'Database',
    question: 'What does Write-Ahead Logging (WAL) ensure in PostgreSQL, SQLite, and MySQL InnoDB?',
    options: [
      'Every modification is written sequentially to an append-only durable log before data pages are updated, enabling crash recovery and replication',
      'Queries are logged as plain CSV files for admins',
      'Old rows are automatically deleted after 24 hours',
      'Indexes are rebuilt from scratch on every INSERT'
    ],
    correctAnswer: 'Every modification is written sequentially to an append-only durable log before data pages are updated, enabling crash recovery and replication',
    explanation: 'WAL provides Durability (D in ACID) while avoiding random disk I/O on every commit.'
  },
  {
    topic: 'Database',
    question: 'In MongoDB, when should you embed subdocuments inside a parent document versus referencing another collection by ObjectId?',
    options: [
      'Embed tightly coupled 1-to-few bounded data accessed together (e.g. address); reference unbounded or independently shared 1-to-many/many-to-many data',
      'Always embed unbounded millions of comments inside a single document',
      'Never use embedding in MongoDB; normalize everything into 10 collections',
      'Reference every single string field in a separate collection'
    ],
    correctAnswer: 'Embed tightly coupled 1-to-few bounded data accessed together (e.g. address); reference unbounded or independently shared 1-to-many/many-to-many data',
    explanation: 'Unbounded embedding risks hitting the 16MB BSON document limit and heavy document rewrites.'
  },
  {
    topic: 'Database',
    question: 'What is the difference between a standard SQL View and a Materialized View?',
    options: [
      'A standard View runs its underlying query dynamically on every read, whereas a Materialized View stores the precomputed result on disk and is refreshed periodically',
      'A Materialized View cannot contain JOINs or aggregations',
      'A standard View physically duplicates table rows on SSD',
      'Both behave identically in storage and latency'
    ],
    correctAnswer: 'A standard View runs its underlying query dynamically on every read, whereas a Materialized View stores the precomputed result on disk and is refreshed periodically',
    explanation: 'Materialized Views speed up heavy reporting dashboards in exchange for slightly stale data between refreshes.'
  },
  {
    topic: 'Database',
    question: 'What does `COALESCE(nickname, first_name, "Guest")` return in SQL?',
    options: [
      'The first non-NULL expression in the argument list',
      'All non-NULL strings concatenated together',
      'NULL if any argument is NULL',
      'The count of non-NULL columns'
    ],
    correctAnswer: 'The first non-NULL expression in the argument list',
    explanation: 'COALESCE evaluates arguments left-to-right and returns the first non-NULL value.'
  },

  // Set 5 (41-50)
  {
    topic: 'Database',
    question: 'Why is `LIKE "%search%"` (with a leading wildcard `%`) slow on a standard B-Tree index?',
    options: [
      'A leading wildcard prevents prefix ordering lookup in a B-Tree, forcing a full scan unless a trigram/full-text index is used',
      'SQL forbids `%` inside LIKE expressions',
      'B-Tree indexes only store numeric columns',
      'The query planner automatically converts LIKE into an INNER JOIN'
    ],
    correctAnswer: 'A leading wildcard prevents prefix ordering lookup in a B-Tree, forcing a full scan unless a trigram/full-text index is used',
    explanation: 'B-Tree can optimize prefix matches `LIKE "search%"`, while substring matches need GIN trigram or full-text indexes.'
  },
  {
    topic: 'Database',
    question: 'What is a "Database Connection Pool" and why do backend servers use one?',
    options: [
      'Reuses a bounded pool of pre-opened persistent DB connections across requests instead of paying TCP/TLS/auth handshake overhead on every query',
      'Combines multiple separate SQL databases into one table',
      'Caches every SELECT result inside browser memory',
      'Automatically scales database disk size'
    ],
    correctAnswer: 'Reuses a bounded pool of pre-opened persistent DB connections across requests instead of paying TCP/TLS/auth handshake overhead on every query',
    explanation: 'Connection pooling cuts per-request latency and protects the DB server from connection exhaustion.'
  },
  {
    topic: 'Database',
    question: 'What is "Denormalization", and when is it intentionally applied?',
    options: [
      'Intentionally duplicating selected columns or precomputed summaries to eliminate expensive runtime JOINs on read-heavy workloads',
      'Deleting all primary keys and foreign keys from a schema',
      'Converting SQL tables into plain text log files',
      'Running DROP INDEX across all tables'
    ],
    correctAnswer: 'Intentionally duplicating selected columns or precomputed summaries to eliminate expensive runtime JOINs on read-heavy workloads',
    explanation: 'Denormalization trades extra write complexity and storage for faster read queries.'
  },
  {
    topic: 'Database',
    question: 'What does the CAP theorem state for a distributed data store during a network partition (P)?',
    options: [
      'The system must trade off between strict Consistency (every read sees the latest write) and high Availability (every non-failing node responds)',
      'A database can guarantee Consistency, Availability, and Partition tolerance simultaneously at 100%',
      'Partitions only happen in single-node SQLite databases',
      'Consistency means ACID foreign keys exclusively'
    ],
    correctAnswer: 'The system must trade off between strict Consistency (every read sees the latest write) and high Availability (every non-failing node responds)',
    explanation: 'Because network partitions are unavoidable in distributed systems, stores choose CP or AP behavior under partitions.'
  },
  {
    topic: 'Database',
    question: 'What is "Replication Lag" in a Primary-Replica (Read Replica) database architecture?',
    options: [
      'The brief delay between a write committing on the primary node and propagating asynchronously to read replicas, causing brief stale reads',
      'The time required to run a SQL syntax check',
      'Disk fragmentation inside a B-Tree leaf node',
      'Slow DNS resolution on the client laptop'
    ],
    correctAnswer: 'The brief delay between a write committing on the primary node and propagating asynchronously to read replicas, causing brief stale reads',
    explanation: 'Read-your-own-writes consistency often routes immediate post-write reads to the primary node.'
  },
  {
    topic: 'Database',
    question: 'Which SQL constraint prevents inserting a negative product price (`price >= 0`) directly at the database level?',
    options: ['CHECK (price >= 0)', 'UNIQUE (price)', 'FOREIGN KEY (price)', 'DEFAULT 0'],
    correctAnswer: 'CHECK (price >= 0)',
    explanation: 'CHECK constraints enforce domain invariants on column values regardless of which app/script writes data.'
  },
  {
    topic: 'Database',
    question: 'What is a "Surrogate Key" versus a "Natural Key"?',
    options: [
      'A surrogate key is a system-generated meaningless identifier (e.g. auto-increment ID or UUID), whereas a natural key comes from real-world domain data (e.g. SSN or ISBN)',
      'A natural key is always a random UUIDv4',
      'A surrogate key cannot be used as a primary key',
      'Natural keys never change in business reality'
    ],
    correctAnswer: 'A surrogate key is a system-generated meaningless identifier (e.g. auto-increment ID or UUID), whereas a natural key comes from real-world domain data (e.g. SSN or ISBN)',
    explanation: 'Surrogate keys insulate foreign key relationships if domain attributes like email addresses change.'
  },
  {
    topic: 'Database',
    question: 'What happens in SQL if you compare `NULL = NULL` in a `WHERE` clause?',
    options: [
      'It evaluates to UNKNOWN (falsy), so you must use `IS NULL` or `IS NOT NULL` instead',
      'It evaluates to TRUE',
      'It throws a syntax error',
      'It treats NULL as equal to 0'
    ],
    correctAnswer: 'It evaluates to UNKNOWN (falsy), so you must use `IS NULL` or `IS NOT NULL` instead',
    explanation: 'SQL uses three-valued logic (TRUE, FALSE, UNKNOWN); always test nullness with IS NULL.'
  },
  {
    topic: 'Database',
    question: 'What is a `CROSS JOIN` in SQL?',
    options: [
      'Produces the Cartesian product pairing every row of Table A with every row of Table B (M × N rows)',
      'Returns only rows with matching IDs in both tables',
      'Returns rows missing from both tables',
      'Joins a table strictly to itself on primary key'
    ],
    correctAnswer: 'Produces the Cartesian product pairing every row of Table A with every row of Table B (M × N rows)',
    explanation: 'CROSS JOIN pairs every combination of rows (useful for generating calendars/matrices, dangerous accidentally on huge tables).'
  },
  {
    topic: 'Database',
    question: 'How does an `UPSERT` (`INSERT ... ON CONFLICT DO UPDATE` in PostgreSQL or `ON DUPLICATE KEY UPDATE` in MySQL) help backend APIs?',
    options: [
      'Atomically inserts a new row or updates the existing row if a unique/primary key conflict occurs, avoiding race conditions between separate SELECT and INSERT',
      'Deletes all duplicate rows from the database',
      'Upgrades the database server version automatically',
      'Bypasses foreign key constraints'
    ],
    correctAnswer: 'Atomically inserts a new row or updates the existing row if a unique/primary key conflict occurs, avoiding race conditions between separate SELECT and INSERT',
    explanation: 'Atomic upserts make idempotent writes safe under concurrent requests.'
  },

  // Set 6 (51-60)
  {
    topic: 'Database',
    question: 'What is the difference between a Clustered Index and a Non-Clustered (Secondary) Index?',
    options: [
      'A clustered index defines the physical sort order of the table data rows themselves (one per table), whereas a non-clustered index is a separate structure pointing back to rows',
      'A table can have 10 separate clustered indexes',
      'Non-clustered indexes store data rows physically sorted by every indexed column',
      'Clustered indexes cannot be created on primary keys'
    ],
    correctAnswer: 'A clustered index defines the physical sort order of the table data rows themselves (one per table), whereas a non-clustered index is a separate structure pointing back to rows',
    explanation: 'In MySQL InnoDB, the primary key is the clustered index; secondary indexes store PK pointers.'
  },
  {
    topic: 'Database',
    question: 'What does `JSONB` in PostgreSQL offer compared to plain `JSON` text storage?',
    options: [
      'Stores JSON in a decomposed binary format supporting GIN indexing and faster querying without re-parsing text on every read',
      'Compresses images inside SQL columns',
      'Disables schema validation on relational columns',
      'Only allows flat key-value strings without arrays'
    ],
    correctAnswer: 'Stores JSON in a decomposed binary format supporting GIN indexing and faster querying without re-parsing text on every read',
    explanation: 'JSONB is slightly slower to write on insert but dramatically faster to query and index.'
  },
  {
    topic: 'Database',
    question: 'What is an "MVCC" (Multi-Version Concurrency Control) engine (used in PostgreSQL and InnoDB)?',
    options: [
      'Maintains multiple row versions/snapshots so readers do not block writers and writers do not block readers',
      'Stores database backups across 5 cloud vendors',
      'Compiles SQL queries into C++ binaries',
      'Allows only 1 user to query the database at a time'
    ],
    correctAnswer: 'Maintains multiple row versions/snapshots so readers do not block writers and writers do not block readers',
    explanation: 'MVCC gives each transaction a consistent snapshot without heavy read locks.'
  },
  {
    topic: 'Database',
    question: 'Why does PostgreSQL require periodic `VACUUM` (or `autovacuum`) under MVCC?',
    options: [
      'To reclaim dead tuple storage left behind by updated/deleted MVCC row versions and prevent transaction ID wraparound',
      'To delete old user accounts automatically',
      'To defragment client-side browser caches',
      'To compress table column names'
    ],
    correctAnswer: 'To reclaim dead tuple storage left behind by updated/deleted MVCC row versions and prevent transaction ID wraparound',
    explanation: 'Autovacuum cleans dead tuples so tables and indexes do not bloat indefinitely.'
  },
  {
    topic: 'Database',
    question: 'What is the purpose of a Redis in-memory store commonly paired with a relational database?',
    options: [
      'Provides sub-millisecond in-memory caching, rate-limiting counters, session storage, and pub/sub queues',
      'Replaces long-term ACID relational financial ledgers exclusively',
      'Stores multi-terabyte raw video archives cheaply on tape',
      'Compiles SQL schemas into React components'
    ],
    correctAnswer: 'Provides sub-millisecond in-memory caching, rate-limiting counters, session storage, and pub/sub queues',
    explanation: 'Redis offloads hot reads, TTL caches, and atomic counters from the primary relational database.'
  },
  {
    topic: 'Database',
    question: 'What is the "Cache-Aside" (Lazy Loading) caching pattern?',
    options: [
      'Application checks the cache first; on a cache miss, it queries the DB, populates the cache with a TTL, and returns the data',
      'The database pushes every write directly into browser localStorage',
      'Reads bypass the cache completely while writes go only to cache',
      'The cache permanently replaces the database without persistence'
    ],
    correctAnswer: 'Application checks the cache first; on a cache miss, it queries the DB, populates the cache with a TTL, and returns the data',
    explanation: 'Cache-aside is simple and resilient: only requested data gets cached, and cache failures degrade gracefully to DB.'
  },
  {
    topic: 'Database',
    question: 'What is a "Cache Stampede" (thundering herd) problem?',
    options: [
      'When a hot cached key expires and thousands of concurrent requests simultaneously miss the cache and hammer the database for the same query',
      'When Redis runs out of CPU cores because keys never expire',
      'When a browser refreshes CSS stylesheets twice',
      'When a SQL JOIN touches 2 tables'
    ],
    correctAnswer: 'When a hot cached key expires and thousands of concurrent requests simultaneously miss the cache and hammer the database for the same query',
    explanation: 'Mitigated via request coalescing (single-flight locks), jittered TTLs, or background refresh.'
  },
  {
    topic: 'Database',
    question: 'What is "OLTP" versus "OLAP" in database system design?',
    options: [
      'OLTP handles high-concurrency short transactional reads/writes (e.g. orders/payments); OLAP handles complex analytical aggregations over huge historical datasets',
      'OLAP handles mobile login requests while OLTP runs batch machine learning',
      'OLTP only uses NoSQL while OLAP only uses CSV files',
      'Both terms describe identical single-row lookup workloads'
    ],
    correctAnswer: 'OLTP handles high-concurrency short transactional reads/writes (e.g. orders/payments); OLAP handles complex analytical aggregations over huge historical datasets',
    explanation: 'OLTP typically uses row-oriented stores; OLAP systems (BigQuery, ClickHouse, Snowflake) often use columnar storage.'
  },
  {
    topic: 'Database',
    question: 'Why do Columnar (Column-Oriented) databases excel at analytical `SUM(revenue)` queries over 100-column tables?',
    options: [
      'They read only the specific `revenue` column blocks from disk with high compression instead of scanning all 100 columns per row',
      'They store every row as raw unindexed JSON strings',
      'They disable disk storage and keep all historical petabytes in CPU L1 cache',
      'They skip WHERE clause filtering automatically'
    ],
    correctAnswer: 'They read only the specific `revenue` column blocks from disk with high compression instead of scanning all 100 columns per row',
    explanation: 'Columnar storage dramatically cuts I/O and boosts SIMD vectorized aggregations for OLAP.'
  },
  {
    topic: 'Database',
    question: 'What does `EXISTS (SELECT 1 FROM orders WHERE orders.user_id = users.id)` often do faster than `IN (...)` on large subqueries?',
    options: [
      'Short-circuits immediately as soon as the first matching row is found (semi-join) and handles NULLs safely without NOT IN pitfalls',
      'Loads the entire orders table into memory first',
      'Automatically creates a permanent index on orders',
      'Converts NULLs into empty strings'
    ],
    correctAnswer: 'Short-circuits immediately as soon as the first matching row is found (semi-join) and handles NULLs safely without NOT IN pitfalls',
    explanation: 'Be especially careful with `NOT IN (subquery)` if the subquery can return NULL — `NOT EXISTS` avoids returning 0 rows!'
  },

  // Set 7 (61-70)
  {
    topic: 'Database',
    question: 'What happens in SQL if you execute `SELECT * FROM users WHERE id NOT IN (1, 2, NULL)`?',
    options: [
      'Returns zero rows, because `id != NULL` evaluates to UNKNOWN for every row',
      'Returns all users except 1 and 2',
      'Throws a fatal NullPointerException',
      'Returns only rows where id IS NULL'
    ],
    correctAnswer: 'Returns zero rows, because `id != NULL` evaluates to UNKNOWN for every row',
    explanation: 'Because `x NOT IN (..., NULL)` expands to `x <> 1 AND x <> 2 AND x <> NULL`, it is never TRUE; use NOT EXISTS instead.'
  },
  {
    topic: 'Database',
    question: 'What is a "Database Migration" tool (such as Flyway, Liquibase, or Prisma Migrate) used for?',
    options: [
      'Versioning, tracking, and applying incremental schema changes reproducibly across dev, staging, and production environments',
      'Transferring physical server racks between data centers',
      'Compressing database log files daily',
      'Generating random mock user passwords'
    ],
    correctAnswer: 'Versioning, tracking, and applying incremental schema changes reproducibly across dev, staging, and production environments',
    explanation: 'Versioned migrations keep team schemas synchronized and auditable without ad-hoc manual DDL edits.'
  },
  {
    topic: 'Database',
    question: 'What is a "Partial Index" in PostgreSQL (`CREATE INDEX ... ON orders(created_at) WHERE status = "pending"`)?',
    options: [
      'An index built only over rows matching a filter predicate, making the index much smaller and faster to maintain',
      'An index that hashes only the first 3 characters of a string',
      'A corrupted index that failed mid-build',
      'An index shared across 2 tables simultaneously'
    ],
    correctAnswer: 'An index built only over rows matching a filter predicate, making the index much smaller and faster to maintain',
    explanation: 'Partial indexes save disk/RAM and speed up writes when queries repeatedly target a small subset like active/pending rows.'
  },
  {
    topic: 'Database',
    question: 'How does `CREATE INDEX CONCURRENTLY` in PostgreSQL differ from a standard `CREATE INDEX`?',
    options: [
      'Builds the index without blocking concurrent writes (INSERT/UPDATE/DELETE) on the live production table',
      'Runs 10x faster by locking the entire table exclusively',
      'Creates two identical copies of the index',
      'Only works inside an explicit BEGIN...COMMIT transaction block'
    ],
    correctAnswer: 'Builds the index without blocking concurrent writes (INSERT/UPDATE/DELETE) on the live production table',
    explanation: 'Standard CREATE INDEX acquires a ShareLock blocking writes; CONCURRENTLY avoids production downtime.'
  },
  {
    topic: 'Database',
    question: 'What is a "Time-Series Database" (like TimescaleDB or InfluxDB) optimized for?',
    options: [
      'High-volume append-heavy timestamped metrics/events, time-bucket aggregations, and automatic retention partitioning',
      'Storing complex graph social network friendships exclusively',
      'Managing normalized HR employee profiles',
      'Rendering 3D browser graphics'
    ],
    correctAnswer: 'High-volume append-heavy timestamped metrics/events, time-bucket aggregations, and automatic retention partitioning',
    explanation: 'Time-series engines partition by time chunks and compress monotonic/metric series efficiently.'
  },
  {
    topic: 'Database',
    question: 'What is a "Graph Database" (like Neo4j) especially suited for compared to relational SQL tables?',
    options: [
      'Deep multi-hop relationship traversals such as social friend-of-friend graphs, fraud rings, and recommendation paths',
      'Storing large binary PDF invoices',
      'Simple flat key-value session lookup',
      'High-throughput accounting ledgers'
    ],
    correctAnswer: 'Deep multi-hop relationship traversals such as social friend-of-friend graphs, fraud rings, and recommendation paths',
    explanation: 'Index-free adjacency lets graph engines traverse multi-hop edges without expensive recursive JOINs.'
  },
  {
    topic: 'Database',
    question: 'What is "Vector Similarity Search" (e.g. pgvector, Pinecone) used for in modern AI applications?',
    options: [
      'Finding semantically similar embeddings (RAG documents, images, recommendations) using cosine similarity or Euclidean distance with ANN indexes like HNSW',
      'Sorting SQL varchar columns alphabetically',
      'Encrypting user passwords with bcrypt',
      'Normalizing relational 3NF tables'
    ],
    correctAnswer: 'Finding semantically similar embeddings (RAG documents, images, recommendations) using cosine similarity or Euclidean distance with ANN indexes like HNSW',
    explanation: 'Vector indexes (HNSW, IVFFlat) enable fast approximate nearest-neighbor retrieval over high-dimensional embeddings.'
  },
  {
    topic: 'Database',
    question: 'What is the difference between `CHAR(10)` and `VARCHAR(10)` in SQL?',
    options: [
      'CHAR(10) is fixed-length (padded to 10 characters), whereas VARCHAR(10) is variable-length storing only the actual string characters plus length overhead',
      'VARCHAR(10) always pads strings with trailing spaces',
      'CHAR(10) can store strings up to 10 megabytes',
      'VARCHAR(10) cannot be indexed'
    ],
    correctAnswer: 'CHAR(10) is fixed-length (padded to 10 characters), whereas VARCHAR(10) is variable-length storing only the actual string characters plus length overhead',
    explanation: 'CHAR suits fixed-width codes (like 2-letter ISO country codes), while VARCHAR suits variable-length text.'
  },
  {
    topic: 'Database',
    question: 'What happens if you run `UPDATE users SET role = "admin"` and accidentally omit the `WHERE` clause?',
    options: [
      'Every single row in the `users` table is updated to role = "admin"',
      'SQL rejects the statement as a syntax error',
      'Only the first row in the table is updated',
      'The database rolls back automatically'
    ],
    correctAnswer: 'Every single row in the `users` table is updated to role = "admin"',
    explanation: 'Always wrap risky manual DML updates in a transaction (`BEGIN; ... SELECT ...; COMMIT/ROLLBACK;`) and verify WHERE predicates.'
  },
  {
    topic: 'Database',
    question: 'What is a "Database Trigger", and why should triggers be used cautiously?',
    options: [
      'Code automatically executed by the DB on INSERT/UPDATE/DELETE events; overuse hides side effects, complicates debugging, and slows bulk writes',
      'A frontend button that submits a form',
      'A manual SQL backup command',
      'A type of primary key index'
    ],
    correctAnswer: 'Code automatically executed by the DB on INSERT/UPDATE/DELETE events; overuse hides side effects, complicates debugging, and slows bulk writes',
    explanation: 'Triggers are useful for strict audit logs/updated_at timestamps, while complex business workflows belong in app services.'
  },

  // Set 8 (71-80)
  {
    topic: 'Database',
    question: 'What does `SELECT DISTINCT ON (user_id) * FROM logins ORDER BY user_id, created_at DESC` achieve in PostgreSQL?',
    options: [
      'Returns the single most recent login row for each distinct user_id cleanly',
      'Counts total logins across all users',
      'Deletes older login rows from the table',
      'Groups all columns into a JSON array'
    ],
    correctAnswer: 'Returns the single most recent login row for each distinct user_id cleanly',
    explanation: 'DISTINCT ON keeps the first row of each group according to ORDER BY (similar to ROW_NUMBER() = 1).'
  },
  {
    topic: 'Database',
    question: 'What is "Consistent Hashing" used for in sharded distributed databases and caches?',
    options: [
      'Minimizes the number of keys that must be remapped/migrated when shard nodes are added or removed',
      'Hashes passwords consistently with no salt',
      'Ensures every shard stores identical copies of all rows',
      'Eliminates the need for primary keys'
    ],
    correctAnswer: 'Minimizes the number of keys that must be remapped/migrated when shard nodes are added or removed',
    explanation: 'Unlike naive `hash(key) % N`, consistent hashing only moves ~1/N keys when cluster size changes.'
  },
  {
    topic: 'Database',
    question: 'What is a "Cross-Shard Query" drawback in horizontally sharded databases?',
    options: [
      'Queries that cannot route by the shard key must scatter-gather across all shards, increasing tail latency and complicating distributed JOINs/transactions',
      'Single-row lookups by shard key become slower',
      'Shards cannot store more than 100 rows each',
      'Sharded databases forbid indexes'
    ],
    correctAnswer: 'Queries that cannot route by the shard key must scatter-gather across all shards, increasing tail latency and complicating distributed JOINs/transactions',
    explanation: 'Choosing a good shard key that matches primary access patterns avoids expensive scatter-gather queries.'
  },
  {
    topic: 'Database',
    question: 'What does `UUIDv7` offer over random `UUIDv4` when used as a B-Tree Primary Key in SQL databases?',
    options: [
      'UUIDv7 is time-ordered (lexicographically sortable by timestamp), preventing random B-Tree page splits and fragmentation on inserts',
      'UUIDv7 is only 4 bytes long',
      'UUIDv7 can be generated without a clock',
      'UUIDv4 is strictly monotonic by creation time'
    ],
    correctAnswer: 'UUIDv7 is time-ordered (lexicographically sortable by timestamp), preventing random B-Tree page splits and fragmentation on inserts',
    explanation: 'Random UUIDv4 keys scatter inserts across B-Tree pages, hurting cache locality and write IOPS; UUIDv7 stays append-friendly.'
  },
  {
    topic: 'Database',
    question: 'What is "Prepared Statement Caching" and why does it help high-throughput SQL workloads?',
    options: [
      'Reuses parsed and planned query execution structures across repeated parameterized queries, cutting CPU parsing overhead and preventing SQL injection',
      'Caches query result rows indefinitely on disk',
      'Compresses SQL table schemas',
      'Replaces database indexes'
    ],
    correctAnswer: 'Reuses parsed and planned query execution structures across repeated parameterized queries, cutting CPU parsing overhead and preventing SQL injection',
    explanation: 'Prepared statements separate SQL structure from parameters while amortizing parse/plan cost.'
  },
  {
    topic: 'Database',
    question: 'What is a "Soft Delete" (`deleted_at TIMESTAMP NULL`) pattern and its main indexing gotcha?',
    options: [
      'Marks rows deleted without physically removing them; queries and unique constraints must remember `WHERE deleted_at IS NULL` (often via partial unique indexes)',
      'Physically wipes disk sectors with zeros immediately',
      'Automatically shrinks database storage to zero',
      'Prevents foreign key tables from referencing the row'
    ],
    correctAnswer: 'Marks rows deleted without physically removing them; queries and unique constraints must remember `WHERE deleted_at IS NULL` (often via partial unique indexes)',
    explanation: 'Remembering `deleted_at IS NULL` in unique indexes lets re-registering users reuse an email after soft deletion.'
  },
  {
    topic: 'Database',
    question: 'What does `ROLLBACK TO SAVEPOINT sp1;` inside a SQL transaction do?',
    options: [
      'Undoes changes made after savepoint `sp1` while keeping earlier work in the open transaction intact',
      'Commits the entire transaction immediately',
      'Drops the database table',
      'Closes the client TCP socket'
    ],
    correctAnswer: 'Undoes changes made after savepoint `sp1` while keeping earlier work in the open transaction intact',
    explanation: 'Savepoints enable partial rollback inside multi-step transactions.'
  },
  {
    topic: 'Database',
    question: 'What is "Eventual Consistency" in distributed NoSQL systems?',
    options: [
      'If no new updates occur to an item, all replicas will eventually converge to the same latest value after asynchronous propagation',
      'Writes may be permanently lost half the time',
      'Every read always blocks until 100% of global data centers confirm',
      'Data is only consistent once a day at midnight'
    ],
    correctAnswer: 'If no new updates occur to an item, all replicas will eventually converge to the same latest value after asynchronous propagation',
    explanation: 'AP systems trade immediate linearizability for low latency and partition availability via eventual consistency.'
  },
  {
    topic: 'Database',
    question: 'In SQL, what is the difference between `INNER JOIN` and `SELF JOIN`?',
    options: [
      'A SELF JOIN is simply joining a table to itself (using two table aliases, e.g. employees and managers), typically via INNER or LEFT JOIN',
      'SELF JOIN is a separate SQL keyword required by ANSI SQL',
      'SELF JOIN only works on tables with 1 column',
      'INNER JOIN cannot join a table to itself'
    ],
    correctAnswer: 'A SELF JOIN is simply joining a table to itself (using two table aliases, e.g. employees and managers), typically via INNER or LEFT JOIN',
    explanation: 'Aliasing `employees e JOIN employees m ON e.manager_id = m.id` models hierarchical relations cleanly.'
  },
  {
    topic: 'Database',
    question: 'What does `SELECT ... LIMIT 10` without an `ORDER BY` clause guarantee in SQL?',
    options: [
      'Nothing about row order — the database engine may return any arbitrary 10 rows depending on physical scan or parallel plans',
      'Always returns the 10 most recently inserted rows',
      'Always returns rows sorted by primary key ascending',
      'Throws a syntax error in every SQL engine'
    ],
    correctAnswer: 'Nothing about row order — the database engine may return any arbitrary 10 rows depending on physical scan or parallel plans',
    explanation: 'Relational tables are unordered sets; always pair LIMIT/OFFSET with a deterministic ORDER BY.'
  },

  // Set 9 (81-90)
  {
    topic: 'Database',
    question: 'What is a "Deadlock" in a relational database, and how does the DB engine typically resolve it?',
    options: [
      'Two transactions wait on locks held by each other cyclically; the engine detects the cycle and aborts one victim transaction so the other can proceed',
      'The database server shuts down permanently until rebooted',
      'Both transactions commit partially',
      'Locks expire only after 24 hours'
    ],
    correctAnswer: 'Two transactions wait on locks held by each other cyclically; the engine detects the cycle and aborts one victim transaction so the other can proceed',
    explanation: 'Consistent lock acquisition order minimizes deadlocks, and apps should retry deadlock-victim errors idempotently.'
  },
  {
    topic: 'Database',
    question: 'What is "Cardinality" of a column in query optimization?',
    options: [
      'The number of distinct unique values in a column (high-cardinality like email/UUID indexes well; low-cardinality like boolean flags often do not)',
      'The maximum byte length of a string column',
      'The total number of tables in a schema',
      'The number of foreign keys pointing to a table'
    ],
    correctAnswer: 'The number of distinct unique values in a column (high-cardinality like email/UUID indexes well; low-cardinality like boolean flags often do not)',
    explanation: 'Query planners use cardinality and histogram statistics to choose index scans vs sequential scans.'
  },
  {
    topic: 'Database',
    question: 'What does `ANALYZE` (or updating table statistics) do in a relational database?',
    options: [
      'Collects data distribution histograms and row counts so the query optimizer picks efficient join orders and index plans',
      'Deletes unused rows automatically',
      'Encrypts sensitive columns',
      'Converts MyISAM tables to InnoDB'
    ],
    correctAnswer: 'Collects data distribution histograms and row counts so the query optimizer picks efficient join orders and index plans',
    explanation: 'Stale statistics after massive bulk loads can cause the optimizer to pick terrible execution plans.'
  },
  {
    topic: 'Database',
    question: 'What is the difference between a Hash Index and a B-Tree Index?',
    options: [
      'Hash indexes support fast O(1) exact equality (`=`) lookups only, whereas B-Tree indexes also support range queries (`<`, `>`, `BETWEEN`, `ORDER BY`)',
      'Hash indexes are ideal for `ORDER BY created_at DESC`',
      'B-Tree indexes cannot test equality (`=`)',
      'Hash indexes take up zero RAM or disk'
    ],
    correctAnswer: 'Hash indexes support fast O(1) exact equality (`=`) lookups only, whereas B-Tree indexes also support range queries (`<`, `>`, `BETWEEN`, `ORDER BY`)',
    explanation: 'B-Tree is the versatile default index type because it handles both equality and ordered ranges.'
  },
  {
    topic: 'Database',
    question: 'In MongoDB Aggregation Pipelines, what is the performance advantage of placing `$match` as early as possible before `$group` or `$lookup`?',
    options: [
      'Filters out unneeded documents immediately and can leverage collection indexes before expensive grouping or joining stages',
      'Forces MongoDB to skip all indexes',
      'Sorts output alphabetically automatically',
      'Converts documents into SQL tables'
    ],
    correctAnswer: 'Filters out unneeded documents immediately and can leverage collection indexes before expensive grouping or joining stages',
    explanation: 'Early $match and $project stages shrink pipeline memory and leverage indexes.'
  },
  {
    topic: 'Database',
    question: 'What does `ACID` Atomicity guarantee when transferring \$100 from Account A to Account B?',
    options: [
      'Either both the debit from A and credit to B succeed and commit together, or if anything fails, both roll back completely with no half-finished state',
      'The transfer executes across multiple CPU threads simultaneously',
      'No other user can ever read Account A again',
      'The balance is cached in Redis forever'
    ],
    correctAnswer: 'Either both the debit from A and credit to B succeed and commit together, or if anything fails, both roll back completely with no half-finished state',
    explanation: 'Atomicity ensures all-or-nothing transaction execution.'
  },
  {
    topic: 'Database',
    question: 'What is a "Read-Through" cache versus a "Write-Through" cache?',
    options: [
      'Read-through loads missing data into cache automatically on read; write-through writes synchronously to both cache and underlying DB on every write',
      'Write-through skips writing to the database completely',
      'Read-through never checks the cache on reads',
      'Both terms mean storing data only in browser cookies'
    ],
    correctAnswer: 'Read-through loads missing data into cache automatically on read; write-through writes synchronously to both cache and underlying DB on every write',
    explanation: 'Write-through keeps cache and DB strongly aligned at the cost of higher write latency.'
  },
  {
    topic: 'Database',
    question: 'What is "Zero-Downtime Schema Migration" (Expand-and-Contract pattern) when renaming a column in production?',
    options: [
      'Add the new column and dual-write/backfill while old and new app versions coexist, switch reads to the new column, then drop the old column later',
      'Run ALTER TABLE RENAME COLUMN directly while live traffic queries the old name',
      'Take the entire production site offline for 2 hours',
      'Delete the table and recreate it empty'
    ],
    correctAnswer: 'Add the new column and dual-write/backfill while old and new app versions coexist, switch reads to the new column, then drop the old column later',
    explanation: 'Expand-and-contract prevents rolling deployment crashes caused by old/new code hitting mismatched columns.'
  },
  {
    topic: 'Database',
    question: 'Which SQL function replaces `NULL` with a specified fallback value in a two-argument expression across MySQL (`IFNULL`) or SQL Server (`ISNULL`) — and what is the ANSI-standard equivalent?',
    options: ['COALESCE(expr, fallback)', 'NVL2(expr)', 'DEFAULT(expr)', 'EMPTY(expr)'],
    correctAnswer: 'COALESCE(expr, fallback)',
    explanation: 'COALESCE is portable ANSI SQL supported across PostgreSQL, MySQL, SQLite, Oracle, and SQL Server.'
  },
  {
    topic: 'Database',
    question: 'What does `EXPLAIN ANALYZE` in PostgreSQL do differently from plain `EXPLAIN`?',
    options: [
      'Actually executes the query and reports real runtime timings and actual row counts alongside the estimated planner costs',
      'Only parses SQL syntax without touching indexes',
      'Rewrites slow queries into faster ones automatically',
      'Deletes unused indexes after measuring'
    ],
    correctAnswer: 'Actually executes the query and reports real runtime timings and actual row counts alongside the estimated planner costs',
    explanation: 'Comparing estimated vs actual rows in EXPLAIN ANALYZE reveals cardinality misestimates; wrap DML in a rolled-back transaction when profiling writes.'
  },

  // Set 10 (91-100)
  {
    topic: 'Database',
    question: 'What is a "Full-Text Search Index" (e.g. PostgreSQL `tsvector` + GIN or Elasticsearch inverted index) built for?',
    options: [
      'Tokenizing words, stemming, ignoring stop words, and ranking relevance for natural-language keyword searches across large text fields',
      'Exact primary-key integer lookups only',
      'Storing binary video streams',
      'Encrypting table rows with AES-256'
    ],
    correctAnswer: 'Tokenizing words, stemming, ignoring stop words, and ranking relevance for natural-language keyword searches across large text fields',
    explanation: 'Inverted indexes map stemmed terms directly to matching document IDs for fast text search.'
  },
  {
    topic: 'Database',
    question: 'What is "Two-Phase Commit (2PC)" in distributed transactions across multiple separate databases?',
    options: [
      'A coordinator sends a Prepare phase to all participants (voting ready/abort) before sending Commit/Rollback, ensuring all nodes commit or abort together',
      'Running every SQL query twice to verify results',
      'Committing to cache first and database 1 hour later',
      'Splitting a primary key into two integers'
    ],
    correctAnswer: 'A coordinator sends a Prepare phase to all participants (voting ready/abort) before sending Commit/Rollback, ensuring all nodes commit or abort together',
    explanation: '2PC provides distributed atomicity at the cost of blocking locks if the coordinator crashes; microservices often prefer Sagas instead.'
  },
  {
    topic: 'Database',
    question: 'What is the "Saga Pattern" as an alternative to distributed Two-Phase Commit across microservices?',
    options: [
      'A sequence of local service transactions where each step publishes an event/command and provides a compensating rollback action if a downstream step fails',
      'Putting every microservice into a single shared SQLite file',
      'Disabling error handling on payment APIs',
      'Locking all microservices behind a global mutex'
    ],
    correctAnswer: 'A sequence of local service transactions where each step publishes an event/command and provides a compensating rollback action if a downstream step fails',
    explanation: 'Sagas achieve eventual consistency across bounded service databases without distributed locks.'
  },
  {
    topic: 'Database',
    question: 'What does `SELECT COUNT(*) FROM big_table` do slowly in MVCC PostgreSQL compared to approximate counts via `pg_class.reltuples`?',
    options: [
      'PostgreSQL must scan heap/visibility maps to verify which rows are visible to the current MVCC snapshot rather than reading a single global counter',
      'PostgreSQL forbids COUNT(*) on tables with primary keys',
      'PostgreSQL sorts the entire table before counting',
      'COUNT(*) runs a separate query per column'
    ],
    correctAnswer: 'PostgreSQL must scan heap/visibility maps to verify which rows are visible to the current MVCC snapshot rather than reading a single global counter',
    explanation: 'Exact COUNT(*) under MVCC requires checking tuple visibility; dashboards often use approximate estimates or maintained summary counters.'
  },
  {
    topic: 'Database',
    question: 'What is a "Bloat" issue in databases and how does it hurt query latency?',
    options: [
      'Excess unused dead space inside table/index pages causes sequential and index scans to read far more disk pages and fill buffer cache inefficiently',
      'Storing Unicode UTF-8 strings in VARCHAR columns',
      'Using 64-bit BIGINT primary keys',
      'Having more than 5 tables in a schema'
    ],
    correctAnswer: 'Excess unused dead space inside table/index pages causes sequential and index scans to read far more disk pages and fill buffer cache inefficiently',
    explanation: 'Tuning autovacuum or running online index rebuilds keeps page density healthy.'
  },
  {
    topic: 'Database',
    question: 'In SQL, what is the difference between a Scalar Subquery and a Correlated Subquery?',
    options: [
      'A scalar subquery runs once independently, whereas a correlated subquery references columns from the outer query and may re-evaluate per outer row',
      'A correlated subquery cannot access outer query aliases',
      'A scalar subquery always returns multiple rows and columns',
      'Both are disallowed inside SELECT lists'
    ],
    correctAnswer: 'A scalar subquery runs once independently, whereas a correlated subquery references columns from the outer query and may re-evaluate per outer row',
    explanation: 'Rewriting correlated subqueries into JOINs or window functions often produces much faster plans.'
  },
  {
    topic: 'Database',
    question: 'Why should sensitive fields like passwords NEVER be stored in plaintext or reversible encryption in a user database table?',
    options: [
      'If the database or backups leak, attackers could recover users plaintext passwords; slow salted one-way hashing (Argon2/bcrypt) protects credentials',
      'Plaintext passwords break SQL WHERE clauses',
      'Databases cannot index string columns longer than 12 characters',
      'AES encryption cannot be decoded by backend servers'
    ],
    correctAnswer: 'If the database or backups leak, attackers could recover users plaintext passwords; slow salted one-way hashing (Argon2/bcrypt) protects credentials',
    explanation: 'Salted memory-hard hashes (Argon2id, bcrypt) resist rainbow tables and GPU brute-force cracking.'
  },
  {
    topic: 'Database',
    question: 'What is "Table Partitioning" (e.g. range partitioning an `events` table by month) in relational databases?',
    options: [
      'Splits one logical table into smaller physical child partitions so queries filtering by date prune irrelevant partitions and old months drop instantly',
      'Moves columns across separate cloud regions automatically',
      'Converts all SQL tables into MongoDB collections',
      'Creates a duplicate backup table for every query'
    ],
    correctAnswer: 'Splits one logical table into smaller physical child partitions so queries filtering by date prune irrelevant partitions and old months drop instantly',
    explanation: 'Partition pruning skips irrelevant months and DROP TABLE on an old partition is instantaneous compared to huge DELETEs.'
  },
  {
    topic: 'Database',
    question: 'What does `CASE WHEN score >= 80 THEN "A" ELSE "B" END` allow inside a SQL query?',
    options: [
      'Conditional inline branching expressions inside SELECT, ORDER BY, or aggregate functions (e.g. SUM(CASE WHEN ... THEN 1 ELSE 0 END))',
      'Creating new database tables dynamically inside SELECT',
      'Catching runtime exceptions inside queries',
      'Running asynchronous HTTP webhooks from SQL'
    ],
    correctAnswer: 'Conditional inline branching expressions inside SELECT, ORDER BY, or aggregate functions (e.g. SUM(CASE WHEN ... THEN 1 ELSE 0 END))',
    explanation: 'CASE expressions enable conditional aggregation and pivoting directly in SQL.'
  },
  {
    topic: 'Database',
    question: 'What is a "Composite Unique Constraint" (`UNIQUE (user_id, badge_id)`) used for?',
    options: [
      'Enforces at the database level that a specific user cannot earn or store duplicate rows for the same badge',
      'Requires user_id and badge_id to be identical numbers',
      'Prevents either column from being queried in WHERE clauses',
      'Automatically generates random UUIDs for both columns'
    ],
    correctAnswer: 'Enforces at the database level that a specific user cannot earn or store duplicate rows for the same badge',
    explanation: 'Composite unique constraints protect data integrity even when concurrent API requests race.'
  }
];
