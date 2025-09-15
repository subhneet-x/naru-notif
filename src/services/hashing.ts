export async function stableHash(input: unknown): Promise<string> {
	const text = typeof input === "string" ? input : JSON.stringify(input);
	const enc = new TextEncoder().encode(text);
	const buf = await crypto.subtle.digest("SHA-256", enc);
	const hashArray = Array.from(new Uint8Array(buf));
	return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
} 