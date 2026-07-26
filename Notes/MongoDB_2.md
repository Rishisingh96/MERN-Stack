# 🍃 MongoDB Interview Questions (Top 50+ Most Asked)

## 🛡️ 7. Replication & Sharding (66–75)

66. What is Replication in MongoDB?
67. What is a Replica Set?
68. What is a Primary Node?
69. What is a Secondary Node?
70. What happens if the Primary Node fails?
71. What is automatic failover?
72. What is Sharding?
73. Why is Sharding used?
74. What is a Shard Key?
75. What is the difference between Replication and Sharding?

---

## 🔐 8. Security & Backup (76–85)

76. How does MongoDB authentication work?
77. What is authorization in MongoDB?
78. What are MongoDB roles?
79. How do you secure a MongoDB database?
80. What is data encryption?
81. What is TLS/SSL in MongoDB?
82. What is `mongodump`?
83. What is `mongorestore`?
84. How do you back up MongoDB data?
85. How do you restore MongoDB data?

---

## 🚀 9. Mongoose (86–95)

86. What is Mongoose?
87. Why do we use Mongoose?
88. What is a Schema in Mongoose?
89. What is a Model in Mongoose?
90. What is validation in Mongoose?
91. What are middleware (pre/post hooks) in Mongoose?
92. What is population in Mongoose?
93. What is the difference between Schema and Model?
94. How do you define relationships in Mongoose?
95. What are timestamps in Mongoose?

---

## 💼 10. Advanced & Real Interview Questions (96–110)

96. Difference between MongoDB and MySQL.
97. Difference between Embedding and Referencing.
98. Difference between `find()` and `findOne()`.
99. Difference between `updateOne()` and `replaceOne()`.
100. Difference between Replication and Sharding.
101. What is the CAP Theorem?
102. How does MongoDB ensure high availability?
103. What are ACID transactions in MongoDB?
104. What are MongoDB Transactions?
105. How do you optimize MongoDB queries?
106. How do you handle large datasets in MongoDB?
107. What are common MongoDB performance issues?
108. What are common MongoDB interview coding questions?
109. How would you design a scalable MongoDB schema?
110. Why do companies choose MongoDB for modern applications?

---

### 🎯 Most Important MongoDB Questions for Freshers & MERN Interviews

If you have limited time, focus first on:

* What is MongoDB?
* Difference between SQL and MongoDB
* Collection vs Document
* BSON
* CRUD Operations
* ObjectId
* Indexing
* Aggregation Pipeline
* `$lookup`
* Embedding vs Referencing
* Replication
* Sharding
* Mongoose Schema vs Model
* Population
* Transactions
* MongoDB vs MySQL

These are the questions most commonly asked in **MERN Stack, Full Stack, Node.js Backend, and Junior Software Developer interviews (0–3 years experience)**.


# 🛡️ 7. Replication & Sharding (66–75)

Here are detailed interview-ready answers for MongoDB Replication topics.

---

# 66. What is Replication in MongoDB?

## Definition

Replication in MongoDB is the process of maintaining multiple copies of the same data on different MongoDB servers.

In simple words:

* One server stores the main database.
* Other servers keep copies of that database.
* If the main server fails, another server can take over.

Replication ensures:

* High Availability
* Fault Tolerance
* Data Redundancy
* Disaster Recovery

---

## Why Replication is Needed

Imagine your application has only one MongoDB server.

Problems:

* If server crashes → Application stops
* Hardware failure → Data loss possible
* Maintenance downtime → Service unavailable

Replication solves these problems.

Example:
A banking application cannot afford downtime. Even if one server fails, data must remain available.

---

## Internal Working of Replication

MongoDB uses **Replica Sets** for replication.

Basic flow:

```plaintext
Client → Primary Node → Secondary Nodes
```

### Step-by-step

### Step 1: Write Operation

Client sends insert/update/delete request to Primary.

```js
db.users.insertOne({
   name: "Rishi",
   city: "Indore"
})
```

Primary stores this data.

---

### Step 2: Operation Logged in Oplog

MongoDB stores all write operations in a special log called:

**oplog (operations log)**

Example oplog entry:

```json
{
  "op": "i",
  "ns": "mydb.users",
  "o": {
    "name": "Rishi",
    "city": "Indore"
  }
}
```

