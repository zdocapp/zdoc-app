<h1 align="center">
  <a href="https://gofiber.io">
    <picture>
      <source height="125" media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/gofiber/docs/master/static/img/logo-dark.svg">
      <img height="125" alt="Fiber" src="https://raw.githubusercontent.com/gofiber/docs/master/static/img/logo.svg">
    </picture>
  </a>
  <br>
  <a href="https://pkg.go.dev/github.com/gofiber/fiber/v3#pkg-overview">
    <img src="https://img.shields.io/badge/%F0%9F%93%9A%20godoc-pkg-00ACD7.svg?color=00ACD7&style=flat-square">
  </a>
  <a href="https://goreportcard.com/report/github.com/gofiber/fiber/v3">
    <img src="https://img.shields.io/badge/%F0%9F%93%9D%20goreport-A%2B-75C46B?style=flat-square">
  </a>
  <a href="https://codecov.io/gh/gofiber/fiber" >
   <img alt="Codecov" src="https://img.shields.io/codecov/c/github/gofiber/fiber?token=3Cr92CwaPQ&style=flat-square&logo=codecov&label=codecov">
 </a>
  <a href="https://github.com/gofiber/fiber/actions?query=workflow%3ATest">
    <img src="https://img.shields.io/github/actions/workflow/status/gofiber/fiber/test.yml?branch=main&label=%F0%9F%A7%AA%20tests&style=flat-square&color=75C46B">
  </a>
  <a href="https://gofiber.github.io/fiber/benchmarks/">
    <img src="https://img.shields.io/badge/%F0%9F%93%8A%20benchmarks-charts-00ACD7.svg?style=flat-square">
  </a>
    <a href="https://docs.gofiber.io">
    <img src="https://img.shields.io/badge/%F0%9F%92%A1%20fiber-docs-00ACD7.svg?style=flat-square">
  </a>
  <a href="https://gofiber.io/discord">
    <img src="https://img.shields.io/discord/704680098577514527?style=flat-square&label=%F0%9F%92%AC%20discord&color=00ACD7">
  </a>
  <a href="https://github.com/sponsors/gofiber">
    <img src="https://img.shields.io/github/sponsors/gofiber?style=flat-square&label=%E2%AD%90%20sponsors&color=ec6cb9">
  </a>
</h1>

<p align="center">
  <em><b>Fiber</b> 是一款受 <a href="https://github.com/expressjs/express">Express</a> 启发的 <b>Web 框架</b>，构建于 <a href="https://github.com/valyala/fasthttp">Fasthttp</a> 之上——后者是 <a href="https://go.dev/doc/">Go</a> 生态中<b>最快</b>的 HTTP 引擎。它在设计上兼顾<a href="https://docs.gofiber.io/#zero-allocation"><b>零内存分配</b></a>与<b>性能</b>，旨在<b>简化</b>并加速开发。</em>
</p>

---
<!-- skip-docs -->
<p align="center">
  <a href="https://github.com/sponsors/gofiber">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/badge/OFFICIAL%20SPONSORS.png?variant=outline&color=ffffff&logo=github&logoColor=ffffff">
      <img alt="官方赞助商" src="https://shieldcn.dev/badge/OFFICIAL%20SPONSORS.png?variant=outline&color=000000&logo=github&logoColor=000000">
    </picture>
  </a>
</p>
<p align="center">
  <a href="https://www.coderabbit.ai/?utm_source=gofiber&utm_medium=sponsor&utm_content=homepage">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://www.coderabbit.ai/images/logo-dark.svg">
      <img width="280" height="52" alt="CodeRabbit" src="https://www.coderabbit.ai/images/logo-orange.svg">
    </picture>
  </a>
</p>
<p align="center">
  <a href="https://blacksmith.sh/?utm_source=gofiber&utm_medium=sponsor&utm_content=readme">
    <img width="280" height="96" alt="Blacksmith" src="https://raw.githubusercontent.com/gofiber/.github/main/assets/sponsors/blacksmith.png">
  </a>
</p>
<p align="center">
  <sub><b>工具赞助商</b> — 通过免费 IDE 许可证和 AI 额度支持 Fiber</sub>
</p>
<p align="center">
  <a href="https://www.jetbrains.com/?from=gofiber" title="JetBrains - IDE licenses"><img width="36" height="36" alt="JetBrains" src="https://github.com/JetBrains.png?size=72"></a>
  &nbsp;
  <a href="https://openai.com/?utm_source=gofiber&utm_medium=sponsor&utm_content=readme" title="OpenAI - AI credits"><img width="36" height="36" alt="OpenAI" src="https://github.com/openai.png?size=72"></a>
  &nbsp;
  <a href="https://www.anthropic.com/?utm_source=gofiber&utm_medium=sponsor&utm_content=readme" title="Anthropic - AI credits"><img width="36" height="36" alt="Anthropic" src="https://github.com/anthropics.png?size=72"></a>
