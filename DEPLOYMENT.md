# 华宜空间官网部署说明

## 推荐方案：Vercel

1. 将 `huayi-space` 项目上传到 GitHub。
2. 打开 Vercel，选择 `Add New Project`。
3. 连接 GitHub 仓库。
4. 使用以下配置：

```text
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

项目已包含 `vercel.json`，Vercel 会将所有路径回退到 `index.html`。

## 备选方案：Netlify 网页部署

1. 打开 Netlify，选择 `Add new site`。
2. 选择 `Import existing project`。
3. 连接 GitHub 仓库。
4. 使用以下配置：

```text
Build command: npm run build
Publish directory: dist
```

项目已包含 `netlify.toml`。
