# ![Logo](docs/leaf.svg) MongoDB README

欢迎使用 MongoDB！

## 组件

- `mongod` - 数据库服务器。
- `mongos` - 分片路由器。

## 下载 MongoDB

- https://www.mongodb.com/try/download/community
- 使用 Homebrew：`brew tap mongodb/brew`
- 使用 Docker 镜像：`docker pull mongodb/mongodb-community-server`

## 下载 MongoDB Shell

- https://www.mongodb.com/try/download/shell
- 使用 Homebrew：`brew install mongosh`

## 构建

请参阅 [构建 MongoDB](docs/building.md)。

## 运行

要查看命令行选项，请执行：

```bash
$ ./mongod --help
```

要运行单机数据库服务器：

```bash
$ sudo mkdir -p /data/db
$ ./mongod
$
$ # mongosh shell 默认连接到 localhost 和 test 数据库：
$ ./mongosh
test> help
```

## 安装 Compass

你可以使用随 MongoDB 打包的 `install_compass` 脚本来安装 Compass：

```bash
$ ./install_compass
```

这将会下载适用于你平台的 MongoDB Compass 安装包并进行安装。

## 驱动程序

大多数编程语言的客户端驱动程序均可从以下地址获取：
https://docs.mongodb.com/manual/applications/drivers/ 。

## 错误报告

请参阅 https://github.com/mongodb/mongo/wiki/Submit-Bug-Reports 。

## 打包

安装包由 [buildscripts/packager.py](buildscripts/packager.py) 脚本动态创建。这将生成 RPM 和 Debian 安装包。

## 学习 MongoDB

- 文档 - https://docs.mongodb.com/manual/
- 开发者中心 - https://www.mongodb.com/developer/
- MongoDB University - https://learn.mongodb.com

## 云托管 MongoDB

https://www.mongodb.com/cloud/atlas

## 论坛

- https://mongodb.com/community/forums/

  关于使用 MongoDB 的技术问题。

- https://mongodb.com/community/forums/c/server-dev

  关于构建和开发 MongoDB 的技术问题。

## 许可证

MongoDB 是免费的且源代码公开。2018 年 10 月 16 日之前发布的版本采用 AGPL 许可证发布。2018 年 10 月 16 日之后发布的所有版本（包括早期版本的补丁修复）均采用 [Server Side Public License (SSPL) v1](LICENSE-Community.txt) 发布。详情请参阅各个文件，其中会指明每个文件适用的许可证。受 SSPL 约束的文件将在其文件头中注明。
