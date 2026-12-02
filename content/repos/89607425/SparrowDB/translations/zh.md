<div align="center">
  <img src="assets/SparrowDb_banner.jpeg" alt="SparrowDB" width="900">
  <p><strong>一个使用 Java 编写的轻量级全栈 SQL 数据库引擎。</strong></p>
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

SparrowDB 在一个内聚的 Java 代码库中实现了完整的 SQL 处理流水线——从词法分析、语法解析到语义分析、查询优化、执行、索引、分片与持久化存储——并附带一个桌面端 GUI。

## ✨ 核心亮点

- **完整的 SQL 流水线** — 词法分析器 → 语法解析器 → 语义分析 → 优化器 → 执行计划。
- **可插拔存储** — 基于页的行式存储与列式存储引擎。
- **内置索引** — 支持 B+Tree 和哈希索引，并可自动选择索引。
- **数据分片** — 支持哈希与范围分片策略及元数据管理。
- **视图与函数** — 支持 `CREATE VIEW` 以及丰富的内置数学/字符串函数。
- **崩溃安全** — 支持预写日志（WAL）与崩溃恢复。
- **多数据库与 GUI** — 管理多个数据库，并在 Swing IDE 中运行查询。

## 🚀 快速开始

**环境要求：** JDK 11+ · Maven 3.6+

```bash
git clone https://github.com/89607425/SparrowDB.git
cd SparrowDB/SqlTranslater/DB
mvn clean compile

# Interactive command-line interface
mvn exec:java -Dexec.mainClass="com.database.SparrowDBApplication"

# One-shot demo
mvn exec:java -Dexec.mainClass="com.database.SimpleSparrowDB"
```

启动桌面端 GUI：

```bash
./run_gui.sh     # macOS / Linux
run_gui.bat      # Windows
```

## 🖥️ 演示

<img src="assets/run.png" alt="SparrowDB 运行演示" width="640">

## 📖 示例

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

## 🧱 系统架构

<img src="assets/architecture.png" alt="SparrowDB 系统架构" width="720">

| 模块 | 位置 | 职责 |
| --- | --- | --- |
| SQL 编译器 | `SqlTranslater/DB/src/main/java/com/sqlcompiler/` | 词法分析器、递归下降解析器、AST、语义分析、执行计划与优化器 |
| 数据库引擎 | `SqlTranslater/DB/src/main/java/com/database/` | 执行器、目录管理、存储、视图、函数、分片、WAL、多数据库 |
| 存储原语 | `JavaStorageSystem/` | 页管理、磁盘管理器、缓冲池、B+Tree、哈希索引、WAL |
| GUI | `.../com/sqlcompiler/DatabaseGUI.java` | 语法高亮、自动补全、AST 可视化器、结果标签页 |

## ⚙️ 功能特性

**SQL 编译与优化**
- 递归下降解析、语义校验、执行计划生成
- 谓词下推与子查询优化/重写

**查询支持**
- 支持 `SELECT` 搭配 `DISTINCT`、`JOIN`、`GROUP BY`、`HAVING`、`ORDER BY`、`LIMIT`/`OFFSET`
- 支持子查询、`BETWEEN`、`IN`、`IS NULL`
- 支持 `INSERT`、`UPDATE`、`DELETE`、`CREATE/DROP TABLE`、`CREATE/DROP VIEW`

**存储与索引**
- 基于页的存储，缓冲池支持 LRU/FIFO 替换策略
- 列式存储引擎
- B+Tree 与哈希索引

**可靠性与扩展性**
- 预写日志（WAL）与恢复机制
- 哈希/范围分片与路由及元数据管理
- 多数据库管理与 SQL 文件导入/导出

## 🗂️ 项目结构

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

## 🧪 测试

```bash
mvn test
```

## 📄 许可证

本项目仅供学习与研究使用。
