# YummiQ Web 部署指南

本文档提供了将YummiQ Web网站部署到不同平台的详细说明。

## 环境要求

- Node.js 17.0.1 或更高版本
- npm 或 yarn 包管理器
- Git（用于版本控制）

## 本地开发

### 1. 克隆项目

```bash
git clone <your-repository-url>
cd YummiQWeb
```

### 2. 安装依赖

```bash
npm install
# 或
yarn install
```

### 3. 启动开发服务器

```bash
npm run dev
# 或
yarn dev
```

访问 http://localhost:3000 查看网站。

## 生产部署

### 方法一：Vercel（推荐）

Vercel是Next.js的官方部署平台，提供最佳的性能和开发体验。

#### 步骤：

1. **准备代码**
   ```bash
   npm run build
   ```

2. **部署到Vercel**
   - 访问 [vercel.com](https://vercel.com)
   - 使用GitHub、GitLab或Bitbucket账户登录
   - 点击"New Project"
   - 导入你的Git仓库
   - 选择Next.js框架
   - 点击"Deploy"

3. **自动部署**
   - 每次推送到主分支时，Vercel会自动重新部署
   - 可以设置预览部署用于测试

#### 环境变量配置（如需要）

在Vercel项目设置中添加环境变量：
- `NEXT_PUBLIC_SITE_URL`: 你的网站URL
- `NEXT_PUBLIC_CONTACT_EMAIL`: 联系邮箱

### 方法二：Netlify

#### 步骤：

1. **构建项目**
   ```bash
   npm run build
   npm run export
   ```

2. **部署到Netlify**
   - 访问 [netlify.com](https://netlify.com)
   - 拖拽`out`文件夹到部署区域
   - 或连接Git仓库进行自动部署

### 方法三：传统服务器

#### 步骤：

1. **构建项目**
   ```bash
   npm run build
   ```

2. **启动生产服务器**
   ```bash
   npm start
   ```

3. **使用PM2管理进程**
   ```bash
   npm install -g pm2
   pm2 start npm --name "yummiq-web" -- start
   pm2 save
   pm2 startup
   ```

### 方法四：Docker部署

#### 创建Dockerfile

```dockerfile
FROM node:17-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

#### 构建和运行

```bash
docker build -t yummiq-web .
docker run -p 3000:3000 yummiq-web
```

### 方法五：云服务器（阿里云/腾讯云）

#### 步骤：

1. **购买云服务器**
   - 选择Ubuntu 20.04或CentOS 8
   - 配置至少1GB内存

2. **安装Node.js**
   ```bash
   # Ubuntu
   curl -fsSL https://deb.nodesource.com/setup_17.x | sudo -E bash -
   sudo apt-get install -y nodejs

   # CentOS
   curl -fsSL https://rpm.nodesource.com/setup_17.x | sudo bash -
   sudo yum install -y nodejs
   ```

3. **部署应用**
   ```bash
   git clone <your-repository>
   cd YummiQWeb
   npm install
   npm run build
   npm start
   ```

4. **配置Nginx反向代理**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

## 域名和SSL配置

### 1. 域名解析

将你的域名解析到服务器IP地址：
- A记录：`@` → 服务器IP
- CNAME记录：`www` → `@`

### 2. SSL证书

#### Let's Encrypt（免费）

```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

#### 自动续期

```bash
sudo crontab -e
# 添加以下行
0 12 * * * /usr/bin/certbot renew --quiet
```

## 性能优化

### 1. 启用Gzip压缩

在Nginx配置中添加：
```nginx
gzip on;
gzip_vary on;
gzip_min_length 1024;
gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;
```

### 2. 缓存策略

```nginx
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

### 3. CDN配置

使用阿里云CDN或腾讯云CDN：
1. 添加加速域名
2. 配置源站为你的服务器IP
3. 更新DNS解析到CDN

## 监控和维护

### 1. 日志管理

```bash
# 查看应用日志
pm2 logs yummiq-web

# 查看Nginx日志
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

### 2. 性能监控

- 使用Vercel Analytics（如果使用Vercel）
- 配置Google Analytics
- 使用New Relic或DataDog进行服务器监控

### 3. 备份策略

```bash
# 数据库备份（如果有）
mysqldump -u username -p database_name > backup.sql

# 文件备份
tar -czf backup-$(date +%Y%m%d).tar.gz /var/www/yummiq-web
```

## 故障排除

### 常见问题

1. **端口被占用**
   ```bash
   lsof -i :3000
   kill -9 <PID>
   ```

2. **内存不足**
   ```bash
   # 增加Node.js内存限制
   export NODE_OPTIONS="--max-old-space-size=2048"
   ```

3. **构建失败**
   ```bash
   # 清理缓存
   rm -rf .next
   npm run build
   ```

### 联系支持

如果遇到部署问题，请联系：
- 邮箱：dev@yummiq.com
- 技术文档：[项目README](./README.md)

## 更新部署

### 自动更新（推荐）

配置CI/CD流水线：
1. GitHub Actions
2. GitLab CI
3. Vercel自动部署

### 手动更新

```bash
git pull origin main
npm install
npm run build
pm2 restart yummiq-web
```

---

**注意**：部署前请确保：
- 所有环境变量已正确配置
- 数据库连接正常（如果有）
- SSL证书有效
- 防火墙规则正确
- 备份重要数据 