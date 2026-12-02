<div align="center">
  <img src="assets/SparrowDb_banner.jpeg" alt="SparrowDB" width="900">
  <p><strong>A lightweight, full-stack SQL database engine written in Java.</strong></p>
  <p>
    <img src="https://img.shields.io/badge/Java-11%2B-ED8B00?logo=openjdk&logoColor=white" alt="Java">
    <img src="https://img.shields.io/badge/Maven-3.6%2B-C71A36?logo=apache-maven&logoColor=white" alt="Maven">
    <img src="https://img.shields.io/badge/Status-Active-2ea44f" alt="Status">
  </p>
</div>

<div align="center">
  <a href="https://github.com/89607425/SparrowDB">English</a> |
  <a href="https://www.readme-i18n.com/89607425/SparrowDB?lang=zh">中文</a>
</div>

SparrowDB implements the complete SQL processing pipeline in one cohesive Java codebase — from lexical analysis and parsing to semantic analysis, query optimization, execution, indexing, sharding, and durable storage — plus a desktop GUI.

## ✨ Highlights

- **Complete SQL pipeline** — lexer → parser → semantic analysis → optimizer → execution plan.
- **Pluggable storage** — page-based row store and a columnar storage engine.
- **Built-in indexing** — B+Tree and hash indexes with automatic index selection.
- **Data sharding** — hash and range sharding strategies with metadata management.
- **Views & functions** — `CREATE VIEW` and a rich set of built-in math/string functions.
- **Crash safety** — Write-Ahead Logging (WAL) and recovery.
- **Multi-database & GUI** — manage multiple databases and run queries in a Swing IDE.

## 🚀 Quick Start

**Requirements:** JDK 11+ · Maven 3.6+

```bash
git clone https://github.com/89607425/SparrowDB.git
cd SparrowDB/SqlTranslater/DB
mvn clean compile

# Interactive command-line interface
mvn exec:java -Dexec.mainClass="com.database.SparrowDBApplication"

# One-shot demo
mvn exec:java -Dexec.mainClass="com.database.SimpleSparrowDB"
```

Launch the desktop GUI:

```bash
./run_gui.sh     # macOS / Linux
run_gui.bat      # Windows
```

## 🖥️ Demo

<img src="assets/run.png" alt="SparrowDB running demo" width="640">

## 📖 Example

```sql
CREATE TABLE users (
  id    INT PRIMARY KEY,
  name  VARCHAR(50) NOT NULL,
  email VARCHAR(100),
  age   INT
);

INSERT INTO users VALUES
  (1, 'Alice', 'alice@example.com', 28),
  (2, 'Bob',   'bob@example.com',   32);

SELECT name, age
FROM users
WHERE age > 25
ORDER BY age DESC;
```

## 🧱 Architecture

<img src="assets/architecture.png" alt="SparrowDB architecture" width="720">

| Module | Location | Responsibility |
| --- | --- | --- |
| SQL Compiler | `SqlTranslater/DB/src/main/java/com/sqlcompiler/` | Lexer, recursive-descent parser, AST, semantic analysis, execution plans & optimizers |
| Database Engine | `SqlTranslater/DB/src/main/java/com/database/` | Executor, catalog, storage, views, functions, sharding, WAL, multi-database |
| Storage Primitives | `JavaStorageSystem/` | Page, disk manager, buffer pool, B+Tree, hash index, WAL |
| GUI | `.../com/sqlcompiler/DatabaseGUI.java` | Syntax highlighting, auto-complete, AST visualizer, result tabs |

## ⚙️ Features

**SQL compilation & optimization**
- Recursive-descent parsing, semantic validation, execution-plan generation
- Predicate pushdown and subquery optimization/rewriting

**Query support**
- `SELECT` with `DISTINCT`, `JOIN`, `GROUP BY`, `HAVING`, `ORDER BY`, `LIMIT`/`OFFSET`
- Subqueries, `BETWEEN`, `IN`, `IS NULL`
- `INSERT`, `UPDATE`, `DELETE`, `CREATE/DROP TABLE`, `CREATE/DROP VIEW`

**Storage & indexing**
- Page-based storage with a buffer pool supporting LRU/FIFO replacement
- Columnar storage engine
- B+Tree and hash indexes

**Reliability & scale**
- Write-Ahead Logging and recovery
- Hash/range sharding with routing and metadata
- Multi-database management and SQL file import/export

## 🗂️ Project Structure

```
SparrowDB/
├── SqlTranslater/DB/                   # Main Maven project
│   ├── src/main/java/com/sqlcompiler/  # Compiler + GUI
│   ├── src/main/java/com/database/     # Engine, storage, sharding, logging
│   ├── src/test/java/                  # Unit & integration tests
│   └── pom.xml
├── JavaStorageSystem/                  # Storage & index primitives
├── DatabaseEngine/                     # Engine reference interface
└── data/                               # Runtime data (git-ignored)
```

## 🧪 Testing

```bash
mvn test
```

## 📄 License

This project is provided for learning and research purposes.
