export type FetcherOptions = {
	url: string;
	headers?: Record<string, string>;
	timeoutMs?: number;
	retries?: number;
};

export async function fetchWithRetry(options: FetcherOptions): Promise<Response> {
	const { url, headers, timeoutMs = 8000, retries = 2 } = options;
	let attempt = 0;
	let lastError: unknown = null;
	while (attempt <= retries) {
		try {
			const controller = new AbortController();
			const timeout = setTimeout(() => controller.abort(), timeoutMs);
			const res = await fetch(url, { headers, signal: controller.signal });
			clearTimeout(timeout);
			if (!res.ok) throw new Error(`HTTP ${res.status}`);
			return res;
		} catch (err) {
			lastError = err;
			attempt += 1;
			if (attempt > retries) break;
			await new Promise((r) => setTimeout(r, 300 * attempt));
		}
	}
	throw lastError instanceof Error ? lastError : new Error(String(lastError));
} 