---

### Step 3: Secondary Nodes Copy Changes

Secondary nodes continuously read oplog and apply changes.

Result:
All nodes have same data.

---

## Example Architecture

```plaintext
        Primary
          |
   ----------------
   |              |
Secondary 1   Secondary 2
```

* Primary handles writes
* Secondary replicates data

---

## Advantages of Replication

### 1. High Availability

System stays online even if server fails.

### 2. Data Backup

Multiple copies of data.

### 3. Disaster Recovery

Useful during hardware failures.

### 4. Read Scaling

Secondary nodes can serve read queries.

Example:

```js
db.collection.find().readPref("secondary")
```

---

## Limitations

### 1. More Storage Required

Each replica stores full data.

### 2. Increased Cost

More servers needed.

### 3. Replication Delay

Secondary may lag behind primary.

---

## Real-World Use Case

### E-commerce Website

Suppose millions of users are shopping.

Requirements:

* Orders must never be lost
* Website should remain available

MongoDB replication ensures:

* Order data copied across multiple servers
* Failover if primary crashes

---

## Common Interview Follow-Up Questions

### Q1: Does replication improve write performance?

No. Writes happen only on Primary.

### Q2: Does replication improve read performance?

Yes, if reads are distributed to secondary nodes.

### Q3: What is oplog?

Special collection storing write operations.

---

## Summary

Replication in MongoDB means maintaining multiple copies of data across servers. It improves availability, fault tolerance, and data safety. MongoDB achieves replication using Replica Sets where one primary handles writes and secondaries replicate data using oplog.

---

# 67. What is a Replica Set?

## Definition

A Replica Set in MongoDB is a group of MongoDB servers that maintain the same dataset.

It usually contains:

* 1 Primary Node
* Multiple Secondary Nodes

Example:

```plaintext
Replica Set:
   Primary
   Secondary
   Secondary
```

---

## Minimum Nodes

Typically:

* 1 Primary
* 2 Secondary

Example:
3-node replica set.

Why 3?
To support majority voting during elections.

---

## Internal Working

Replica Set members communicate continuously.

### Process:

1. Primary receives writes
2. Writes stored in oplog
3. Secondary nodes copy oplog
4. Data synchronized

---

## Automatic Failover

Suppose primary crashes.

Before failure:

```plaintext
Primary → Running
Secondary → Running
Secondary → Running
```

After failure:

* Replica set detects failure
* Election starts
* One secondary becomes new primary

Example:

```plaintext
Old Primary → Down
Secondary 1 → New Primary
Secondary 2 → Secondary
```

This is called **Automatic Failover**.

---

## Creating Replica Set

Example configuration:

```yaml
replication:
  replSetName: "rs0"
```

Start MongoDB:

```bash
mongod --replSet rs0
```

Initialize:

```js
rs.initiate()
```

Check status:

```js
rs.status()
```

---

## Advantages

### 1. High Availability

Application keeps running.

### 2. Automatic Failover

No manual intervention needed.

### 3. Better Reliability

Data copied to multiple nodes.

---

## Limitations

### 1. Setup Complexity

More difficult than standalone MongoDB.

### 2. Extra Infrastructure Cost

Need multiple servers.

---

## Real-World Example

Suppose you build a MERN social media app.

Users:

* Post photos
* Like posts
* Comment

Need 24/7 uptime.

Replica Set ensures:

* No downtime
* No data loss
* Automatic recovery

---

## Common Interview Questions

### Q1: Can a replica set have multiple primaries?

No, only one primary at a time.

### Q2: Can secondaries accept writes?

Normally no.

### Q3: Why odd number of nodes preferred?

Avoid voting tie.

---

## Summary

A Replica Set is a group of MongoDB servers maintaining identical data. One server acts as primary while others act as secondaries. Replica Sets provide replication, automatic failover, and high availability.

---

# 68. What is a Primary Node?

## Definition

Primary Node is the main server in a MongoDB Replica Set that accepts all write operations.

It is responsible for:

* Insert
* Update
* Delete

---

## Example

```plaintext
Primary → Accepts Writes
Secondary → Copies Data
Secondary → Copies Data
```

