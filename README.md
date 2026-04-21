# 学生成绩管理系统 (Student Grade Management System)

一个基于 **PostgreSQL** 和 **Node.js** 的全栈 Web 应用，旨在提供高效、美观的教务数据管理与分析解决方案。

## 🌟 项目亮点

- **现代 UI 设计**：采用卡片式栅格布局，界面响应迅速，交互体验流畅。
- **深度 SQL 聚合**：内置多表联查（JOIN）与多维度数据统计（AVG、MAX、MIN、Top-N）。
- **健壮性**：利用 PostgreSQL 的外键约束与联合主键确保底层数据完整性。
- **安全防范**：后端 API 全部采用参数化查询，防止 SQL 注入。

## 🛠️ 技术栈

- **数据库 (Database)**: [PostgreSQL](https://www.postgresql.org/)
- **后端 (Backend)**: [Node.js](https://nodejs.org/) & [Express](https://expressjs.com/)
- **前端 (Frontend)**: 原生 HTML5, CSS3 (Grid/Flexbox), JavaScript (Fetch API)

## 🚀 快速开始

### 1. 准备工作
请确保已安装以下环境：
- Node.js (v14+)
- PostgreSQL (v12+)

### 2. 数据库配置
1. 创建名为 `school` 的数据库。
2. 配置密码（本项目默认为 `root`）。
3. 使用项目根目录下的 `init.sql` 初始化表结构和测试数据，或者进入 `backend` 目录运行迁移脚本：
   ```powershell
   cd backend
   node migrate.js
   ```

### 3. 启动项目
进入 `backend` 目录并启动服务器：
```powershell
npm install   # 安装依赖
node index.js # 启动 API 服务
```
默认后端运行地址：`http://localhost:3000`

### 4. 访问界面
在浏览器中直接打开 `frontend/index.html` 文件即可使用。

## 📑 功能模块

- **模块 1**: 数据库实时连接测试。
- **模块 2**: 学生信息搜索（支持姓名、专业、学号模糊识别）。
- **模块 3-5**: 成绩记录的增删改查（CRUD）。
- **模块 6**: 课程成绩明细（多表深度关联展示）。
- **模块 7**: 统计分析看板（均分排名、统计极值）。
- **模块 8-9**: 自动化的不及格预警与优秀学生筛选。

---
*本项目为数据库原理及应用期末课程设计成果。*
