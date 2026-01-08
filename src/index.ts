import md5 from 'blueimp-md5';

export interface Env {}

export default {
	async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
		const url = new URL(request.url);
		
		// 检查是否有 email 参数
		const email = url.searchParams.get('email');
		if (email) {
			const cleanEmail = email.trim().toLowerCase();
			const hash = md5(cleanEmail);
			url.pathname = `/avatar/${hash}`;
			url.searchParams.delete('email');
		}

		// 目标 Gravatar 域名
		const targetDomain = 'www.gravatar.com';
		
		// 构建新的 URL
		const targetUrl = new URL(url.pathname + url.search, `https://${targetDomain}`);
		
		// 创建新的请求
		// 我们复制原始请求的方法、头部等，但覆盖 URL
		const newRequest = new Request(targetUrl.toString(), {
			method: request.method,
			headers: request.headers,
			body: request.body,
			redirect: 'follow'
		});

		// 可以在这里修改 headers，例如添加 User-Agent
		newRequest.headers.set('Host', targetDomain);
		newRequest.headers.set('User-Agent', 'Cloudflare-Worker-Gravatar-Proxy');

		try {
			// 发送请求到 Gravatar
			const response = await fetch(newRequest);

			// 创建响应
			// 我们通常可以直接返回 response，但为了修改 headers (如 CORS)，我们重新构建一个 Response
			const newResponse = new Response(response.body, response);

			// 设置 CORS 头部，允许所有来源
			newResponse.headers.set('Access-Control-Allow-Origin', '*');
			newResponse.headers.set('Access-Control-Allow-Methods', 'GET, HEAD, POST, OPTIONS');
			newResponse.headers.set('Access-Control-Allow-Headers', '*');

			return newResponse;
		} catch (e) {
			return new Response(`Error fetching gravatar: ${e}`, { status: 500 });
		}
	},
};