Client sends request:

```js
db.products.insertOne({
   name: "Laptop",
   price: 50000
})
```

Primary processes this request.

---

## Responsibilities of Primary Node

### 1. Accept Writes

Example:

```js
db.orders.updateOne(
   { orderId: 101 },
   { $set: { status: "Delivered" } }
)
```

Primary executes this.

---

### 2. Maintain Oplog

All write operations stored in oplog.

---

### 3. Replicate Data

Secondaries pull updates from oplog.

---

## How Primary is Selected?

During Replica Set startup:

* Election happens
* One node becomes primary

Conditions:

* Healthy
* Most up-to-date
* Majority votes

---

## Primary Failure

If primary crashes:

* Election triggered
* New primary selected

Example:

```plaintext
Primary → Down
Secondary 1 → Promoted to Primary
```

---

## Advantages

### 1. Centralized Writes

Prevents conflicts.

### 2. Consistent Data

Single source for writes.

---

## Limitations

### 1. Single Write Entry Point

Heavy write load can bottleneck.

---

## Real-World Example

Online payment system:

* Payment records must be consistent.
* Multiple writes cannot conflict.

Primary node ensures consistent writes.

---

## Common Interview Questions

### Q1: Can reads happen on primary?

Yes.

### Q2: Can writes happen on secondary?

No (normally).

### Q3: Is primary permanent?

No, it can change after election.

---

## Summary

Primary Node is the main server in a MongoDB Replica Set that handles all write operations. It stores operations in oplog and ensures secondaries remain updated.

---

# 69. What is a Secondary Node?

## Definition

A Secondary Node is a MongoDB replica set member that maintains a copy of primary’s data.

It does not usually accept writes.

Its job:

* Replicate primary data
* Support failover
* Serve read requests

---

## Internal Working

Secondary continuously reads oplog from primary.

Example:

Primary oplog:

```json
{
  "op": "u",
  "ns": "shop.products",
  "o": {
    "$set": {
      "price": 45000
    }
  }
}
```

Secondary copies this update.

---

## Example Architecture

```plaintext
         Primary
        /      \
 Secondary   Secondary
```

---

## Responsibilities

### 1. Data Replication

Keeps data synchronized.

### 2. Read Operations

Can serve reads if configured.

Example:

```js
db.products.find().readPref("secondary")
```

### 3. Failover Support

Can become primary if needed.

---

## Secondary States

Possible states:

* Syncing
* Recovering
* Secondary
* Primary (after promotion)

---

## Advantages

### 1. Increased Availability

Multiple data copies.

### 2. Read Scalability

Distribute read traffic.

### 3. Backup Source

Useful for reporting queries.

---

## Limitations

### 1. Replication Lag

Data may be slightly delayed.

Example:
Primary updated 1 second ago.
Secondary may not reflect immediately.

---

## Real-World Example

News website:

* Thousands of users reading articles
* Few writes

Best setup:

* Writes → Primary
* Reads → Secondary

This improves performance.

---

## Common Interview Questions

### Q1: Can secondary become primary?

Yes, during election.

### Q2: Can secondary serve reads?

Yes.

### Q3: Why replication lag occurs?

Because data sync takes time.

---

## Summary

Secondary Node is a MongoDB replica set member that maintains a copy of the primary’s data. It helps with replication, failover, and read scaling. Secondary nodes are essential for high availability and fault tolerance in MongoDB.

---

# Final Quick Revision

* **Replication** → Copying data across multiple servers
* **Replica Set** → Group of MongoDB servers maintaining same data
* **Primary Node** → Main node handling writes
* **Secondary Node** → Replica nodes copying data from primary

Interview one-line answer:

> MongoDB replication uses replica sets where one primary handles writes and multiple secondary nodes replicate data using oplog to provide high availability, failover, and fault tolerance.


Here are detailed interview-ready answers for MongoDB High Availability & Scaling.

---

# 70. What happens if the Primary Node fails?

## Definition

In a MongoDB Replica Set, the **Primary Node** handles all write operations.

If the primary node fails due to:

* Hardware crash
* Network issue
* Power failure
* Server maintenance

MongoDB automatically detects the failure and starts a recovery process.

This ensures high availability.

---

## What Happens Internally?

