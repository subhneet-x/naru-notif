type TelegramEnv = {
	TELEGRAM_BOT_TOKEN: string;
	TELEGRAM_CHAT_IDS: string; // comma separated
};

export async function sendTelegramMessages(env: TelegramEnv, messages: string[]): Promise<void> {
	const token = env.TELEGRAM_BOT_TOKEN;
	const chatIds = env.TELEGRAM_CHAT_IDS.split(",").map((s) => s.trim()).filter(Boolean);
	if (!token || chatIds.length === 0 || messages.length === 0) return;
	const base = `https://api.telegram.org/bot${token}/sendMessage`;
	for (const chatId of chatIds) {
		for (const msg of messages) {
			const res = await fetch(base, {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({ chat_id: chatId, text: msg, disable_web_page_preview: true }),
			});
			if (!res.ok) {
				const body = await res.text();
				console.error(`Telegram send failed ${res.status}: ${body}`);
			}
			await new Promise((r) => setTimeout(r, 200));
		}
	}
} 