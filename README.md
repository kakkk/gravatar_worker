# Gravatar Worker 代理服务

这是一个基于 Cloudflare Workers 开发的高性能 Gravatar 代理。它可以让你通过自己的自定义域名提供 Gravatar 头像服务，从而绕过特定地区的访问限制，并利用 Cloudflare 的全球边缘缓存加速头像加载。

## 🚀 功能特性

*   **自定义域名支持**: 通过 `gravatar.example.com`（或你自己的域名）提供头像服务。
*   **Email直接转换**: 支持 `/avatar?email=user@example.com` 格式，自动进行 MD5 哈希计算，方便前端使用。
*   **自动头部处理**: 自动重写 `Host` 和 `User-Agent` 头部，确保与 Gravatar 官方服务器的完全兼容。
*   **支持跨域 (CORS)**: 内置 CORS 支持（`Access-Control-Allow-Origin: *`），非常适合在各类 Web 应用中直接调用。
*   **边缘缓存**: 充分利用 Cloudflare 的网络，在离用户最近的节点缓存图片，大幅提升加载速度。

## 🛠 开发环境

*   **Node.js**: 建议使用最新的 LTS 版本。
*   **Cloudflare 账号**: 需要一个活跃的 Cloudflare 账户。
*   **Wrangler CLI**: 已作为项目依赖安装。

## 📦 安装与配置

1.  **克隆仓库**:
    ```bash
    git clone https://github.com/kakkk/gravatar_worker.git
    cd gravatar_worker
    ```

2.  **安装依赖**:
    ```bash
    npm install
    ```

## 💻 本地开发

在部署之前，你可以启动本地开发服务器进行测试：

```bash
npm run dev
```

这将在你的本地机器上模拟 Cloudflare Workers 的运行环境。

## ☁️ 部署

只需一条命令即可将 Worker 部署到你的 Cloudflare 账户：

```bash
npm run deploy
```

> **注意**: 首次运行程序时，`wrangler` 会引导你在浏览器中登录 Cloudflare 账号进行授权。

## ⚙️ 项目配置

项目通过 `wrangler.toml` 进行配置：

*   **自定义域名**: 默认配置为示例。如需启用，请取消注释 `wrangler.toml` 中的 `[[routes]]` 部分并修改 `pattern` 为你的域名。
*   **项目名称**: 默认为 `gravatar-worker`。

## 📄 许可证

本项目采用 [MIT](LICENSE) 许可证。

---

> This project was created with the assistance of [Gemini CLI](https://github.com/google/gemini-cli).