Suppose we have:

```plaintext
Primary   → Node A
Secondary → Node B
Secondary → Node C
```

Before failure:

```plaintext
Node A (Primary)
Node B (Secondary)
Node C (Secondary)
```

Now Node A crashes.

---

## Step-by-Step Process

---

### Step 1: Heartbeat Failure Detection

Replica set members continuously send heartbeat signals to each other.

Think of heartbeat as:

> “Are you alive?”

By default, nodes communicate every few seconds.

If secondary nodes stop receiving heartbeat from primary:

```plaintext
Primary unreachable
```

Failure is detected.

---

### Step 2: Primary Marked as Down

Secondary nodes realize:

* Primary unavailable
* No writes possible currently

At this point:

* Write operations pause temporarily
* Read operations may still work (depending on configuration)

---

### Step 3: Election Starts

Replica set starts an election.

Eligible secondary nodes vote.

Each node checks:

* Is node healthy?
* Does it have latest data?
* Can it become primary?

Example:

```plaintext
Node B → Candidate
Node C → Voter
```

---

### Step 4: New Primary Selected

Node with majority votes becomes primary.

Example:

```plaintext
Node B → New Primary
Node C → Secondary
```

Now cluster becomes:

```plaintext
Primary   → Node B
Secondary → Node C
```

---

### Step 5: Client Connections Updated

Applications automatically redirect writes to new primary.

Example:

```js
db.orders.insertOne({
   orderId: 5001
})
```

Now writes go to Node B.

---

# Downtime Duration

Usually election takes:

* 2–10 seconds

During this period:

* Writes unavailable
* Reads may still work

This is called **temporary failover delay**.

---

## Example

E-commerce app:

Customer places order.

Primary crashes.

Without replication:

* App down
* Orders fail

With MongoDB replica set:

* Secondary promoted
* App resumes quickly

---

## Advantages

### 1. High Availability

System remains operational.

### 2. Fault Tolerance

Single server failure doesn’t stop database.

### 3. Minimal Downtime

Automatic recovery.

---

## Limitations

### 1. Temporary Write Downtime

Writes pause during election.

### 2. Split Brain Risk (rare)

Possible in network partitions (handled by voting rules).

---

## Common Interview Follow-Up Questions

### Q1: Are writes possible during election?

No.

### Q2: How long election takes?

Usually a few seconds.

### Q3: Can old primary rejoin?

Yes, as secondary after recovery.

---

## Summary

If Primary Node fails in MongoDB, secondary nodes detect failure through heartbeats and initiate an election. One secondary becomes the new primary, restoring write availability with minimal downtime.

---

# 71. What is Automatic Failover?

## Definition

Automatic Failover is MongoDB’s ability to automatically switch database operations from a failed primary node to a healthy secondary node.

No manual intervention required.

This is one of MongoDB’s most powerful high-availability features.

---

## Simple Meaning

Primary crashes → Secondary automatically becomes Primary.

---

## Internal Working

Example:

```plaintext
Primary   → Node A
Secondary → Node B
Secondary → Node C
```

Node A fails.

MongoDB automatically:

1. Detects failure
2. Starts election
3. Chooses new primary

Result:

```plaintext
Primary   → Node B
Secondary → Node C
```

---

## Why Automatic Failover Matters

Without failover:

* DBA must manually recover database
* Downtime increases

With automatic failover:

* System self-recovers

---

## Example

Banking application.

If primary database crashes during transactions:

* System cannot wait for manual repair.

Automatic failover ensures:

* Service resumes quickly
* Customer transactions continue

---

## Advantages

### 1. No Manual Intervention

Automatic recovery.

### 2. Better Uptime

Critical systems stay online.

### 3. High Reliability

Improved fault tolerance.

---

## Limitations

### 1. Small Downtime During Election

Usually a few seconds.

### 2. Secondary Must Be Up-to-Date

Lagging nodes may not become primary.

---

## Code Example

Check replica status:

```js
rs.status()
```

Monitor primary:

```js
db.isMaster()
```

(Modern MongoDB uses hello command internally.)

---

## Common Interview Questions

### Q1: Is failover manual?

No, automatic.

### Q2: Does failover happen instantly?

Not instantly; few seconds.

