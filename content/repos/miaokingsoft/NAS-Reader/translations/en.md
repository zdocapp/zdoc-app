# Synology Article Reader Website (NAS-Reader)

[English](https://www.zdoc.app/en/miaokingsoft/NAS-Reader)

This is a personal article reading platform developed with PHP and MariaDB. It features a responsive design and theme switching, supports browsing, searching, bookmarking, and managing articles, and works well with n8n scheduled scraping tools for automated article ingestion. It is tailored for deployment on Synology NAS environments to build your own offline knowledge base.

## Version Information

- **Current Version**: v1.0
- **Development Status**: Released

## Features

- 📚 **Article List** - Responsive layout with pagination loading and page navigation
- 🔍 **Smart Search** - Supports searching article titles and content, prioritizing title matches with keyword highlighting
- 📝 **Keyword Context Snippets** - Displays context before and after matched keywords during search for more accurate previews
- 💾 **Bookmark Management** - One-click bookmarking and unbookmarking, with filtering to view bookmarked articles
- 🗑️ **Article Deletion** - Supports deleting unwanted articles with confirmation prompts
- 📊 **View Counter** - Automatically tracks article read counts
- 🌓 **Theme Switching** - Supports light/dark mode, saves theme preferences locally, and automatically adapts to system settings
- 📱 **Responsive Design** - Adapts to various screen sizes
- 🎨 **Modern UI** - Clean and visually appealing interface design
- 🔢 **Pagination Navigation** - Supports quick page jumping and previous/next page navigation
- 🔔 **Action Notifications** - Provides friendly feedback notifications for user actions

## Tech Stack

- **Backend** - PHP 8.2+, MariaDB/MySQL
- **Frontend** - HTML5, CSS3, JavaScript (ES6+)
- **Database** - PDO connection with parameterized queries to prevent SQL injection

## Project Structure

```
NAS-Reader/
├── api/            # 后端API接口
│   ├── config.php   # 数据库配置文件
│   ├── db.php      # 数据库连接
│   ├── articles.php # 文章列表接口
│   ├── article.php  # 文章详情接口
│   └── action.php   # 操作接口（收藏、删除等）
├── css/            # 样式文件
│   └── style.css   # 主样式文件，包含主题系统
├── js/             # JavaScript文件
│   └── app.js      # 前端交互逻辑
├── images/         # 图片资源目录
├── index.html      # 主页面
└── README.md       # 项目说明文档
```

## Database Configuration

### Database Table Structure

You need to create a database named `Books` and create the following table:

```sql
CREATE TABLE `bookhub` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(200) DEFAULT NULL,
  `info` longtext DEFAULT NULL,
  `hits` int(10) DEFAULT NULL,
  `store` int(1) DEFAULT NULL,
  PRIMARY KEY (`id`),
  FULLTEXT KEY `title` (`title`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

### Database Configuration File

The project uses a standalone configuration file to manage database connection details for better security. Configuration file location: `api/config.php`.

#### Configuration File Instructions

1. **Create the configuration file**: Create the `config.php` file in the `api` directory (if it does not exist)
2. **Configuration content**:

```php
<?php
// 数据库配置文件 - 请勿提交到版本控制系统
// 注意：请根据实际环境修改以下配置信息

// 数据库连接信息
return array(
    'host' => '192.168.0.88',       // 数据库主机IP（如群晖NAS的IP）
    'port' => 3307,                 // 数据库端口
    'db_name' => 'Books',         // 数据库名
    'username' => 'phpuser',        // 数据库用户名
    'password' => 'your_password'   // 数据库密码
);
```

3. **Parameter descriptions**:
   - `host`: Database server address
   - `port`: Database port (default `3307`, commonly used by MariaDB)
   - `db_name`: Database name
   - `username`: Database username
   - `password`: Database password

4. **How to use the configuration file**:
   - The system automatically loads settings from `config.php`
   - Ensure file permissions are properly configured to prevent unauthorized access
   - Use strong passwords and restrict access permissions in production environments

## Synology NAS Deployment

1. **Install Required Packages**
   - Open "Package Center" in Synology DSM
   - Install the "Web Station" package
   - Install the "MariaDB" package (MariaDB 10+ recommended)
   - Install the "phpMyAdmin" package (for database management, optional)

2. **Configure Web Station**
   - Open "Web Station" -> "PHP Settings" -> "Create"
   - Select PHP 8.2 or higher
   - Enable required extensions (such as `mysqli`, `pdo_mysql`, etc.)
   - Save settings
   - Click "Virtual Host" -> "Create" -> "Port-based"
   - Set the port (e.g., `7878`) and document root (pointing to the `NAS-Reader` folder)
   - Select the PHP profile you just created

3. **Configure the Database**
   - Open "phpMyAdmin" (or connect via SSH using the command line)
   - Create a database named `Books`
   - Import the table structure (using the SQL statement provided above)
   - Create a user with appropriate permissions for the database (using a non-root user is recommended)

4. **Update Project Configuration**
   - Edit the `api/config.php` file
   - Update the database connection details with your Synology NAS IP address, database name, username, and password

5. **Access the Website**
   - Enter `http://[Synology NAS IP]:[Configured Port]/` in your browser
   - For example: `http://192.168.0.18:7878/`

## MariaDB/MySQL Performance Optimization (Optional)

If you experience slow database access, you can resolve it by modifying the configuration file:

1. Locate the MariaDB configuration file `my.cnf` (e.g., `/volume1/@appstore/MariaDB10/usr/local/mariadb10.11/etc/mysql/my.cnf`)
2. Add the `skip-name-resolve` option under the `[mysqld]` section
3. Save the changes and restart the MariaDB service (or restart the NAS device directly)

This optimization usually improves database response speed significantly.

## Browser Compatibility

- Chrome 70+
- Firefox 65+
- Safari 13+
- Edge 80+

## Development Notes

### API Endpoints

#### Get Article List
```
GET /api/articles.php?page=1&limit=20&search=&sort=newest
```

**Search Optimization Notes**:
- Supports searching both title and content
- Results with keywords in the title are prioritized
- Search result snippets show context before and after the keyword (20 characters before, 40 characters after)
- Supports up to 60 items per page

#### Get Article Details
```
GET /api/article.php?id=1
```

#### Article Actions
```
POST /api/action.php
Body: {"action": "store", "id": 1}
```

## Security Notes

- Parameterized queries are implemented to prevent SQL injection
- Remove debug information in production environments
- HTTPS is recommended
- You can add a user authentication system (e.g., session-based login) as needed
- Restrict IP ranges allowed to access API endpoints to prevent unauthorized access
- Deploying this system on a Synology NAS exposed to the public internet is not recommended; deploy on an internal network instead

## Contact
- Email: 7740840@qq.com
- Douyin: @闲沐工坊
- QQ: 7740840
