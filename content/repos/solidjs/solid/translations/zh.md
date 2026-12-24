<p>
  <img src="https://assets.solidjs.com/banner?project=Library&type=core&version=2.0" alt="SolidJS" />
</p>

[![构建状态](https://img.shields.io/github/actions/workflow/status/solidjs/solid/main-ci.yml?branch=main&logo=github&style=for-the-badge)](https://github.com/solidjs/solid/actions/workflows/main-ci.yml)
[![覆盖率状态](https://img.shields.io/coveralls/github/solidjs/solid.svg?style=for-the-badge)](https://coveralls.io/github/solidjs/solid?branch=main)

[![NPM 版本](https://img.shields.io/npm/v/solid-js.svg?style=for-the-badge)](https://www.npmjs.com/package/solid-js)
[![](https://img.shields.io/npm/dm/solid-js.svg?style=for-the-badge)](https://www.npmjs.com/package/solid-js)
[![Discord](https://img.shields.io/discord/722131463138705510?style=for-the-badge)](https://discord.com/invite/solidjs)
[![Subreddit 订阅者](https://img.shields.io/reddit/subreddit-subscribers/solidjs?style=for-the-badge)](https://www.reddit.com/r/solidjs/)

**[官网](https://www.solidjs.com/) • [文档](https://docs.solidjs.com/) • [教程](https://docs.solidjs.com/tutorial) • [演练场](https://playground.solidjs.com/) • [Discord](https://discord.com/invite/solidjs)**

Solid 是一个用于构建用户界面的声明式 JavaScript 库。它不使用 Virtual DOM，而是将模板编译为真实的 DOM 节点，并通过细粒度响应式机制对其进行更新。只需声明状态并在整个应用中使用——当某一部分状态发生变化时，只有依赖它的代码才会重新运行。

## 一览

```tsx
import { createSignal } from "solid-js";
import { render } from "@solidjs/web";

function Counter() {
  const [count, setCount] = createSignal(0);
  const doubled = () => count() * 2;

  // 组件函数体仅运行一次。当 count 变化时，只有 `{doubled()}` 会更新。
  return <button onClick={() => setCount(c => c + 1)}>{doubled()}</button>;
}

render(() => <Counter />, document.getElementById("app")!);
```

欢迎在我们的[演练场](https://playground.solidjs.com/)中亲自体验。

<details>
<summary>原理解析！</summary>

Solid 会在构建时将你的 JSX 编译为真实的 DOM 操作。组件函数在挂载时仅运行一次；响应式是基于表达式的，而非基于重新渲染。`{doubled()}` 表达式会被编译为受追踪的更新逻辑，在 `count()` 变化时仅修改那一个 DOM 位置。

```js
import { template, delegateEvents, insert } from "@solidjs/web";
import { createSignal } from "solid-js";

const _tmpl$ = /*#__PURE__*/ template(`<button>`);

function Counter() {
  const [count, setCount] = createSignal(0);
  const doubled = () => count() * 2;

  return (() => {
    const _el$ = _tmpl$();
    _el$._$$click = () => setCount(c => c + 1);
    insert(_el$, doubled);
    return _el$;
  })();
}
delegateEvents(["click"]);
```

读取操作会在下一个微任务中更新（也可调用 `flush()` 进行同步互操作）。副作用（Effect）被拆分为负责追踪的 `compute` 阶段和产生副作用的 `apply` 阶段——完整模型请参阅[文档](https://docs.solidjs.com)。

</details>

## 核心特性

- 对真实 DOM 进行细粒度更新——无需 Virtual DOM diff。
- 声明式响应式原语（`createSignal`、`createMemo`、`createStore`）。
- 仅渲染一次的组件——你的组件函数只是运行一次的普通 JavaScript 函数。
- 自动依赖追踪——读取响应式状态即自动订阅。
- 微任务批处理更新，并提供 `flush()` 用于同步互操作。
- 一流的异步支持：任何计算都可以返回 `Promise`/`AsyncIterable`，`<Loading>` 即为异步边界。
- 乐观 UI 原语（`createOptimistic`、`createOptimisticStore`）以及结构化的 `action(...)` 变更操作。
- 流式 SSR 与渐进式水合（progressive hydration）。
- TypeScript 优先、JSX 优先，且对 Web Components 友好。
- 通用渲染：通过 [`@solidjs/universal`](packages/universal) 编写自定义渲染器，以适配非 DOM 平台。

## 快速开始

从[模板](https://github.com/solidjs/templates)开始：

```sh
npx degit solidjs/templates/solid-v2/basic my-app
cd my-app
npm install
npm run dev
```

或者将 Solid 添加到现有的 Vite 项目中：

```sh
npm i solid-js @solidjs/web
npm i -D vite @solidjs/vite-plugin
```

```js
// vite.config.ts
import { defineConfig } from "vite";
import solid from "@solidjs/vite-plugin";

export default defineConfig({
  plugins: [solid()]
});
```

并将 TypeScript 指向 Web JSX 类型：

```json
{
  "compilerOptions": {
    "jsx": "preserve",
    "jsxImportSource": "@solidjs/web"
  }
}
```

`solid-js` 负责与渲染器无关的组件类型，而 `@solidjs/web` 和 `@solidjs/h` 等渲染器包则各自维护其 JSX 命名空间与 `jsx-runtime` 类型入口。

### 来自 Solid 1.x？

请阅读[迁移指南](documentation/solid-2.0/MIGRATION.md)。Solid 1.x 在 [`1.x` 分支](https://github.com/solidjs/solid/tree/1.x)上维护，可通过 `npm i solid-js@v1-latest` 安装，其文档位于 [v1.solidjs.com](https://v1.solidjs.com)。

## 面向 LLM / AI 助手

公开 API 与 2.0 之前的任何 Solid 示例均有不同。在生成 Solid 2.0 代码之前，请阅读：

- [`packages/solid/skills/solid-2.0/SKILL.md`](packages/solid/skills/solid-2.0/SKILL.md) —— 入门指南：最重要的三条规则、1.x → 2.0 的修正项以及常用原语，体积不到 8 KB。
- [`packages/solid/CHEATSHEET.md`](packages/solid/CHEATSHEET.md) —— 单页参考速查表；底部列举了与 1.x 相比发生变化的模式。
- [`documentation/solid-2.0/MIGRATION.md`](documentation/solid-2.0/MIGRATION.md) —— 完整迁移指南。
- [docs.solidjs.com](https://docs.solidjs.com) —— 官方文档，提供 `/llms.txt` 和 `/llms-full.txt`。

入门指南和速查表随 `solid-js` npm 包一同发布（`node_modules/solid-js/skills/solid-2.0/SKILL.md`、`node_modules/solid-js/CHEATSHEET.md`；构建时还会将速查表输出为 `solid-2.0-cheatsheet` 技能）。这些包带有 `tanstack-intent` 关键词，因此扫描 `node_modules` 的技能注册表可以自动发现它们。

## 仓库结构

这是一个 PNPM workspaces monorepo。核心运行时（`solid-js`、`@solidjs/signals`、`@solidjs/web`、`@solidjs/universal`、`@solidjs/diagnostics`）始终共享同一版本号。两个编译器在联合发布时共享版本号，而 `@solidjs/h`、`@solidjs/html` 和 `@solidjs/element` 则各自独立进行版本管理。

| 包名                    | 路径                    | 用途                                                                  |
| ----------------------- | ----------------------- | --------------------------------------------------------------------- |
| `solid-js`              | `packages/solid`        | 核心运行时——组件、控制流、Context、水合。                             |
| `@solidjs/signals`      | `packages/signals`      | 响应式原语——signal、memo、effect、store。                             |
| `@solidjs/web`          | `packages/web`          | Web 平台运行时——`render`、`hydrate`、SSR、`Portal`、`dynamic`。       |
| `@solidjs/h`            | `packages/h`            | Hyperscript / JSX 工厂函数。                                          |
| `@solidjs/html`         | `packages/html`         | 免构建的标签模板字面量（tagged template literals）。                  |
| `@solidjs/universal`    | `packages/universal`    | 用于自定义渲染器的通用运行时。                                        |
| `@solidjs/element`      | `packages/element`      | Web Components 封装。                                                 |
| `@solidjs/compiler`     | `packages/compiler`     | 原生 Oxc JSX 编译器。                                                 |
| `@solidjs/babel-plugin` | `packages/babel-plugin` | 用于 JSX 编译的 Babel 插件。                                          |
| `@solidjs/diagnostics`  | `packages/diagnostics`  | 仅用于开发的诊断与归因测试框架，面向测试和智能体。                    |

运行时 DOM 操作位于 `@solidjs/web`（以及 `@solidjs/universal` / `@solidjs/h` / `@solidjs/html`）中。JSX 编译器和 DOM 运行时均托管在本仓库，因此相关 issue 请提交至此处，而非 [DOM Expressions](https://github.com/ryansolid/dom-expressions)。单页 API 参考位于 [`packages/solid/CHEATSHEET.md`](packages/solid/CHEATSHEET.md)，设计说明位于 [`documentation/solid-2.0/`](documentation/solid-2.0/) 下。

## 为什么选择 Solid？

### 高性能

凝聚多年研究成果，专为性能而生——在 [JS Framework Benchmark](https://krausest.github.io/js-framework-benchmark/current.html) 中，Solid 的运行时开销接近经过优化的原生 JavaScript。体积小巧、完全支持 Tree Shaking，在服务端同样飞快。（[了解更多](https://dev.to/ryansolid/thinking-granular-how-is-solidjs-so-performant-4g37)关于 Solid 的性能表现。）

### 功能强大

内置高性能状态管理（Context、Stores、Projections）。异步是计算的一等公民，配有 `<Loading>` / `<Errored>` 边界以及用于重新验证指示器的 `isPending`。当你准备迁移到服务端时，还提供完整的 SSR、流式渲染与渐进式水合支持。

### 务实高效

组件就是普通函数。渲染行为由状态的使用方式决定——无需学习复杂的渲染系统。鼓励但不强制读写分离。

### 生产力出众

基于 JSX 和 TypeScript 构建，深度融入 Vite 生态。贴近底层的抽象让你能够直接操作 DOM。同时拥有不断壮大的[原语库](https://github.com/solidjs-community/solid-primitives)、[组件库](https://kobalte.dev)和构建时工具生态。

## 更多资源

- [文档](https://docs.solidjs.com)
- [教程](https://docs.solidjs.com/tutorial)
- [示例](examples/)
- [演练场](https://playground.solidjs.com/)

## 浏览器支持

SolidJS Core 支持过去 2 年内的现代 Firefox、Safari、Chrome 和 Edge 浏览器（桌面端与移动端）。不支持 IE 及类似的已淘汰浏览器。服务端环境支持 Node LTS、最新版本的 Deno 以及 Cloudflare Worker 运行时。

## 社区

欢迎来 [Discord](https://discord.com/invite/solidjs) 交流。Solid 的维护者们活跃在那里，我们也一直期待新的贡献。

### 贡献者

<a href="https://github.com/solidjs/solid/graphs/contributors"><img src="https://contrib.rocks/image?repo=solidjs/solid" style="max-width:100%;"></a>

### Open Collective

通过捐款支持我们，帮助我们持续推进各项活动。[[参与捐助](https://opencollective.com/solid)]

<a href="https://opencollective.com/solid/backer/0/website" target="_blank"><img src="https://opencollective.com/solid/backer/0/avatar.svg"></a>
<a href="https://opencollective.com/solid/backer/1/website" target="_blank"><img src="https://opencollective.com/solid/backer/1/avatar.svg"></a>
<a href="https://opencollective.com/solid/backer/2/website" target="_blank"><img src="https://opencollective.com/solid/backer/2/avatar.svg"></a>
<a href="https://opencollective.com/solid/backer/3/website" target="_blank"><img src="https://opencollective.com/solid/backer/3/avatar.svg"></a>
<a href="https://opencollective.com/solid/backer/4/website" target="_blank"><img src="https://opencollective.com/solid/backer/4/avatar.svg"></a>
<a href="https://opencollective.com/solid/backer/5/website" target="_blank"><img src="https://opencollective.com/solid/backer/5/avatar.svg"></a>
<a href="https://opencollective.com/solid/backer/6/website" target="_blank"><img src="https://opencollective.com/solid/backer/6/avatar.svg"></a>
<a href="https://opencollective.com/solid/backer/7/website" target="_blank"><img src="https://opencollective.com/solid/backer/7/avatar.svg"></a>
<a href="https://opencollective.com/solid/backer/8/website" target="_blank"><img src="https://opencollective.com/solid/backer/8/avatar.svg"></a>
<a href="https://opencollective.com/solid/backer/9/website" target="_blank"><img src="https://opencollective.com/solid/backer/9/avatar.svg"></a>
<a href="https://opencollective.com/solid/backer/10/website" target="_blank"><img src="https://opencollective.com/solid/backer/10/avatar.svg"></a>

### 赞助商

成为赞助商，将你的徽标及网站链接展示在我们的 GitHub README 上。[[成为赞助商](https://opencollective.com/solid#sponsor)]

<a href="https://opencollective.com/solid/sponsor/0/website" target="_blank"><img src="https://opencollective.com/solid/sponsor/0/avatar.svg"></a>
<a href="https://opencollective.com/solid/sponsor/1/website" target="_blank"><img src="https://opencollective.com/solid/sponsor/1/avatar.svg"></a>
<a href="https://opencollective.com/solid/sponsor/2/website" target="_blank"><img src="https://opencollective.com/solid/sponsor/2/avatar.svg"></a>
<a href="https://opencollective.com/solid/sponsor/3/website" target="_blank"><img src="https://opencollective.com/solid/sponsor/3/avatar.svg"></a>
<a href="https://opencollective.com/solid/sponsor/4/website" target="_blank"><img src="https://opencollective.com/solid/sponsor/4/avatar.svg"></a>
<a href="https://opencollective.com/solid/sponsor/5/website" target="_blank"><img src="https://opencollective.com/solid/sponsor/5/avatar.svg"></a>
<a href="https://opencollective.com/solid/sponsor/6/website" target="_blank"><img src="https://opencollective.com/solid/sponsor/6/avatar.svg"></a>
<a href="https://opencollective.com/solid/sponsor/7/website" target="_blank"><img src="https://opencollective.com/solid/sponsor/7/avatar.svg"></a>
<a href="https://opencollective.com/solid/sponsor/8/website" target="_blank"><img src="https://opencollective.com/solid/sponsor/8/avatar.svg"></a>
<a href="https://opencollective.com/solid/sponsor/9/website" target="_blank"><img src="https://opencollective.com/solid/sponsor/9/avatar.svg"></a>
<a href="https://opencollective.com/solid/sponsor/10/website" target="_blank"><img src="https://opencollective.com/solid/sponsor/10/avatar.svg"></a>
<a href="https://opencollective.com/solid/sponsor/11/website" target="_blank"><img src="https://opencollective.com/solid/sponsor/11/avatar.svg"></a>
<a href="https://opencollective.com/solid/sponsor/12/website" target="_blank"><img src="https://opencollective.com/solid/sponsor/12/avatar.svg"></a>