### Q3: Can failover happen without replica set?

No.

---

## Summary

Automatic Failover is MongoDB’s mechanism for automatically promoting a secondary node to primary when the current primary fails. It ensures high availability and minimal downtime.

---

# 72. What is Sharding?

## Definition

Sharding in MongoDB is a technique used to distribute large datasets across multiple servers.

Instead of storing all data on one server, MongoDB splits data into smaller parts called **shards**.

Each shard stores only a portion of total data.

---

## Why Needed?

Imagine one database server storing:

* 50 million users
* 500 million orders
* 2 TB data

Problems:

* Slow queries
* Storage limit
* CPU overload
* Memory bottleneck

Solution → Sharding

---

## Example Without Sharding

```plaintext
Single Server
-------------
All Users
All Orders
All Products
```

Everything on one machine.

Bad for huge systems.

---

## Example With Sharding

```plaintext
Shard 1 → Users 1–1M
Shard 2 → Users 1M–2M
Shard 3 → Users 2M–3M
```

Data distributed.

---

# Main Components of Sharding

MongoDB sharded cluster has 3 components:

---

## 1. Shards

Actual data storage nodes.

Example:

```plaintext
Shard 1
Shard 2
Shard 3
```

Each stores subset of data.

---

## 2. Config Servers

Store metadata:

* Which shard has what data
* Cluster configuration

---

## 3. Query Routers (mongos)

Application connects to mongos.

Example:

```plaintext
App → mongos → Correct Shard
```

mongos routes request.

---

## Internal Working

Suppose sharding key is:

```js
userId
```

Insert:

```js
db.users.insertOne({
   userId: 1200,
   name: "Rishi"
})
```

mongos decides:

* Which shard should store userId 1200

Then routes request.

---

## Shard Key

Shard key determines how data is distributed.

Example:

```js
{ userId: 1 }
```

Choosing correct shard key is critical.

Bad shard key → uneven distribution.

---

## Advantages

### 1. Horizontal Scaling

Add more servers.

### 2. Faster Performance

Queries distributed.

### 3. Large Data Support

Can handle TBs/PBs.

---

## Limitations

### 1. Complex Setup

Harder than standalone MongoDB.

### 2. Poor Shard Key Issues

Can cause imbalance.

---

## Real-World Example

Social media platform:

* Billions of users
* Huge posts data

Single server impossible.

Sharding distributes data across multiple servers.

---

## Common Interview Questions

### Q1: What is shard key?

Field used to distribute data.

### Q2: Can sharding improve writes?

Yes, by distributing load.

### Q3: Is sharding same as replication?

No.

Replication → copies same data
Sharding → splits data

---

## Summary

Sharding in MongoDB distributes data across multiple servers to support large datasets and high traffic. It improves scalability, performance, and storage capacity.

---

# 73. Why is Sharding used?

## Definition

Sharding is used when a single server is no longer enough to handle:

* Large data volume
* High traffic
* Heavy read/write operations

It enables horizontal scaling.

---

## Problems Without Sharding

Single server limitations:

### 1. Storage Limit

Disk capacity limited.

### 2. RAM Limit

Cannot cache huge data.

### 3. CPU Limit

Heavy load slows performance.

### 4. Network Limit

Too much traffic.

---

## Why Sharding Solves These Problems

Instead of one large server:

```plaintext
1 Server → 100% Load
```

Use multiple servers:

```plaintext
4 Servers → 25% Load each
```

Better performance.

---

## Example

Suppose app has:

* 100 million users
* 1 billion messages

Single server struggles.

Using sharding:

```plaintext
Shard 1 → Asia users
Shard 2 → Europe users
Shard 3 → America users
```

Load distributed.

---

## Benefits

---

### 1. Horizontal Scalability

Add servers when traffic grows.

---

### 2. Better Performance

Parallel query processing.

---

### 3. Better Write Throughput

Writes distributed across shards.

---

### 4. Large Dataset Support

Supports massive applications.

---

## Real-World Use Cases

Used in:

* E-commerce
* Banking
* Social media
* Messaging apps
* Analytics systems

Examples:

* Huge product catalogs
* Billions of transactions

---

## Limitations

### 1. Complex Management

Requires proper architecture.

