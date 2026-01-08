# Gravatar Proxy Agent

## 简介 (Overview)
这是一个部署在 Cloudflare Workers 上的轻量级代理服务（Agent），主要用于解决 Gravatar 官方源在部分地区访问受限或速度缓慢的问题。它通过 Cloudflare 的全球边缘网络中转请求，提供更快的加载速度和更好的可用性。

## 功能特性 (Capabilities)

### 1. 智能路由转发与 Email 处理
该 Agent 拦截发往自定义域名的请求，并将其无缝转发至 Gravatar 官方服务器。
- **直连模式**: `https://gravatar.example.com/avatar/<hash>` -> `https://www.gravatar.com/avatar/<hash>`
- **Email 转换**: `https://gravatar.example.com/avatar?email=<email>` -> 自动计算 MD5 -> `https://www.gravatar.com/avatar/<hash>`

### 2. 协议头处理 (Header Manipulation)
为了确保请求被 Gravatar 正确接受，Agent 会自动处理 HTTP 头部：
- **Host 重写**: 将 Host 头修改为 `www.gravatar.com`，防止源站拒绝请求。
- **User-Agent 伪装**: 设置统一的 User-Agent (`Cloudflare-Worker-Gravatar-Proxy`)。

### 3. 跨域资源共享 (CORS)
原生支持 CORS，允许前端应用从任意域名加载头像，无需担心跨域错误。
- `Access-Control-Allow-Origin: *`
- `Access-Control-Allow-Methods: GET, HEAD, POST, OPTIONS`

### 4. 边缘缓存 (Edge Caching)
利用 Cloudflare 的边缘节点特性，自动遵循源站的缓存策略，减少回源次数，加速图片加载。

## 部署信息 (Deployment)

- **运行环境**: Cloudflare Workers (Compatibility Date: 2026-01-08)
- **自定义域名**: 需在 `wrangler.toml` 中配置
- **构建工具**: Wrangler

## 维护 (Maintenance)

### 更新代码
修改 `src/index.ts` 后，运行以下命令发布更新：
```bash
npm run deploy
```

### 本地开发
启动本地模拟服务器：
```bash
npm run dev
```
