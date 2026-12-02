<div align="center">
  <h1><strong>drizzle-with</strong></h1>
</div>

<p align="center">
  <strong>Drizzle ORM 工具库，提供分页、排序、过滤、计数、软删除和事务处理功能</strong>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/drizzle-with">
    <img src="https://img.shields.io/npm/v/drizzle-with.svg?style=flat&colorA=000000&colorB=000000" alt="npm version" />
  </a>
  <a href="https://npm.chart.dev/drizzle-with">
    <img src="https://img.shields.io/npm/dm/drizzle-with?style=flat&colorA=000000&colorB=000000" alt="npm downloads" />
  </a>
  <a href="https://github.com/the-content/drizzle-with">
    <img src="https://img.shields.io/github/stars/the-content/drizzle-with?style=flat&colorA=000000&colorB=000000" alt="GitHub stars" />
  </a>
</p>

<div align="center">

[English](./README.md) | [中文](https://www.zdoc.app/zh/the-content/drizzle-with)

</div>

## 功能特性

- **统一 API** - 支持 MySQL 和 PostgreSQL，用法完全一致
- **分页查询** - 简单易用的分页功能
- **智能过滤** - 支持多种过滤条件，兼容 TanStack Table
- **排序功能** - 支持多字段排序，并自动将 snake_case 转换为 camelCase
- **计数查询** - 高效的总数统计
- **软删除** - 灵活的软删除过滤
- **事务支持** - 安全的事务处理
- **表格查询** - 表格数据处理解决方案
- **TypeScript** - 完整的类型支持与智能提示

## 安装

```bash
npm install drizzle-with
```

## 快速开始

### 基础导入

```typescript
// Basic feature imports
import { withPagination, withSorting, withFilters, withCounts, withSoftDelete } from 'drizzle-with';

// Transaction imports
import { withTransaction } from 'drizzle-with/mysql';
// or
import { withTransaction } from 'drizzle-with/postgres';
```

## API 文档

### 分页查询（withPagination）

用于实现分页功能，支持设置页码索引和每页大小。

```typescript
import { db } from './db';
import { users } from './schema';
import { withPagination, withCounts } from 'drizzle-with';

const qb = db.select().from(users).$dynamic();

// Pagination
withPagination(qb, {
    pageIndex: 1,
    pageSize: 10,
});
const rows = await qb;
// [{...},{...}]

// Total count
const counts = await withCounts(qb);
// 100
```

### 排序查询（withSorting）

支持多字段排序，并自动将 snake_case 转换为 camelCase。

```typescript
import { db } from './db';
import { users } from './schema';
import { withSorting } from 'drizzle-with';

const qb = db.select().from(users).$dynamic();

withSorting(qb, [
    { id: 'createdAt', desc: true },
    { id: users.id.name, desc: true },
]);

const rows = await qb;
```

### 过滤查询（withFilters）

支持多种过滤条件，可配合 TanStack Table 使用。

```typescript
import { db } from './db';
import { users } from './schema';
import { withFilters, type Filters } from 'drizzle-with';

const qb = db.select().from(users).$dynamic();

const filters: Filters = [
    { id: 'name', op: 'like', value: 'John' }, // Fuzzy match
    { id: 'age', op: 'gte', value: 18 }, // Greater than or equal
    { id: 'status', op: 'eq', value: 'active' }, // Equal
    { id: 'email', op: 'isNull' }, // Is null
];

const conditions = withFilters(qb, filters);

// Apply filter conditions
const filteredQuery = qb.where(and(...conditions));
// Execute query
const rows = await qb;
```

### 全字段过滤（withAutoFilters）

根据表中的所有字段及提供的过滤值自动构建过滤条件。

```ts
import { db } from './db';
import { users } from './schema';
import { and, eq } from 'drizzle-orm';
import { withAutoFilters } from 'drizzle-with';

const qb = db.select().from(users).$dynamic();
// Data received through the interface
const values = {
    name: 'John',
    email: 'abc@example.com',
    // Non-existent fields will be automatically filtered out
    notExistColumn: "anyvalue",
};
// Build filter conditions, default to using eq comparison for all fields
const conditions = withAutoFilters(qb, values, {
    email: 'like', // Special processing of filter operators for specific fields
});
// Other conditions can also be added
conditions.push(eq(users.id, 1));
// Apply filter conditions
qb.where(and(...conditions));

const rows = await qb;
```

**支持的过滤操作符：**

- `eq` - 等于
- `ne` - 不等于
- `gt` - 大于
- `gte` - 大于等于
- `lt` - 小于
- `lte` - 小于等于
- `like` - 模糊匹配（区分大小写）
- `ilike` - 模糊匹配（不区分大小写，仅限 PostgreSQL）
- `isNull` - 为空（NULL）

### 软删除（withSoftDelete）

过滤已软删除的记录，支持自定义删除字段。

```typescript
import { db } from './db';
import { users } from './schema';
import { withSoftDelete } from 'drizzle-with';

const qb = db.select().from(users).$dynamic();

// Default filter deletedAt field
const conditions = withSoftDelete(qb, { atColumn: 'deletedAt' });
// or
const conditions = withSoftDelete(qb, { atColumn: users.deletedAt });

qb.where(conditions);
// Apply conditions
const rows = await qb;
```

### 事务处理（withTransaction）

安全的事务处理，自动捕获错误。

```typescript
// MySQL transaction
import { db } from './db';
import { users } from './schema';
import { withTransaction } from 'drizzle-with/mysql';

const [error, data] = await withTransaction(db, async (tx) => {
    const [user] = await tx.select().from(users).where(eq(users.id, 1));
    if (user) {
        throw new Error('User already exists');
    }
    const result = await tx.update(users).set({ name: 'John' }).where(eq(users.id, 1)).returning({ id: users.id });
    return result;
});

if (error) {
    console.log('Transaction failed:', error);
} else {
    console.log('Transaction successful:', data);
}
```

### 表格查询（withTableQuery）

集成分页、排序、过滤、软删除和计数功能的表格数据处理方案。

```typescript
import { db } from './db';
import { users } from './schema';
import { withTableQuery } from 'drizzle-with';

const qb = db.select().from(users).$dynamic();

const result = await withTableQuery(qb, {
    // Sorting configuration
    sorting: [{ id: 'createdAt', desc: true }],

    // Filter conditions
    filters: [
        { id: 'name', op: 'like', value: 'John' },
        { id: 'status', op: 'eq', value: 'active' },
    ],

    // Pagination configuration
    pagination: {
        pageIndex: 1,
        pageSize: 20,
    },

    // Soft delete configuration
    softDelete: {
        atColumn: 'deletedAt',
        enabled: true,
    },
});

console.log(result.rows); // Query results
console.log(result.meta); // Metadata (including pagination info and total count)
```

### 工具函数

```typescript
import { snakeToCamel, camelToSnake, lower } from 'drizzle-with';

// Name conversion
const camelCase = snakeToCamel('user_name'); // 'userName'
const snakeCase = camelToSnake('userName'); // 'user_name'

// Column to lowercase (for queries)
const query = await db
    .select()
    .from(users)
    .where(eq(lower(users.email), email.toLowerCase()));
```

## 类型支持

drizzle-with 提供完整的 TypeScript 类型支持：

```typescript
import type { Pagination, SortingOption, Filters, SoftDeleteOptions, TableQueryOptions } from 'drizzle-with';

// Pagination type
const pagination: Pagination = {
    pageIndex: 1,
    pageSize: 10,
};

// Sorting type
const sorting: SortingOption[] = [{ id: 'name', desc: false }];

// Filter type
const filters: Filters = [{ id: 'status', op: 'eq', value: 'active' }];
```

## 许可证

MIT @ [drizzle-with](https://github.com/the-content/drizzle-with)

## 贡献

欢迎提交 Issue 和 Pull Request！

---

<p align="center">
  用 ❤️ 为 <a href="https://github.com/drizzle-team/drizzle-orm">Drizzle ORM</a> 打造
</p>