### 2. Shard Key Selection Difficult

Poor choice hurts performance.

---

## Common Interview Questions

### Q1: When should you use sharding?

When data or traffic exceeds single server capacity.

### Q2: Does sharding improve read performance?

Yes.

### Q3: Does sharding remove need for replication?

No, both often used together.

---

## Summary

Sharding is used to overcome single-server limitations by distributing data across multiple machines. It improves scalability, storage, and performance for large-scale applications.

---

# Quick Revision

* **Primary fails** → Election starts
* **Automatic Failover** → Secondary becomes Primary
* **Sharding** → Splitting data across servers
* **Why Sharding?** → Scale large systems efficiently

Interview one-line answer:

> If MongoDB primary fails, replica set performs automatic failover by electing a new primary. For large-scale applications, sharding distributes data across multiple servers to improve performance and scalability.


Here are detailed interview-ready answers for MongoDB Sharding concepts.

---

# 74. What is a Shard Key?

## Definition

A **Shard Key** in MongoDB is a field (or combination of fields) used to distribute data across multiple shards in a sharded cluster.

In simple terms:

> Shard Key decides **which document goes to which shard**.

It is one of the most important concepts in MongoDB sharding because the performance of the entire cluster depends heavily on selecting the right shard key.

---

## Why Shard Key is Needed?

When MongoDB stores data across multiple servers, it must decide:

* Which shard should store a new document?
* Which shard should be queried for data?

Shard key helps answer these questions.

Without shard key:

* MongoDB cannot distribute data properly.

---

## Example

Suppose we have user data:

```js
[
  { userId: 1001, name: "Rishi" },
  { userId: 1002, name: "Aman" },
  { userId: 1003, name: "Rahul" }
]
```

If shard key is:

```js
{ userId: 1 }
```

MongoDB distributes documents based on `userId`.

Example:

```plaintext
Shard 1 → userId 1000–1999
Shard 2 → userId 2000–2999
Shard 3 → userId 3000–3999
```

So:

```plaintext
userId 1001 → Shard 1
userId 1002 → Shard 1
userId 1003 → Shard 1
```

---

# Internal Working

MongoDB uses shard key during:

### 1. Insert Operation

Example:

```js
db.users.insertOne({
   userId: 2050,
   name: "Rishi"
})
```

MongoDB checks shard key value:

```plaintext
userId = 2050
```

Routes document to correct shard.

---

### 2. Query Operation

Example:

```js
db.users.find({ userId: 2050 })
```

MongoDB directly targets correct shard.

This improves query speed.

---

# Characteristics of a Good Shard Key

Choosing a good shard key is critical.

Good shard key should have:

---

## 1. High Cardinality

Meaning:

* Large number of unique values.

Good example:

```js
userId
email
orderId
```

Bad example:

```js
gender
status
```

Why?

Because low-cardinality fields cause uneven distribution.

Example:

* gender = Male/Female only

Only 2 values → Bad distribution.

---

## 2. Even Distribution

Data should spread uniformly.

Bad example:

```js
createdAt
```

If all new writes go to one shard → Hotspot problem.

---

## 3. Frequently Used in Queries

Shard key should appear often in search conditions.

Example:

```js
db.orders.find({ customerId: 101 })
```

Then `customerId` is a good candidate.

---

# Types of Shard Keys

MongoDB mainly supports:

---

## 1. Range-Based Sharding

Data distributed based on ranges.

Example:

```plaintext
Shard 1 → 1–1000
Shard 2 → 1001–2000
```

Example shard key:

```js
{ userId: 1 }
```

### Advantage

Efficient range queries.

### Disadvantage

Can create hotspots.

---

## 2. Hashed Sharding

MongoDB hashes shard key before distribution.

Example:

```js
sh.shardCollection("shop.users", { userId: "hashed" })
```

### Advantage

Better distribution.

### Disadvantage

Range queries less efficient.

---

# Code Example

Enable sharding:

```js
sh.enableSharding("shop")
```

Shard collection:

```js
sh.shardCollection("shop.users", { userId: 1 })
```

Hashed shard key:

```js
sh.shardCollection("shop.users", { userId: "hashed" })
```

---

# Advantages of Good Shard Key