</p>

---
<!-- skip-docs -->
## ⚙️ 安装

Fiber 运行需要 **Go 1.26 或更高版本**。如需安装或升级 Go，请访问 [Go 官方下载页面](https://go.dev/dl/)。要开始搭建项目，先为项目创建一个新目录并进入其中。然后在终端执行以下命令，通过 Go modules 初始化项目：

```bash
go mod init github.com/your/repo
```

如需了解更多关于 Go modules 及其工作方式的信息，可阅读[使用 Go Modules](https://go.dev/blog/using-go-modules) 博客文章。

项目搭建完成后，即可使用 `go get` 命令安装 Fiber：

```bash
go get -u github.com/gofiber/fiber/v3
```

该命令会获取 Fiber 包，并将其添加到项目依赖中。

## 🚚 迁移

从 Fiber `v2` 迁移而来？[Fiber CLI](https://github.com/gofiber/cli) 可以帮你将项目迁移到 `v3`。安装后，在项目目录中运行 `migrate` 命令：

```bash
go install github.com/gofiber/cli/fiber@latest
fiber migrate --to v3
```

审查改动，随后运行测试。运行 `fiber migrate --help` 查看全部选项；关于 `v3` 中的变更，请参阅[迁移指南](https://docs.gofiber.io/whats_new#-migration-guide)。

## ⚡️ 快速开始

以下 Web 服务器在根路径上响应 "Hello, World 👋!"。它展示了 Fiber 的核心概念：初始化应用、定义路由并启动服务器。

```go title="Example"
package main

import (
    "log"

    "github.com/gofiber/fiber/v3"
)

func main() {
    // Initialize a new Fiber app
    app := fiber.New()

    // Define a route for the GET method on the root path '/'
    app.Get("/", func(c fiber.Ctx) error {
        // Send a string response to the client
        return c.SendString("Hello, World 👋!")
    })

    // Start the server on port 3000
    log.Fatal(app.Listen(":3000"))
}
```

运行该 Go 程序，并在浏览器中访问 `http://localhost:3000` 即可看到消息。

## 零内存分配

Fiber 针对**高性能**做了优化，这意味着从 **fiber.Ctx** 返回的值默认并**不**是不可变的，并且**会**在多个请求之间复用。一般来说，你**必须**只在处理器内部使用上下文中的值，**绝不能**保留任何引用。一旦从处理器返回，从上下文中获取的任何值都将在后续请求中被复用。详情请访问我们的[文档](https://docs.gofiber.io/#zero-allocation)。

## 🤖 基准测试

这些测试由 [TechEmpower](https://www.techempower.com/benchmarks/#section=data-r19&hw=ph&test=plaintext) 执行。如需查看全部结果，请访问我们的 [Wiki](https://docs.gofiber.io/extra/benchmarks)。

<p float="left" align="middle">
  <img src="https://raw.githubusercontent.com/gofiber/docs/master/static/img/v3/plaintext.png" width="49%">
  <img src="https://raw.githubusercontent.com/gofiber/docs/master/static/img/v3/json.png" width="49%">
</p>

## 🎯 特性

- 健壮的[路由](https://docs.gofiber.io/guide/routing)
- 提供[静态文件](https://docs.gofiber.io/api/app#static)服务
- 极致的[性能](https://docs.gofiber.io/extra/benchmarks)
- 低[内存](https://docs.gofiber.io/extra/benchmarks)占用
- [API 接口](https://docs.gofiber.io/api/ctx)
- [中间件](https://docs.gofiber.io/category/-middleware)与 [Next](https://docs.gofiber.io/api/ctx#next) 支持
- 快速的[服务端编程](https://dev.to/koddr/welcome-to-fiber-an-express-js-styled-fastest-web-framework-written-with-on-golang-497)
- [模板引擎](https://github.com/gofiber/template)
- [WebSocket 支持](https://docs.gofiber.io/contrib/websocket)
- [Socket.io 支持](https://docs.gofiber.io/contrib/socketio)
- [Server-Sent Events](https://docs.gofiber.io/middleware/sse)
- [限流](https://docs.gofiber.io/middleware/limiter)
- 更多特性，[探索 Fiber](https://docs.gofiber.io/)

## 💡 设计哲学

从 [Node.js](https://nodejs.org/en/about/) 转向 [Go](https://go.dev/doc/) 的新手在开始构建 Web 应用或微服务之前，都要经历一段学习曲线。Fiber 作为一款 **Web 框架**，秉持**极简主义**理念并遵循 **UNIX 哲学**设计，让新加入的 Go 开发者能够在友好、可信的氛围中快速进入 Go 的世界。

Fiber **受启发**于 Express——互联网上最流行的 Web 框架。我们结合了 Express 的**易用性**与 Go 的**原始性能**。如果你曾用 Node.js 实现过 Web 应用（*使用 Express 或类似框架*），那么许多方法和原则对你来说都会**非常熟悉**。

我们在 [issues](https://github.com/gofiber/fiber/issues)、Discord [频道](https://gofiber.io/discord) *以及整个互联网*上**倾听**用户的声音，旨在打造一款**快速**、**灵活**且**友好**的 Go Web 框架，适用于**任何**任务、**截止时间**和开发者**水平**！就像 Express 在 JavaScript 世界中所做的那样。

## ⚠️ 限制

- 由于 Fiber 使用了 unsafe，该库可能无法始终与最新版 Go 保持兼容。Fiber v3 已在 Go 1.26 及以上版本中测试通过。
- 当你在路由器上注册通用的 `net/http` 处理器时，Fiber 会自动适配其签名；若需要桥接整个应用或 `net/http` 中间件，仍可使用 [adaptor 中间件](https://docs.gofiber.io/middleware/adaptor/)。

### net/http 兼容性

Fiber 可以与标准库协同使用。路由器直接接受现有的 `net/http` 处理器，甚至兼容原生的 `fasthttp.RequestHandler` 回调，因此你无需手动包装即可接入遗留端点：

```go
package main

import (
    "log"
    "net/http"

    "github.com/gofiber/fiber/v3"
)

func main() {
    httpHandler := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        if _, err := w.Write([]byte("served by net/http")); err != nil {
            panic(err)
        }
    })

    app := fiber.New()
    app.Get("/", httpHandler)

    // Start the server on port 3000
    log.Fatal(app.Listen(":3000"))
}
```

当你需要转换整个应用或复用 `net/http` 中间件链时，请依赖 [adaptor 中间件](https://docs.gofiber.io/middleware/adaptor/)。它以双向方式转换处理器和中间件，甚至允许你将 Fiber 应用挂载到 `net/http` 服务器中。

### Express 风格的处理器

Fiber 还适配运行在轻量级 `fiber.Req` 和 `fiber.Res` 辅助接口上的 Express 风格回调。这样你可以将受 Express 启发的代码库中的中间件和路由处理器移植过来，同时保留 Fiber 路由器的特性：

```go
// Middleware with an error-returning next callback (3-argument). Register
// middleware before the routes it should run for: handlers run in order
app.Use(func(req fiber.Req, res fiber.Res, next func() error) error {
    if req.IP() == "192.168.1.254" {
        return res.SendStatus(fiber.StatusForbidden)
    }
    return next()
})

// Middleware with a no-arg next callback (3-argument)
app.Use(func(req fiber.Req, res fiber.Res, next func()) {
    if req.Get("X-Skip") == "true" {
        return // stop the chain without calling next
    }
    next()
})

// Request/response handlers (2-argument)
app.Get("/", func(req fiber.Req, res fiber.Res) error {
    return res.SendString("Hello from Express-style handlers!")
})
```

> **Note:** 适配后的 `net/http` 处理器仍按标准库语义运行。它们无法访问 `fiber.Ctx` 的特性，并且会带来兼容层的开销，因此原生的 `fiber.Handler` 回调仍能提供最佳性能。

## 👀 示例

以下列出了一些常见示例。如需查看更多代码示例，请访问我们的 [Recipes 仓库](https://github.com/gofiber/recipes) 或托管的 [API 文档](https://docs.gofiber.io)。

### 📖 [**基础路由**](https://docs.gofiber.io/#basic-routing)

```go title="Example"
package main

import (
    "fmt"
    "log"

    "github.com/gofiber/fiber/v3"
)

func main() {
    app := fiber.New()

    // GET /api/register
    app.Get("/api/*", func(c fiber.Ctx) error {
        msg := fmt.Sprintf("✋ %s", c.Params("*"))
        return c.SendString(msg) // => ✋ register
    })

    // GET /flights/LAX-SFO
    app.Get("/flights/:from-:to", func(c fiber.Ctx) error {
        msg := fmt.Sprintf("💸 From: %s, To: %s", c.Params("from"), c.Params("to"))
        return c.SendString(msg) // => 💸 From: LAX, To: SFO
    })

    // GET /dictionary.txt
    app.Get("/:file.:ext", func(c fiber.Ctx) error {
        msg := fmt.Sprintf("📃 %s.%s", c.Params("file"), c.Params("ext"))
        return c.SendString(msg) // => 📃 dictionary.txt
    })

    // GET /john/75
    app.Get("/:name/:age/:gender?", func(c fiber.Ctx) error {
        msg := fmt.Sprintf("👴 %s is %s years old", c.Params("name"), c.Params("age"))
        return c.SendString(msg) // => 👴 john is 75 years old
    })

    // GET /john
    app.Get("/:name", func(c fiber.Ctx) error {
        msg := fmt.Sprintf("Hello, %s 👋!", c.Params("name"))
        return c.SendString(msg) // => Hello john 👋!
    })

    log.Fatal(app.Listen(":3000"))
}
```

#### 📖 [**路由命名**](https://docs.gofiber.io/api/app#name)

```go title="Example"
package main

import (
    "encoding/json"
    "fmt"
    "log"

    "github.com/gofiber/fiber/v3"
)

func main() {
    app := fiber.New()

    app.Get("/api/*", func(c fiber.Ctx) error {
        msg := fmt.Sprintf("✋ %s", c.Params("*"))
        return c.SendString(msg) // => ✋ register
    }).Name("api")

    route := app.GetRoute("api")

    data, _ := json.MarshalIndent(route, "", "  ")
    fmt.Println(string(data))
    // Prints:
    // {
    //   "params": [
    //     "*1"
    //   ],
    //   "method": "GET",
    //   "name": "api",
    //   "path": "/api/*"
    // }

    log.Fatal(app.Listen(":3000"))
}
```

#### 📖 [**提供静态文件服务**](https://docs.gofiber.io/api/app#static)

```go title="Example"
package main

import (
    "log"

    "github.com/gofiber/fiber/v3"
    "github.com/gofiber/fiber/v3/middleware/static"
)

func main() {
    app := fiber.New()

    // Serve static files from the "./public" directory
    app.Get("/*", static.New("./public"))
    // => http://localhost:3000/js/script.js
    // => http://localhost:3000/css/style.css

    app.Get("/prefix*", static.New("./public"))
    // => http://localhost:3000/prefix/js/script.js
    // => http://localhost:3000/prefix/css/style.css

    // Serve a single file for any unmatched routes
    app.Get("*", static.New("./public/index.html"))
    // => http://localhost:3000/any/path/shows/index.html

    log.Fatal(app.Listen(":3000"))
}
```

#### 📖 [**中间件与 Next**](https://docs.gofiber.io/api/ctx#next)

```go title="Example"
package main

import (
    "fmt"
    "log"

    "github.com/gofiber/fiber/v3"
)

func main() {
    app := fiber.New()

    // Middleware that matches any route
    app.Use(func(c fiber.Ctx) error {
        fmt.Println("🥇 First handler")
        return c.Next()
    })

    // Middleware that matches all routes starting with /api
    app.Use("/api", func(c fiber.Ctx) error {
        fmt.Println("🥈 Second handler")
        return c.Next()
    })

    // GET /api/list
    app.Get("/api/list", func(c fiber.Ctx) error {
        fmt.Println("🥉 Last handler")
        return c.SendString("Hello, World 👋!")
    })

    log.Fatal(app.Listen(":3000"))
}
```

<details>
  <summary>📚 查看更多代码示例</summary>

### 视图引擎

📖 [Config](https://docs.gofiber.io/api/fiber#config)
📖 [Engines](https://github.com/gofiber/template)
📖 [Render](https://docs.gofiber.io/api/ctx#render)

未设置视图引擎时，Fiber 默认使用 [html/template](https://pkg.go.dev/html/template/)。

如果你想执行模板片段（partials），或使用 [amber](https://github.com/eknkc/amber)、[handlebars](https://github.com/aymerick/raymond)、[mustache](https://github.com/cbroglie/mustache)、[pug](https://github.com/Joker/jade) 等其他引擎，请查看我们支持多种视图引擎的 [Template](https://github.com/gofiber/template) 包。

```go title="Example"
package main

import (
    "log"

    "github.com/gofiber/fiber/v3"
    "github.com/gofiber/template/pug/v3"
)

func main() {
    // Initialize a new Fiber app with Pug template engine
    app := fiber.New(fiber.Config{
        Views: pug.New("./views", ".pug"),
    })

    // Define a route that renders the "home.pug" template
    app.Get("/", func(c fiber.Ctx) error {
        return c.Render("home", fiber.Map{
            "title": "Homepage",
            "year":  1999,
        })
    })

    log.Fatal(app.Listen(":3000"))
}
```

### 将路由分组为链式结构

📖 [Group](https://docs.gofiber.io/api/app#group)

```go title="Example"
package main

import (
    "log"

    "github.com/gofiber/fiber/v3"
)

func middleware(c fiber.Ctx) error {
    log.Println("Middleware executed")
    return c.Next()
}

func handler(c fiber.Ctx) error {
    return c.SendString("Handler response")
}

func main() {
    app := fiber.New()

    // Root API group with middleware
    api := app.Group("/api", middleware) // /api

    // API v1 routes
    v1 := api.Group("/v1", middleware) // /api/v1
    v1.Get("/list", handler)           // /api/v1/list
    v1.Get("/user", handler)           // /api/v1/user

    // API v2 routes
    v2 := api.Group("/v2", middleware) // /api/v2
    v2.Get("/list", handler)           // /api/v2/list
    v2.Get("/user", handler)           // /api/v2/user

    log.Fatal(app.Listen(":3000"))
}
```

### 日志中间件

📖 [Logger](https://docs.gofiber.io/middleware/logger)

```go title="Example"
package main

import (
    "log"

    "github.com/gofiber/fiber/v3"
    "github.com/gofiber/fiber/v3/middleware/logger"
)

func main() {
    app := fiber.New()

    // Use Logger middleware
    app.Use(logger.New())

    // Define routes
    app.Get("/", func(c fiber.Ctx) error {
        return c.SendString("Hello, Logger!")
    })

    log.Fatal(app.Listen(":3000"))
}
```

### 跨域资源共享（CORS）

📖 [CORS](https://docs.gofiber.io/middleware/cors)

```go title="Example"
package main

import (
    "log"

    "github.com/gofiber/fiber/v3"
    "github.com/gofiber/fiber/v3/middleware/cors"
)

func main() {
    app := fiber.New()

    // Use CORS middleware with default settings
    app.Use(cors.New())

    // Define routes
    app.Get("/", func(c fiber.Ctx) error {
        return c.SendString("CORS enabled!")
    })

    log.Fatal(app.Listen(":3000"))
}
```

通过在 `Origin` 头中传入任意域名来检查 CORS：

```bash
curl -H "Origin: http://example.com" --verbose http://localhost:3000
```

### 自定义 404 响应

📖 [Custom 404 responses](https://docs.gofiber.io/extra/faq#how-do-i-handle-custom-404-responses)

```go title="Example"
package main

import (
    "log"

    "github.com/gofiber/fiber/v3"
    "github.com/gofiber/fiber/v3/middleware/static"
)

func main() {
    app := fiber.New()

    // Define routes
    app.Get("/demo", func(c fiber.Ctx) error {
        return c.SendString("This is a demo page!")
    })

    app.Post("/register", func(c fiber.Ctx) error {
        return c.SendString("Registration successful!")
    })

    app.Get("/*", static.New("./public"))

    // Middleware to handle 404 Not Found
    app.Use(func(c fiber.Ctx) error {
        return c.SendStatus(fiber.StatusNotFound) // => 404 "Not Found"
    })

    log.Fatal(app.Listen(":3000"))
}
```

### JSON 响应

📖 [JSON](https://docs.gofiber.io/api/ctx#json)

```go title="Example"
package main

import (
    "log"

    "github.com/gofiber/fiber/v3"
)

type User struct {
    Name string `json:"name"`
    Age  int    `json:"age"`
}

func main() {
    app := fiber.New()

    // Route that returns a JSON object
    app.Get("/user", func(c fiber.Ctx) error {
        return c.JSON(&User{"John", 20})
        // => {"name":"John", "age":20}
    })

    // Route that returns a JSON map
    app.Get("/json", func(c fiber.Ctx) error {
        return c.JSON(fiber.Map{
            "success": true,
            "message": "Hi John!",
        })
        // => {"success":true, "message":"Hi John!"}
    })

    log.Fatal(app.Listen(":3000"))
}
```

### WebSocket 升级

📖 [Websocket](https://docs.gofiber.io/contrib/websocket)

```go title="Example"
package main

import (
    "log"

    "github.com/gofiber/contrib/v3/websocket"
    "github.com/gofiber/fiber/v3"
)

func main() {
    app := fiber.New()

    // WebSocket route
    app.Get("/ws", websocket.New(func(c *websocket.Conn) {
        defer c.Close()
        // Without a limit, one message can be as large as the client wants:
        // ReadMessage buffers all of it
        c.SetReadLimit(64 << 10) // 64 KiB
        for {
            // Read message from client
            mt, msg, err := c.ReadMessage()
            if err != nil {
                log.Println("read:", err)
                break
            }
            log.Printf("recv: %q", msg) // %q: a client message can carry line breaks and terminal escapes

            // Write message back to client
            err = c.WriteMessage(mt, msg)
            if err != nil {
                log.Println("write:", err)
                break
            }
        }
    }))

    log.Fatal(app.Listen(":3000"))
    // Connect via WebSocket at ws://localhost:3000/ws
}
```

### Server-Sent Events

📖 [More Info](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events)

```go title="Example"
package main

import (
    "bufio"
    "fmt"
    "log"
    "time"

    "github.com/gofiber/fiber/v3"
)

func main() {
    app := fiber.New()

    // Server-Sent Events route
    app.Get("/sse", func(c fiber.Ctx) error {
        c.Set("Content-Type", "text/event-stream")
        c.Set("Cache-Control", "no-cache")

        return c.SendStreamWriter(func(w *bufio.Writer) {
            var i int
            for {
                i++
                msg := fmt.Sprintf("%d - the time is %v", i, time.Now())
                fmt.Fprintf(w, "data: Message: %s\n\n", msg)
                fmt.Println(msg)

                // Stop once the client is gone: a loop that ignores this error
                // keeps its goroutine running after every disconnect
                if err := w.Flush(); err != nil {
                    return
                }
                time.Sleep(5 * time.Second)
            }
        })
    })

    log.Fatal(app.Listen(":3000"))
}
```

### Recover 中间件

📖 [Recover](https://docs.gofiber.io/middleware/recover)

```go title="Example"
package main

import (
    "log"

    "github.com/gofiber/fiber/v3"
    "github.com/gofiber/fiber/v3/middleware/recover"
)

func main() {
    app := fiber.New()

    // Use Recover middleware to handle panics gracefully
    app.Use(recover.New())

    // Route that intentionally panics
    app.Get("/", func(c fiber.Ctx) error {
        panic("normally this would crash your app")
    })

    log.Fatal(app.Listen(":3000"))
}
```

### 使用可信代理

📖 [Config](https://docs.gofiber.io/api/fiber#config)

```go title="Example"
package main

import (
    "log"

    "github.com/gofiber/fiber/v3"
)

func main() {
    app := fiber.New(fiber.Config{
        // Configure trusted proxies - WARNING: Only trust proxies you control
        // Using TrustProxy: true with unrestricted IPs can lead to IP spoofing
        TrustProxy: true,
        TrustProxyConfig: fiber.TrustProxyConfig{
            // The address of your reverse proxy. Trusting whole private ranges lets
            // any host in them, not only the proxy, set the client IP
            Proxies: []string{"10.0.0.10"},
        },
        ProxyHeader: fiber.HeaderXForwardedFor,
        // Resolve one client IP from the X-Forwarded-For chain instead of the raw header
        EnableIPValidation: true,
    })

    // Define routes
    app.Get("/", func(c fiber.Ctx) error {
        return c.SendString("Trusted Proxy Configured!")
    })

    log.Fatal(app.Listen(":3000"))
}
```

</details>

## 🧬 内置中间件

以下是 Fiber 框架内置的中间件列表。

| 中间件                                                                                | 说明                                                                                                                                                                     |
|--------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| [adaptor](https://github.com/gofiber/fiber/tree/main/middleware/adaptor)             | net/http 处理器与 Fiber 请求处理器之间的双向转换器。                                                                                                                         |
| [basicauth](https://github.com/gofiber/fiber/tree/main/middleware/basicauth)         | 提供 HTTP 基本认证。凭据有效时调用下一个处理器；凭据缺失或无效时返回 401 Unauthorized。                                                                                      |
| [cache](https://github.com/gofiber/fiber/tree/main/middleware/cache)                 | 拦截并缓存 HTTP 响应。                                                                                                                                                     |
| [compress](https://github.com/gofiber/fiber/tree/main/middleware/compress)           | Fiber 的压缩中间件，支持 `deflate`、`gzip`、`brotli` 和 `zstd`。                                                                                                         |
| [cors](https://github.com/gofiber/fiber/tree/main/middleware/cors)                   | 通过多种选项启用跨域资源共享（CORS）。                                                                                                                                       |
| [csrf](https://github.com/gofiber/fiber/tree/main/middleware/csrf)                   | 防范 CSRF 攻击。                                                                                                                                                         |
| [deprecation](https://github.com/gofiber/fiber/tree/main/middleware/deprecation)     | 通过 `Deprecation`（RFC 9745）和 `Sunset`（RFC 8594）响应头及其 `Link` 关系将路由标记为已废弃。                                                                              |
| [earlydata](https://github.com/gofiber/fiber/tree/main/middleware/earlydata)         | 添加对 TLS 1.3 early data（"0-RTT"）特性的支持。                                                                                                                         |
| [encryptcookie](https://github.com/gofiber/fiber/tree/main/middleware/encryptcookie) | 加密 Cookie 值的加密中间件。                                                                                                                                               |
| [envvar](https://github.com/gofiber/fiber/tree/main/middleware/envvar)               | 提供可选配置，将环境变量暴露出来。                                                                                                                                           |
| [etag](https://github.com/gofiber/fiber/tree/main/middleware/etag)                   | 提升缓存效率并节省带宽：内容未改变时，Web 服务器无需重新发送完整响应。                                                                                                        |
| [expvar](https://github.com/gofiber/fiber/tree/main/middleware/expvar)               | 通过其 HTTP 服务器以 JSON 格式提供运行时暴露的变量。                                                                                                                         |
| [favicon](https://github.com/gofiber/fiber/tree/main/middleware/favicon)             | 忽略日志中的 favicon；若提供了文件路径，则从内存中提供 favicon。                                                                                                             |
| [healthcheck](https://github.com/gofiber/fiber/tree/main/middleware/healthcheck)     | Fiber 的存活与就绪探针。                                                                                                                                                    |
| [helmet](https://github.com/gofiber/fiber/tree/main/middleware/helmet)               | 通过设置各种 HTTP 头来保护你的应用安全。                                                                                                                                      |
| [hostauthorization](https://github.com/gofiber/fiber/tree/main/middleware/hostauthorization) | 依据可配置的白名单校验 Host 头，防范 DNS 重绑定攻击。                                                                                                                        |
| [idempotency](https://github.com/gofiber/fiber/tree/main/middleware/idempotency)     | 支持容错 API，使重复请求不会在服务端错误地重复执行同一操作。                                                                                                                   |
| [ipfilter](https://github.com/gofiber/fiber/tree/main/middleware/ipfilter)           | 依据地址列表和 CIDR 范围，按客户端 IP 地址允许或拒绝请求。                                                                                                                     |
| [keyauth](https://github.com/gofiber/fiber/tree/main/middleware/keyauth)             | 添加基于密钥的认证支持。                                                                                                                                                     |
| [limiter](https://github.com/gofiber/fiber/tree/main/middleware/limiter)             | 为 Fiber 添加限流支持，用于限制对公共 API 和/或密码重置等端点的重复请求。                                                                                                       |
| [logger](https://github.com/gofiber/fiber/tree/main/middleware/logger)               | HTTP 请求/响应日志记录器。                                                                                                                                                   |
| [openapi](https://github.com/gofiber/fiber/tree/main/middleware/openapi)             | 基于已注册路由生成 OpenAPI 规范，并通过 Swagger UI 页面提供服务。                                                                                                             |
| [paginate](https://github.com/gofiber/fiber/tree/main/middleware/paginate)           | 从查询字符串中提取分页参数。支持基于页码、基于偏移量和基于游标的分页，以及多字段排序。                                                                                            |
| [pprof](https://github.com/gofiber/fiber/tree/main/middleware/pprof)                 | 以 pprof 格式提供运行时性能剖析数据。                                                                                                                                         |
| [proxy](https://github.com/gofiber/fiber/tree/main/middleware/proxy)                 | 允许将请求代理到多个服务器。                                                                                                                                                 |
| [recover](https://github.com/gofiber/fiber/tree/main/middleware/recover)             | 从调用链任意位置的 panic 中恢复，并将控制权交给集中的 ErrorHandler。                                                                                                            |
| [redirect](https://github.com/gofiber/fiber/tree/main/middleware/redirect)           | 重定向中间件。                                                                                                                                                             |
| [requestid](https://github.com/gofiber/fiber/tree/main/middleware/requestid)         | 为每个请求添加请求 ID。                                                                                                                                                     |
| [responsetime](https://github.com/gofiber/fiber/tree/main/middleware/responsetime)   | 测量请求处理时长，并将其写入可配置的响应头。                                                                                                                                  |
| [rewrite](https://github.com/gofiber/fiber/tree/main/middleware/rewrite)             | 按给定规则重写 URL 路径。有助于向后兼容，或仅用于创建更简洁、更具描述性的链接。                                                                                                                               |
| [session](https://github.com/gofiber/fiber/tree/main/middleware/session)             | 会话中间件。注意：该中间件使用我们的 Storage 包。                                                                                                                             |
| [skip](https://github.com/gofiber/fiber/tree/main/middleware/skip)                   | 跳过中间件：当判定谓词为真时跳过被包装的处理器。                                                                                                                                  |
| [static](https://github.com/gofiber/fiber/tree/main/middleware/static)               | Fiber 的静态文件中间件，用于提供 **图片**、**CSS** 和 **JavaScript** 等静态文件。                                                                                          |
| [timeout](https://github.com/gofiber/fiber/tree/main/middleware/timeout)             | 为请求设置最长处理时间；超过时间时转交 ErrorHandler 处理。                                                                                                                     |

## 🧬 外部中间件

由 [Fiber 团队](https://github.com/orgs/gofiber/people)维护、单独托管的中间件模块列表。

| 中间件                                             | 说明                                                                                                       |
| :------------------------------------------------ | :-------------------------------------------------------------------------------------------------------- |
| [contrib](https://github.com/gofiber/contrib)      | 第三方中间件                                                                                                |
| [storage](https://github.com/gofiber/storage)      | 预置的存储驱动，实现 Storage 接口，设计用于配合各类 Fiber 中间件使用。                                                          |
| [template](https://github.com/gofiber/template)    | 该包包含 9 种可与 Fiber 配合使用的模板引擎。                                                                  |

## 🕶️ Awesome 列表

更多文章、中间件、示例或工具，请查看我们的 [awesome 列表](https://github.com/gofiber/awesome-fiber)。

## 🧩 Agent Skills

[gofiber/skills](https://github.com/gofiber/skills) 插件可帮助编码代理编写 Fiber v3 代码，并将应用从 v2 迁移。

```bash
# Claude Code
claude plugin marketplace add gofiber/skills
claude plugin install fiber@fiber

# Codex
codex plugin marketplace add gofiber/skills
codex plugin add fiber@fiber
```

## 👍 贡献

如果你想表达**感谢**，和/或支持 `Fiber` 的持续开发：

1. 为项目添加 [GitHub Star](https://github.com/gofiber/fiber/stargazers)。
2. 在 [𝕏（Twitter）](https://x.com/intent/tweet?text=Fiber%20is%20an%20Express%20inspired%20%23web%20%23framework%20built%20on%20top%20of%20Fasthttp%2C%20the%20fastest%20HTTP%20engine%20for%20%23Go.%20Designed%20to%20ease%20things%20up%20for%20%23fast%20development%20with%20zero%20memory%20allocation%20and%20%23performance%20in%20mind%20%F0%9F%9A%80%20https%3A%2F%2Fgithub.com%2Fgofiber%2Ffiber) 上推文介绍本项目。
3. 在 [Medium](https://medium.com/)、[Dev.to](https://dev.to/) 或个人博客上撰写评测或教程。
4. 成为 [GitHub Sponsor](https://github.com/sponsors/gofiber) 支持本项目。

## 💻 开发

在发起 Pull Request 之前，请使用以下 `Makefile` 命令检查你的改动：

- `make help`：显示可用命令。
- `make audit`：执行质量检查。
- `make benchmark`：对代码性能进行基准测试。
- `make coverage`：生成测试覆盖率报告。
- `make format`：自动格式化代码。
- `make lint`：运行 lint 检查。
- `make test`：执行全部测试。
- `make tidy`：整理依赖。

<!-- skip-docs -->
## ☕ 支持者

Fiber 是一个开源项目，依靠捐款支付各项开支，例如域名、GitBook、Netlify 和 serverless 托管费用。如果你想支持 Fiber，请通过 ⭐ [**GitHub Sponsors**](https://github.com/sponsors/gofiber) 赞助本组织。

<!-- sponsors -->

### 📅 月度赞助商

<table>
<tr><td valign="top"><strong>🔥 Fiber Guardian</strong></td><td><a href="https://www.coderabbit.ai/?utm_source=cr_org&amp;utm_medium=github" title="@coderabbitai"><img src="https://github.com/coderabbitai.png" width="50" alt="@coderabbitai" /></a></td></tr>
<tr><td valign="top"><strong>☕ Fiber Supporter</strong></td><td><a href="https://ndole.studio" title="@NdoleStudio"><img src="https://github.com/NdoleStudio.png" width="34" alt="@NdoleStudio" /></a></td></tr>
<tr><td valign="top"><strong>🪴 Fiber Friend</strong></td><td><a href="https://www.kamaslau.com/works?utm_source=github&amp;utm_medium=profile&amp;utm_campaign=always-on" title="@kamaslau"><img src="https://github.com/kamaslau.png" width="32" alt="@kamaslau" /></a></td></tr>
</table>

### 🎁 一次性赞助商

<table>
<tr><td valign="top"><strong>🪴 Fiber Friend</strong></td><td><a href="https://github.com/Gl1tchedPixzl" title="@Gl1tchedPixzl"><img src="https://github.com/Gl1tchedPixzl.png" width="26" alt="@Gl1tchedPixzl" /></a></td></tr>
</table>
<!-- sponsors -->
<!-- skip-docs -->

## 💻 代码贡献者

<a href="https://github.com/gofiber/fiber/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=gofiber/fiber" alt="代码贡献者" style="max-width:100%;">
</a>

## ⭐️ Stargazers

<a href="https://www.star-history.com/?repos=gofiber%2Ffiber&type=date&legend=top-left">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=gofiber/fiber&type=date&theme=dark&legend=top-left" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=gofiber/fiber&type=date&legend=top-left" />
    <img alt="Star 历史趋势图" src="https://api.star-history.com/chart?repos=gofiber/fiber&type=date&legend=top-left" />
  </picture>
</a>

## 🧾 许可证

版权所有 © 2019 至今 [Fenny](https://github.com/fenny) 与[贡献者](https://github.com/gofiber/fiber/graphs/contributors)。`Fiber` 是自由开源软件，依据 [MIT License](https://github.com/gofiber/fiber/blob/main/LICENSE) 授权发布。官方 Logo 由 [Vic Shóstak](https://github.com/koddr) 创作，并以 [Creative Commons](https://creativecommons.org/licenses/by-sa/4.0/) 许可（CC BY-SA 4.0 International）分发。
