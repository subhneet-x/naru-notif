import type { Opening } from "./types";
import { stableHash } from "../services/hashing";

export async function normalizeToOpenings(raw: unknown): Promise<Opening[]> {
	// TODO: Implement based on provided sample. For now, return empty list.
	void raw;
	return [];
}

export async function buildOpeningId(parts: Partial<Opening> & { restaurantId: string; date: string; time: string }): Promise<string> {
	return stableHash({ r: parts.restaurantId, d: parts.date, t: parts.time, p: parts.partySize ?? null });
} 