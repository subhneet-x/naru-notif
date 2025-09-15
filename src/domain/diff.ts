import type { Opening, Snapshot } from "./types";

export function diffOpenings(current: Opening[], previous: Snapshot | null): {
	newIds: string[];
	newOpenings: Opening[];
	newSnapshot: Snapshot;
} {
	const prevSet = new Set(previous?.ids ?? []);
	const newOpenings = current.filter((o) => !prevSet.has(o.id));
	const allIds = Array.from(new Set([...(previous?.ids ?? []), ...current.map((o) => o.id)]));
	return {
		newIds: newOpenings.map((o) => o.id),
		newOpenings,
		newSnapshot: { ids: allIds, updatedAt: new Date().toISOString() },
	};
}

export function formatMessages(openings: Opening[]): string[] {
	return openings.map((o) => {
		const title = o.restaurantName ?? o.restaurantId;
		const party = o.partySize ? ` for ${o.partySize}` : "";
		const link = o.url ? `\n${o.url}` : "";
		return `New reservation: ${title} on ${o.date} at ${o.time}${party}.${link}`;
	});
} 