### 1. Better Performance

Faster queries.

### 2. Balanced Load

Even server utilization.

### 3. Horizontal Scalability

Easy scaling.

---

# Limitations / Challenges

### 1. Hard to Change Later

Changing shard key is difficult.

### 2. Poor Key Hurts Performance

Bad shard key causes imbalance.

---

# Real-World Example

E-commerce application.

Collections:

* Orders
* Products
* Users

Good shard key for orders:

```js
orderId
```

or

```js
customerId
```

Because queries often use these fields.

---

# Common Interview Questions

### Q1: Can shard key be changed later?

Very difficult.

### Q2: Can shard key have multiple fields?

Yes.

Example:

```js
{ country: 1, userId: 1 }
```

### Q3: What happens if shard key is poor?

Uneven load and poor performance.

---

# Summary

A Shard Key is a field or set of fields used to determine how MongoDB distributes data across shards. Choosing the right shard key is essential for balanced load, fast queries, and efficient scaling.

---

# 75. What is the difference between Replication and Sharding?

This is one of the most commonly asked MongoDB interview questions.

---

# Definition

### Replication

Replication means copying the same data to multiple servers.

Purpose:

* High Availability
* Fault Tolerance
* Backup

---

### Sharding

Sharding means splitting data across multiple servers.

Purpose:

* Horizontal Scaling
* Performance Improvement
* Large Dataset Handling

---

# Example

Suppose database contains 1 TB data.

---

## Replication

```plaintext
Server 1 → Full Data (1 TB)
Server 2 → Full Copy (1 TB)
Server 3 → Full Copy (1 TB)
```

Each server stores complete data.

---

## Sharding

```plaintext
Server 1 → 300 GB
Server 2 → 300 GB
Server 3 → 400 GB
```

Each server stores part of data.

---

# Key Differences

| Feature          | Replication            | Sharding               |
| ---------------- | ---------------------- | ---------------------- |
| Meaning          | Copies same data       | Splits data            |
| Goal             | Availability           | Scalability            |
| Storage          | Full copy in each node | Partial data per shard |
| Main Benefit     | Fault tolerance        | Performance            |
| Write Scaling    | Limited                | Better                 |
| Read Scaling     | Yes                    | Yes                    |
| Failure Handling | Strong                 | Depends                |
| Use Case         | High availability      | Large datasets         |

---

# Internal Architecture

---

## Replication Architecture

```plaintext
        Primary
       /      \
 Secondary   Secondary
```

All nodes contain same data.

---

## Sharding Architecture

```plaintext
Shard 1
Shard 2
Shard 3
```

Each shard contains different data.

---

# Example Scenario

### Banking Application

Need:

* Data safety
* No downtime

Best solution:
→ Replication

Because:

* Data redundancy critical

---

### Social Media Application

Need:

* Massive scale
* Billions of users

Best solution:
→ Sharding

Because:

* Huge data volume

---

# Can Both Be Used Together?

YES — and this is important.

In real-world production systems:

> Each shard often runs as a replica set.

Example:

```plaintext
Shard 1 → Replica Set
Shard 2 → Replica Set
Shard 3 → Replica Set
```

This gives both:

* High Availability
* Scalability

Best of both worlds.

---

# Advantages of Replication

* Data redundancy
* Automatic failover
* High availability

---

# Advantages of Sharding

* Horizontal scaling
* Better performance
* Massive data handling

---

# Limitations

---

## Replication Limitations

* Storage heavy
* Does not solve huge data scaling

---

## Sharding Limitations

* Complex setup
* Difficult shard key selection

---

# Common Interview Questions

### Q1: Which is better?

Depends on requirement.

### Q2: Can sharding replace replication?

No.

### Q3: Can replication improve storage?

No.

---

# Summary

Replication and Sharding solve different problems in MongoDB.

* **Replication** copies data across servers for high availability and fault tolerance.
* **Sharding** splits data across servers for scalability and performance.

---

# Quick Revision

* **Shard Key** → Determines data distribution across shards
* **Replication** → Same data on multiple servers
* **Sharding** → Split data across multiple servers

Interview one-line answer:

> Replication improves availability by copying data across multiple nodes, while sharding improves scalability by distributing data across multiple servers.
