import type { ScheduledEvent, ExecutionContext } from "@cloudflare/workers-types";
import { fetchWithRetry } from "../services/fetcher";
import { logError, logInfo } from "../services/logger";
import { kvStorage } from "../services/storage/kv";
import type { EnvWithState } from "../services/storage";
import { normalizeToOpenings } from "../domain/normalize";
import { diffOpenings, formatMessages } from "../domain/diff";
import { sendTelegramMessages } from "../services/notifier/telegram";

export interface Env extends EnvWithState {
	SOURCE_URL: string;
	TELEGRAM_BOT_TOKEN: string;
	TELEGRAM_CHAT_IDS: string;
}

export default {
	async scheduled(event: ScheduledEvent, env: Env, ctx: ExecutionContext) {
		ctx.waitUntil(run(env));
	},

	// Optional health endpoint
	async fetch(_req: Request, _env: Env): Promise<Response> {
		return new Response("OK", { status: 200 });
	},
};

async function run(env: Env): Promise<void> {
	const started = Date.now();
	try {
		const storage = kvStorage(env.STATE);
		const res = await fetchWithRetry({ url: env.SOURCE_URL, timeoutMs: 8000, retries: 2 });
		const contentType = res.headers.get("content-type") || "";
		const raw = contentType.includes("application/json") ? await res.json() : await res.text();
		const openings = await normalizeToOpenings(raw);
		const prev = await storage.getSnapshot();
		const { newOpenings, newSnapshot } = diffOpenings(openings, prev);
		if (newOpenings.length > 0) {
			await sendTelegramMessages(env, formatMessages(newOpenings));
		}
		await storage.saveSnapshot(newSnapshot);
		logInfo("run_ok", {
			duration_ms: Date.now() - started,
			fetched: Array.isArray(openings) ? openings.length : 0,
			new: newOpenings.length,
		});
	} catch (err) {
		logError("run_error", { error: (err as Error).message, duration_ms: Date.now() - started });
	}
} 