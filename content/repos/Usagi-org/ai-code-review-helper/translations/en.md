<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=de) | 
[English](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=en) | 
[Español](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=es) | 
[français](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=fr) | 
[日本語](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=ja) | 
[한국어](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=ko) | 
[Português](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=pt) | 
[Русский](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=ru) | 
[中文](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=zh)

# AI Code Review Helper

An LLM-based automated code review assistant. It listens to PR/MR changes via GitHub/GitLab webhooks, calls AI to analyze the code, automatically posts review comments to PR/MR, and supports multiple notification channels.

[Click to watch the Bilibili demo video](https://www.bilibili.com/video/BV1TF7ozaEPv)
> Due to GitHub limitations, the video player cannot be embedded directly.

## Main Features

- **Multi-platform Support**: Integrates GitHub and GitLab webhooks to listen for Pull Request / Merge Request events.
- **Smart Review Modes**:
    - **Detailed Review (`/github_webhook`, `/gitlab_webhook`)**: AI analyzes each changed file to identify specific issues. Review comments are posted to the PR/MR individually in a structured format (e.g., targeting specific code lines, issue category, severity, analysis, and suggestions). The AI model outputs analysis results in JSON format, which the system then converts into multiple independent comments.
    - **General Review (`/github_webhook_general`, `/gitlab_webhook_general`)**: AI performs an overall analysis of each changed file and generates a Markdown summary comment for each file.
- **Automated Workflow**:
    - Automatically posts AI review comments (multiple in detailed mode, one per file in general mode) to the PR/MR.
    - Automatically posts a summary comment in the PR/MR after all files have been reviewed.
    - Even if the AI finds no issues worth reporting, it will still post a friendly prompt and a summary comment.
    - Processes review tasks asynchronously for fast webhook responses.
    - Prevents duplicate reviews of the same commit via Redis.
- **Flexible Configuration**:
    - Configure basic settings via environment variables.
    - Provides a web admin panel (`/admin`) and API (`/config/*`) to manage:
        - Webhook Secrets and Access Tokens for GitHub/GitLab repositories/projects.
        - LLM parameters (API Key, Base URL, Model).
        - Notification Webhook URLs (WeCom, custom webhooks).
        - View AI review history.
    - Uses Redis for persistent storage of configurations and review results.
- **Notifications and Logging**:
    - Sends review summaries (including PR/MR links, branch info, and review result overview) to WeCom and custom webhooks.
    - Stores review results in Redis (7-day expiration by default), supports viewing via the admin panel, and automatically cleans up records for closed/merged PRs/MRs.
- **Deployment**: Supports Docker deployment or running the Python application directly.

## 🚀 Quick Start

### 🐳 Quick Start Deployment
```bash
# 使用官方镜像
docker run -d -p 8088:8088 \
  -e ADMIN_API_KEY="your-key" \
  -e OPENAI_API_BASE_URL="https://api.openai.com/v1" \
  -e OPENAI_API_KEY="your-key" \
  -e OPENAI_MODEL="gpt-4o" \
  -e REDIS_HOST="your-redis-host" \
  -e REDIS_PASSWORD="your-redis-pwd"
  --name ai-code-review-helper \
  dingyufei/ai-code-review-helper:latest
```

> 📌 Required Environment Variables:
> - `ADMIN_API_KEY` - Admin backend password. Default: `change_this_unified_secret_key`
> - `OPENAI_API_KEY` - AI service API key  
> - `REDIS_HOST` - Redis address

## Configuration

### 1. Environment Variables (Key Selection)
-   `ADMIN_API_KEY`: **Required**. Secret key to protect the admin interface; default is `change_this_unified_secret_key` — be sure to change it.
-   `OPENAI_API_KEY`: **Required**. OpenAI API key.
-   `OPENAI_MODEL`: (Default: `gpt-4o`) OpenAI model to use.
-   `OPENAI_API_BASE_URL`: (Optional) OpenAI API base URL in the format `http(s)://xxxx/v1`. Default: https://api.openai.com/v1
-   `WECOM_BOT_WEBHOOK_URL`: (Optional) WeCom bot webhook URL.
-   `REDIS_HOST`: **Required**. Redis server address. If unconfigured or unreachable, the service will fail to start.
-   `REDIS_PORT`: (Default: `6379`) Redis server port.
-   `REDIS_PASSWORD`: (Optional) Redis password.
-   `REDIS_DB`: (Default: `0`) Redis database number.
-   `REDIS_SSL_ENABLED`: (Default: `true`) Whether to enable SSL for the Redis connection. Set to `false` to disable SSL.
-   (For more variables such as `SERVER_HOST`, `SERVER_PORT`, `GITHUB_API_URL`, `GITLAB_INSTANCE_URL`, etc., please refer to the startup logs or source code.)

### 2. Admin Panel and API
- **Admin Panel (`/admin`)**: Provides a web UI for:
    - Configuring Webhook Secrets and Access Tokens for GitHub repositories and GitLab projects.
    - Managing global LLM parameters (OpenAI API Key, Base URL, Model).
    - Setting global notification Webhook URLs (WeCom bot, custom webhook).
    - Viewing and managing historical AI review records.
    - All admin operations require authentication using the key set by the `ADMIN_API_KEY` environment variable.
- **Configuration API**: Provides a RESTful API (`/config/*`) to programmatically manage the above configurations, also requiring the `X-Admin-API-Key` request header for authentication.

**Configuration Persistence**:
- **Redis (Required)**: Stores repository/project configurations, processed commit SHAs, and AI review results (7-day expiration by default; associated records are also cleaned up after a PR/MR is closed/merged). The service relies heavily on Redis to run.
- **Environment Variables**: Mainly used to load global configurations (such as LLM Key/URL, Redis connection info, Admin API Key). Modifications to these global configurations via the admin panel take effect immediately at runtime, but if the service restarts, they will be reloaded from environment variables. Therefore, it is recommended to manage global configurations that need persistence via environment variables.

## Usage

1.  **Start the Service**: Use Docker or run the Python application directly, ensuring the required environment variables (`ADMIN_API_KEY`, `OPENAI_API_KEY`, `REDIS_HOST`, etc.) are configured.
2.  **Configure Repository/Project**: Add the target GitHub repository or GitLab project configuration via the admin panel (`/admin`) or API, including the Webhook Secret and an Access Token with read/write permissions for PR/MR comments.
3.  **Set Up Webhook**: Add a webhook in the GitHub/GitLab repository/project settings:
    - **Payload URL**: Point to your service address and the corresponding webhook endpoint (see below).
    - **Content type**: `application/json`.
    - **Secret**: Enter the Webhook Secret configured in the admin panel in the previous step.
    - **Events**: Select "Pull requests" for GitHub, or check "Merge request events" for GitLab.
4.  **Trigger Review**: Create or update a PR/MR, and the service will automatically perform code review.

### Choosing a Review Mode
- **Detailed Review** (Endpoints: `/github_webhook`, `/gitlab_webhook`):
    - AI attempts to analyze the changes of each file in detail, aiming to generate structured review comments targeting specific code lines (if AI can locate them).
    - Each issue is posted as a separate comment on the corresponding line of the PR/MR (if possible) or as part of an overall comment.
    - In this mode, the AI model is instructed to output analysis results in JSON format, which the system then parses and converts into comments in the PR/MR.
    - Suitable for models with strong instruction-following capabilities that can output stable JSON (such as the GPT-4 series). If comments are unsatisfactory or missing, check the application logs to see if the LLM's raw output matches the expected JSON format.
- **General Review** (Endpoints: `/github_webhook_general`, `/gitlab_webhook_general`):
    - AI analyzes the overall content of each changed file and generates a single Markdown-formatted review comment for that file.
    - This mode is suitable for macroscopic evaluation of file changes, or when the model output in detailed review mode is unstable.

### Development Mode
```bash
# 1. 克隆仓库
git clone https://github.com/dingyufei615/ai-code-review-helper.git
cd ai-code-review-helper

# 2. 创建并激活虚拟环境
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 3. 安装依赖
pip install -r requirements.txt

# 4. 配置环境变量 (参考 .env.example 或 配置 部分)

# 5. 启动服务
python -m api.ai_code_review_helper

# 6. 运行测试 (可选)
python -m unittest discover tests
```

## Notes
- **Security**: Always use a strong `ADMIN_API_KEY` and keep all Tokens and Secrets safe.
- **Cost**: Pay attention to the API call costs of the LLM service you use.
- **Logs**: The service outputs detailed runtime logs to the console for troubleshooting.
- **Redis Dependency**: The service relies heavily on Redis for configuration and result storage.

## Contributing
90% of this code was collaboratively written by [Aider](https://github.com/Aider-AI/aider) + Gemini.
Pull Requests or Issues are welcome.
