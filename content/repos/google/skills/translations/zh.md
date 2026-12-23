# Agent Skills

[![Install via skills.sh](https://img.shields.io/badge/skills.sh-install-green)](https://skills.sh/google/skills)

本仓库包含面向 Google 产品与技术（包括 [Google Cloud](https://cloud.google.com)）的 [Agent Skills](https://agentskills.io/home)。

## 安装

```bash
npx skills add google/skills
```

根据提示选择特定 Skill 或全部 Skill、需要配置的目标智能体，以及安装范围（项目级或全局）。

如果当前环境中没有 `npx`，请先安装包含 `npm` 与 `npx` 的 [Node.js](https://nodejs.org/en/download)。

## 更新 Skills

如需将已安装的 Skill 更新至最新版本，请运行以下命令：

```bash
npx skills update
```

该命令还会提供移除已废弃 Skill 的选项。

## 可用 Skills

<!-- BEGIN SKILLS -->
- **Google Cloud 入门**
  - [**Google Cloud 身份验证与授权（IAM）**](./skills/cloud/google-cloud-recipe-auth)
  - [**Google Cloud 配方：基础架构构建器（Foundation Builder）**](./skills/cloud/google-cloud-recipe-foundation-builder)
  - [**Google Cloud 快速接入（Onboarding）**](./skills/cloud/google-cloud-recipe-onboarding)
- **多产品解决方案 Skills**
  - [**Google Cloud 解决方案架构工作流**](./skills/cloud/google-cloud-solution-architecture)
  - [**Agent Gateway 多智能体安全**](./skills/cloud/google-cloud-solution-multi-agent-security)
  - [**跨云厂商与多数据类型的智能体分析**](./skills/cloud/google-cloud-solution-agentic-analytics-spark-knowledge-catalog)
  - [**无边界开放湖仓一体智能体 AI 系统**](./skills/cloud/google-cloud-solution-agentic-ai-borderless-data-lakehouse)
  - [**在 Google Cloud 上构建并部署 AI 智能体**](./skills/cloud/google-cloud-solution-build-deploy-agents)
  - [**基于 AlloyDB 的动态混合搜索**](./skills/cloud/google-cloud-solution-hybrid-search-alloydb)
  - [**基于 Pub/Sub 的事件驱动解耦**](./skills/cloud/google-cloud-solution-event-driven-decoupling)
  - [**Google Skill 查找器（Google Skill Finder）**](./skills/developers/finding-google-skills)
  - [**Google Cloud 图机器学习（GNN）**](./skills/cloud/google-cloud-solution-graph-ml)
  - [**实时双向多模态流式智能体 AI 解决方案**](./skills/cloud/google-cloud-solution-agentic-ai-bidirectional-streaming)
  - [**将 AI 工作负载迁移至 GKE Inference**](./skills/cloud/google-cloud-solution-guided-gke-ai-migration)
  - [**基于 GKE 与 AlloyDB 的企业级搜索 RAG**](./skills/cloud/google-cloud-solution-rag-enterprise-search-gke-sqldb)
  - [**严格私有应用层的安全多层无服务器 Web 应用**](./skills/cloud/google-cloud-solution-n-tier-serverless-web-app)
  - [**电信网络数字孪生数据就绪度**](./skills/cloud/google-cloud-solution-telco-dtwin-readiness)
- **AI/ML**
  - [**智能体访问审计（Agent Access Audit）**](./skills/cloud/agent-platform-access-audit)
  - [**Agent Platform 告警配置**](./skills/cloud/agent-platform-alert-configuration)
  - [**Agent Platform 自动评估器（Autorater）定制**](./skills/cloud/agent-platform-autorater-customization)
  - [**Agent Platform 端点管理**](./skills/cloud/agent-platform-endpoint-management)
  - [**Agent Platform 评估飞轮（Eval Flywheel）Skill**](./skills/cloud/agent-platform-eval-flywheel)
  - [**Agent Platform 生成式 AI 推理 Skill**](./skills/cloud/agent-platform-inference)
  - [**Agent Platform Model Garden 部署 Skill**](./skills/cloud/agent-platform-deploy)
  - [**Agent Platform 模型注册表管理**](./skills/cloud/agent-platform-model-registry)
  - [**Agent Platform 模型微调**](./skills/cloud/agent-platform-tuning)
  - [**Agent Platform 提示词管理**](./skills/cloud/agent-platform-prompt-management)
  - [**Agent Platform RAG 引擎管理**](./skills/cloud/agent-platform-rag-engine-management)
  - [**Agent Platform 故障排查**](./skills/cloud/agent-platform-troubleshooting)
  - [**Agent Platform 微调任务管理**](./skills/cloud/agent-platform-tuning-management)
  - [**分析 Google Cloud ML Diagnostics 运行记录**](./skills/cloud/mldiagnostics-run-analysis)
  - [**API Gateway 远程 MCP 服务器（公开预览版）**](./skills/cloud/api-gateway-mcp-server)
  - [**将 Apigee 用作 Agent Gateway 服务扩展**](./skills/cloud/apigee-agent-gateway-governance)
  - [**BigQuery AI 与 ML**](./skills/cloud/bigquery-ai-ml)
  - [**捕获实时 Google Cloud ML Diagnostics 性能剖析**](./skills/cloud/mldiagnostics-profile-capture)
  - [**发现 Google Cloud ML Diagnostics 运行记录**](./skills/cloud/mldiagnostics-mlrun-discovery)
  - [**Gemini 平台中的 Gemini API**](./skills/cloud/gemini-api)
  - [**Gemini Enterprise Agent Platform — 托管智能体 API Skill**](./skills/cloud/gemini-agents-api)
  - [**Gemini Interactions API Skill**](./skills/cloud/gemini-interactions-api)
  - [**Gemini 平台架构与工程指南**](./skills/cloud/agent-platform-architecture)
  - [**Genkit Dart**](./skills/cloud/developing-genkit-dart)
  - [**Genkit Go**](./skills/cloud/developing-genkit-go)
  - [**Genkit JS**](./skills/cloud/developing-genkit-js)
  - [**Genkit Python**](./skills/cloud/developing-genkit-python)
  - [**Google Cloud 智能体注册表（Agent Registry）**](./skills/cloud/agent-platform-agent-registry)
  - [**使用 Graph Flow（dgf）构建图神经网络**](./skills/cloud/graph-flow-gnn)
  - [**将自带（BYO）性能剖析导入 Google Cloud ML Diagnostics**](./skills/cloud/mldiagnostics-byo-profile)
  - [**Google Tensor 上的 LiteRT：编译、基准测试与应用打包**](./skills/platform-devices/litert-google-tensor)
  - [**LiveAPI 服务 Skill**](./skills/cloud/gemini-live-api)
  - [**从 AI Studio 中的 Gemini API 迁移至 Agent Platform**](./skills/cloud/agent-platform-migrate-from-ai-studio)
  - [**Pathways on Cloud 工作负载调试 Skill**](./skills/cloud/pathways-workload)
  - [**搭建 Google Cloud ML Diagnostics 基础设施**](./skills/cloud/mldiagnostics-infra-setup)
  - [**Skill 注册表（Skill Registry）**](./skills/cloud/agent-platform-skill-registry)
- **基础设施**
  - [**Cloud Network Insights**](./skills/cloud/cloud-network-insights)
  - [**Cloud Storage 基础**](./skills/cloud/google-cloud-storage-basics)
  - [**Cloud Storage 存储桶架构师**](./skills/cloud/google-cloud-storage-bucket-architect)
  - [**Cloud Storage 诊断**](./skills/cloud/google-cloud-storage-diagnostic)
  - [**Cloud Storage FUSE**](./skills/cloud/google-cloud-storage-fuse)
  - [**Compute Engine 未来预留与日历模式可行性分析**](./skills/cloud/compute-future-reservations)
  - [**Compute Engine 托管实例组（MIG）自动扩缩容故障排查**](./skills/cloud/compute-mig-autoscaling-troubleshooting)
  - [**Compute Engine 托管实例组（MIG）健康检查故障排查**](./skills/cloud/compute-mig-healthcheck-troubleshooting)
  - [**Compute Engine 按需预留**](./skills/cloud/compute-on-demand-reservations)
  - [**Compute Engine 资源可用性与库存不足故障排查**](./skills/cloud/compute-resource-availability-troubleshooting)
  - [**Compute Engine Spot 容量建议**](./skills/cloud/compute-spot-capacity-advice)
  - [**Compute Engine 虚拟机创建**](./skills/cloud/compute-vm-creation)
  - [**Compute Engine 虚拟机宿主机事件与基础设施崩溃故障排查**](./skills/cloud/compute-host-events-troubleshooting)
  - [**Compute Engine 虚拟机日志故障排查与可观测性**](./skills/cloud/compute-log-troubleshooting)
  - [**使用 Application Design Center 设计与部署 GCP 基础设施**](./skills/cloud/application-design-center-design-deploy)
  - [**Filestore 审计 Skill**](./skills/cloud/google-cloud-filestore-auditing)
  - [**Filestore 自动扩缩容**](./skills/cloud/google-cloud-filestore-autoscale)
  - [**基于日志的 Filestore 故障排查**](./skills/cloud/google-cloud-filestore-log-troubleshooting)
  - [**Filestore NFS 文件浏览器**](./skills/cloud/google-cloud-filestore-nfs-browser)
  - [**GKE AI/ML 推理**](./skills/cloud/gke-inference)
  - [**GKE 告警配置**](./skills/cloud/gke-alert-configuration)
  - [**GKE 应用接入**](./skills/cloud/gke-app-onboarding)
  - [**GKE 备份与灾难恢复**](./skills/cloud/gke-backup-dr)
  - [**GKE 基础与关键避坑指南**](./skills/cloud/gke-basics)
  - [**GKE 批处理与 HPC 工作负载**](./skills/cloud/gke-batch-hpc)
  - [**GKE 集群自动扩缩器**](./skills/cloud/gke-cluster-autoscaler)
  - [**GKE 集群创建**](./skills/cloud/gke-cluster-creation)
  - [**GKE ComputeClasses**](./skills/cloud/gke-compute-classes)
  - [**GKE 黄金基础镜像发现专家**](./skills/cloud/gke-custom-golden-image-discovery)
  - [**GKE 黄金路径配置**](./skills/cloud/gke-golden-path)
  - [**GKE JobSet 中断故障排查**](./skills/cloud/gke-ai-troubleshooting-jobset-interruption)
  - [**GKE Kueue 故障排查**](./skills/cloud/gke-kueue-troubleshooting)
  - [**GKE 清单生成 Skill**](./skills/cloud/gke-manifest-generation)
  - [**GKE 多租户**](./skills/cloud/gke-multitenancy)
  - [**GKE 网络**](./skills/cloud/gke-networking)
  - [**GKE 节点 NotReady 故障排查 Skill**](./skills/cloud/gke-node-notready)
  - [**GKE 生产化就绪 Skill**](./skills/cloud/gke-productionize)
  - [**GKE 可靠性**](./skills/cloud/gke-reliability)
  - [**GKE 服务网络 Skill**](./skills/cloud/gke-service-networking)
  - [**缺少就绪探针的 GKE StatefulSet**](./skills/cloud/gke-statefulset-without-probes)
  - [**GKE 存储**](./skills/cloud/gke-storage)
  - [**GKE 存储故障排查 Skill**](./skills/cloud/gke-storage-troubleshooting)
  - [**GKE TPU 动态切片监控与管理**](./skills/cloud/gke-ai-troubleshooting-tpu-dynamic-slices-monitoring)
  - [**GKE TPU 指标监控指南**](./skills/cloud/gke-ai-troubleshooting-tpu-metrics-monitoring)
  - [**未受保护的 GKE StatefulSet Skill**](./skills/cloud/gke-unprotected-statefulset)
  - [**GKE 升级与维护**](./skills/cloud/gke-upgrades)
  - [**GKE 工作负载扩缩容**](./skills/cloud/gke-workload-scaling)
  - [**GKE 工作负载扩缩容故障排查 Skill**](./skills/cloud/gke-workload-scaling-troubleshooting)
  - [**GKE 工作负载故障排查 Skill**](./skills/cloud/gke-workload-troubleshooting)
  - [**Google Cloud 全局外部应用负载均衡器配置 Skill**](./skills/cloud/google-cloud-global-frontend-configuration)
  - [**Google Cloud 网络可观测性专家**](./skills/cloud/google-cloud-networking-observability)
  - [**GPU 与 TPU 中断处理故障排查**](./skills/cloud/gke-ai-troubleshooting-handle-disruption-gpu-tpu)
  - [**TPU 连接失败与 VBAR OOM 故障排查**](./skills/cloud/gke-ai-troubleshooting-tpu-vbar-oom)
  - [**针对 Pending 状态工作负载的 GKE 容量受限分诊**](./skills/cloud/gke-capacity-triage)
  - [**使用 MXLA Hang Analyzer 排查 GKE TPU 多切片挂起问题**](./skills/cloud/gke-ai-troubleshooting-tpu-mxla-hang)
  - [**使用 ML Diagnostics 工作负载监控排查 GKE TPU 性能下降问题**](./skills/cloud/gke-ai-troubleshooting-tpu-performance-degradation)
  - [**排查因节点池容量泄漏导致的 GKE TPU 预留库存不足问题**](./skills/cloud/gke-ai-troubleshooting-tpu-reservation-stockout)
  - [**排查因不稳定 MIG 导致的 GKE TPU 切片创建受阻问题**](./skills/cloud/gke-ai-troubleshooting-tpu-slice-mig-stuck-updating)
  - [**排查卡在 Compute Engine 修复状态（`REPAIRING`）的 GKE TPU 虚拟机**](./skills/cloud/gke-ai-troubleshooting-tpu-vm-repair-stuck)
  - [**排查因分区重叠导致的 TPU 切片创建失败问题**](./skills/cloud/gke-ai-troubleshooting-tpu-partition-overlap)
  - [**排查无响应的 GKE TPU 与 GPU 节点（`NodeStatusUnknown`）**](./skills/cloud/gke-ai-troubleshooting-node-unresponsive-timeout)
- **数据库与数据分析**
  - [**AlloyDB 基础**](./skills/cloud/alloydb-basics)
  - [**BigFrames（BigQuery DataFrame）基础**](./skills/cloud/bigquery-bigframes)
  - [**BigQuery 资产影响分析**](./skills/cloud/datalineage-bigquery-asset-impact-analysis)
  - [**BigQuery 基础**](./skills/cloud/bigquery-basics)
  - [**BigQuery 迁移数据导出器**](./skills/cloud/bigquery-migration-data-exporter)
  - [**BigQuery 迁移数据加载器**](./skills/cloud/bigquery-migration-data-loader)
  - [**BigQuery 迁移元数据提取**](./skills/cloud/bigquery-migration-metadata-extractor)
  - [**BigQuery 迁移服务 SQL 转换器**](./skills/cloud/bigquery-migration-sql-translator)
  - [**BigQuery 迁移校验器**](./skills/cloud/bigquery-migration-validator)
  - [**BigQuery 可观测性**](./skills/cloud/bigquery-observability)
  - [**BigQuery 优化工作流**](./skills/cloud/bigquery-optimization)
  - [**BigQuery 搜索**](./skills/cloud/bigquery-search)
  - [**BigQuery 故障排查**](./skills/cloud/bigquery-troubleshooting)
  - [**BigQuery 用户自定义函数（UDF）**](./skills/cloud/bigquery-udfs)
  - [**Bigtable 基础**](./skills/cloud/bigtable-basics)
  - [**Cloud SQL 基础**](./skills/cloud/cloud-sql-basics)
  - [**数据血缘摘要**](./skills/cloud/datalineage-summary)
  - [**dbt Snowflake 至 BigQuery 转换器**](./skills/cloud/dbt-sf-to-bq-translator)
  - [**Earth Engine 基础**](./skills/cloud/earth-engine-basics)
  - [**GCP 托管 Airflow DAG 编写指南**](./skills/cloud/managed-airflow-dag-authoring)
  - [**Google Cloud 数据库接入 Skill**](./skills/cloud/cloud-databases-onboarding)
  - [**Apache Airflow 托管服务（原 Cloud Composer）DAG 故障排查指南**](./skills/cloud/managed-airflow-dag-troubleshooting)
  - [**Apache Airflow 托管服务（原 Cloud Composer）迁移指南**](./skills/cloud/managed-airflow-migrations)
  - [**Apache Airflow 托管服务（原 Cloud Composer）最佳实践建议**](./skills/cloud/managed-airflow-recommendations)
  - [**Spanner 基础**](./skills/cloud/spanner-basics)
  - [**Spanner Graph 查询调优最佳实践**](./skills/cloud/spanner-graph-query-tuning)
  - [**Spanner Graph 模式设计与拓扑最佳实践**](./skills/cloud/spanner-graph-schema-best-practices)
  - [**Spanner 关系模型到属性图模式转换**](./skills/cloud/spanner-relational-to-graph)
- **开发者工具**
  - [**Artifact Registry 故障排查**](./skills/cloud/artifact-registry-troubleshooting)
  - [**Cloud Build 基础**](./skills/cloud/cloud-build-basics)
  - [**Cloud Deploy 流水线**](./skills/cloud/google-cicd-release-orchestration)
  - [**开发者设备平台设备运行（Device Run）**](./skills/cloud/developer-device-platform-device-run)
  - [**开发者设备平台设备流式传输（Device Streaming）**](./skills/cloud/developer-device-platform-device-streaming)
  - [**面向 AI 智能体的 gcloud CLI Skill**](./skills/cloud/gcloud)
  - [**Gerrit 代码审查**](./skills/developers/gerrit-code-review)
  - [**Google Agents CLI 入门接入**](./skills/cloud/google-agents-cli-onboarding)
  - [**Google Cloud CI/CD 部署**](./skills/cloud/google-cicd-deploy)
  - [**Google Cloud CI/CD 流水线设计**](./skills/cloud/google-cicd-pipeline-design)
  - [**Google Cloud operator**](./skills/cloud/cloud-operator)
  - [**Google Cloud 发布雷达（Release Radar）**](./skills/cloud/google-cloud-release-radar)
  - [**Google 开发者知识检索**](./skills/developers/retrieving-developer-knowledge)
  - [**为组织配置 Google Cloud operator**](./skills/cloud/cloud-operator-admin-setup)
  - [**配置 operator 智能体**](./skills/cloud/cloud-operator-setup)
  - [**与 operator 智能体共享现有 Google Cloud 上下文**](./skills/cloud/cloud-operator-share-context)
  - [**Terraform GCP Skill**](./skills/cloud/google-cicd-terraform)
- **应用开发**
  - [**API Gateway OpenAPI 规范编写**](./skills/cloud/api-gateway-openapi-spec-authoring)
  - [**Application Integration 编写**](./skills/cloud/application-integration-authoring)
  - [**Application Integration 基础**](./skills/cloud/application-integration-basics)
  - [**Application Integration 故障排查**](./skills/cloud/application-integration-troubleshooting)
  - [**Integration Connectors 网络故障排查**](./skills/cloud/integration-connectors-network-troubleshooting)
  - [**Integration Connectors 故障排查**](./skills/cloud/integration-connectors-troubleshooting)
  - [**将遗留代码库迁移至安全 Rust**](./skills/developers/migrate-to-rust)
- **管理工具**
  - [**Cloud Logging FinOps**](./skills/cloud/cloud-logging-finops)
  - [**Cloud Monitoring 图表生成 Skill（`cloud-monitoring-chart-generation`）**](./skills/cloud/cloud-monitoring-chart-generation)
  - [**Cloud Monitoring ListTimeSeries 请求生成器**](./skills/cloud/cloud-monitoring-list-time-series-request)
  - [**Cloud Monitoring 指标异常检测**](./skills/cloud/cloud-monitoring-metric-anomaly)
  - [**Cloud Monitoring 通知渠道配置**](./skills/cloud/cloud-monitoring-notification-channels-configuration)
  - [**Cloud Monitoring PromQL 生成器**](./skills/cloud/cloud-monitoring-promql-query)
  - [**Cloud Trace 查询 Skill（`cloud-trace-querying`）**](./skills/cloud/cloud-trace-querying)
  - [**配置 Cloud Monitoring 告警**](./skills/cloud/cloud-monitoring-alert-configuration)
  - [**配置 Cloud Logging**](./skills/cloud/cloud-logging-configuration-basics)
  - [**配置跨项目日志记录**](./skills/cloud/cloud-logging-cross-project-configuration)
  - [**生成日志查询语言（Logging Query Language）查询**](./skills/cloud/cloud-logging-query-generation)
  - [**GKE 成本分析**](./skills/cloud/gke-cost-analysis)
  - [**GKE 成本优化**](./skills/cloud/gke-cost-optimization)
  - [**GKE 可观测性**](./skills/cloud/gke-observability)
  - [**指标选择（服务查询与本地关键词过滤）**](./skills/cloud/cloud-monitoring-metric-selection)
  - [**Personalized Service Health 事件关联分析**](./skills/cloud/servicehealth-incident-correlation)
  - [**SLO 告警配置向导**](./skills/cloud/google-cloud-slo-alert-configuration)
  - [**Workload Manager 基础**](./skills/cloud/workload-manager-basics)
- **架构完善框架（Well-Architected Framework）**
  - [**Google Cloud 架构完善框架：成本优化支柱 Skill**](./skills/cloud/google-cloud-waf-cost-optimization)
  - [**Google Cloud 架构完善框架：卓越运营支柱 Skill**](./skills/cloud/google-cloud-waf-operational-excellence)
  - [**Google Cloud 架构完善框架：性能优化支柱 Skill**](./skills/cloud/google-cloud-waf-performance-optimization)
  - [**Google Cloud 架构完善框架：可靠性支柱 Skill**](./skills/cloud/google-cloud-waf-reliability)
  - [**Google Cloud 架构完善框架：安全、隐私与合规支柱 Skill**](./skills/cloud/google-cloud-waf-security)
  - [**Google Cloud 架构完善框架：可持续发展支柱 Skill**](./skills/cloud/google-cloud-waf-sustainability)
- **安全与身份认证**
  - [**API Gateway 后端安全与速率限制**](./skills/cloud/api-gateway-backend-security-and-rate-limiting)
  - [**Assured Workloads 违规评估器**](./skills/cloud/assuredworkloads-violation-assessor)
  - [**Assured Workloads 违规修复**](./skills/cloud/assuredworkloads-violation-remediation)
  - [**Cloud Armor OWASP 规则升级器（CRS 3.0/3.3 -> 4.22）**](./skills/cloud/cloud-armor-crs-rule-upgrader)
  - [**合规环境评估 Skill**](./skills/cloud/assuredworkloads-environment-assessor)
  - [**自定义资源编写与合成 Skill（`assuredworkloads-frameworks-author`）**](./skills/cloud/assuredworkloads-frameworks-author)
  - [**数据边界框架导航器（`assuredworkloads-frameworks-navigator`）**](./skills/cloud/assuredworkloads-frameworks-navigator)
  - [**DPoP 采用与身份安全架构**](./skills/identity/dpop-adoption)
  - [**GKE 平台安全**](./skills/cloud/gke-platform-security)
  - [**GKE Workload Identity Federation 故障排查 Skill**](./skills/cloud/gke-workload-identity)
  - [**GKE 工作负载安全**](./skills/cloud/gke-workload-security)
  - [**Google Cloud Assured Workloads 基础（V1 正式版）**](./skills/cloud/assured-workloads-basics)
  - [**Google Cloud Security Command Center 修复**](./skills/cloud/google-cloud-scc-remediation)
  - [**面向 AI 智能体的 Google SecOps 案例管理 Skill**](./skills/cloud/secops-cases)
  - [**Google SecOps 检测工程 Skill**](./skills/cloud/secops-detection-engineering)
  - [**Google SecOps 事件与实体调查 Skill**](./skills/cloud/secops-investigate)
  - [**Google SecOps 日志记录最佳实践**](./skills/cloud/secops-logging-best-practices)
  - [**Google SecOps 安全告警分诊专家**](./skills/cloud/secops-triage)
  - [**Google SecOps SIEM 数据架构**](./skills/cloud/secops-siem-data-architecture)
  - [**Google SecOps 威胁狩猎 Skill**](./skills/cloud/secops-hunt)
  - [**Google Cloud IAM 访问故障排查与修复编排器**](./skills/cloud/iam-helper-for-troubleshooting)
  - [**面向代码感知访问（Code Aware Access）的 IAM 助手**](./skills/cloud/iam-helper-for-code-aware-access)
  - [**面向策略管理的 IAM 助手**](./skills/cloud/iam-helper-for-policy-management)
  - [**IAM 策略模拟器（v1 Allow）**](./skills/cloud/iam-helper-for-policy-simulator)
  - [**Gemini Enterprise Agent Platform IAP 故障排查**](./skills/cloud/iap-agent-platform-troubleshooting)
  - [**特权访问管理器（PAM）**](./skills/cloud/iam-helper-for-privileged-access-management)
  - [**SecOps 检测覆盖度评估 Skill**](./skills/cloud/detection-engineering-coverage-evaluation)
  - [**Google Cloud Security Command Center 查询 Skill**](./skills/cloud/google-cloud-scc-query)
  - [**Sign In With Google（SiwG）集成与安全架构**](./skills/identity/sign-in-with-google-web)
- **Web 与应用托管**
  - [**API Gateway 故障排查**](./skills/cloud/api-gateway-troubleshooting)
  - [**Cloud Run 告警配置**](./skills/cloud/cloud-run-alert-configuration)
  - [**Cloud Run 基础**](./skills/cloud/cloud-run-basics)
  - [**Firebase 基础**](./skills/cloud/firebase-basics)
- **广告**
  - [**Google Mobile Ads SDK 的 AI 迁移智能体指南**](./skills/ads/google-mobile-ads-android-migrate-to-next-gen)
  - [**Data Manager API 受众数据接入**](./skills/ads/data-manager-api-audience-ingestion)
  - [**Data Manager API 事件数据接入**](./skills/ads/data-manager-api-event-ingestion)
  - [**Data Manager API 配置**](./skills/ads/data-manager-api-setup)
  - [**Data Manager API 故障排查**](./skills/ads/data-manager-api-troubleshooting)
  - [**Google Ads API 账号效果诊断 Skill**](./skills/ads/google-ads-api-account-diagnostics)
  - [**Google Ads API MCP 服务器安装**](./skills/ads/google-ads-api-mcp-setup)
  - [**Google Ads API 快速入门**](./skills/ads/google-ads-api-quickstart)
  - [**Google Ads iOS 应用推广开发指南**](./skills/ads/google-ads-ios-app-promotion-developer)
  - [**Google Mobile Ads SDK — 横幅广告（Banner Ads）**](./skills/ads/google-mobile-ads-banner)
  - [**Google Mobile Ads SDK — 安装**](./skills/ads/google-mobile-ads-get-started)
  - [**Google Mobile Ads SDK — 插页式广告（Interstitial Ads）**](./skills/ads/google-mobile-ads-interstitial)
  - [**Google Mobile Ads SDK — 激励广告（Rewarded Ads）**](./skills/ads/google-mobile-ads-rewarded)
  - [**IMA DAI SDK**](./skills/ads/ima-dai-sdk)
  - [**IMA SDK 客户端集成**](./skills/ads/ima-sdk-client-side)
  - [**将 Google Publisher Tag 配置迁移至 setConfig 和 getConfig**](./skills/ads/google-publisher-tag-migrate-to-setconfig)
  - [**验证 Google Mobile Ads SDK 集成**](./skills/ads/google-mobile-ads-validate)
- **其他**
  - [**Google Analytics Admin API 入门**](./skills/analytics/google-analytics-admin-api-basics)
  - [**Google Analytics Data API 入门**](./skills/analytics/google-analytics-data-api-basics)
<!-- END SKILLS -->

## 更多 Google Skills

-   [**Advanced Google Cloud Storage Skills**](https://github.com/gemini-cli-extensions/google-cloud-storage)
-   [**Agent Development Kit (ADK) Skills**](https://github.com/google/agents-cli)
-   [**Android Skills**](https://github.com/android/skills)
-   [**Dart Skills**](https://github.com/dart-lang/skills)
-   [**Firestore Skills**](https://github.com/firebase/agent-skills/tree/main/skills/firebase-firestore)
-   [**Flutter Skills**](https://github.com/flutter/skills)
-   [**Google Maps Platform Skills**](https://github.com/googlemaps/agent-skills)

## 插件

本仓库还为智能体框架打包了 Google 产品插件（Skills + MCP 服务器）。

| 智能体框架 | 安装方式 |
| :--- | :--- |
| **Claude Code** | 先运行 `claude plugin marketplace add google/skills`，再运行 `claude plugin install <plugin>@google-plugins` |
| **Codex** | 先运行 `codex plugin marketplace add google/skills`，再从 `/plugins` 浏览器中安装 |
| **Antigravity CLI** | `agy plugin install https://github.com/google/skills/<plugin-path>` |

## 支持

如果你需要帮助或在使用这些 Skill 时遇到问题，请搜索现有 Issue 或在 [GitHub Issue Tracker](https://github.com/google/skills/issues) 中提交新问题。

## 参与贡献

我们欢迎社区贡献以持续完善这些 Skill。你可以通过以下方式参与：

*   针对 Skill Markdown 文件中的错误或不准确之处[报告问题](https://github.com/google/skills/issues)。
*   通过提交功能请求，建议向本仓库新增 Skill（例如 Google 相关技术或最佳实践配方）。

## 许可证

你可以依据 Apache 2.0 许可证的条款自由复制、修改和分发这些 Skill。详情请参阅 `LICENSE` 文件。
