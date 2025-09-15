export type Opening = {
	restaurantId: string;
	restaurantName?: string;
	date: string; // YYYY-MM-DD
	time: string; // HH:mm
	partySize?: number;
	url?: string;
	discoveredAt?: string; // ISO
	id: string; // stable unique key
};

export type Snapshot = {
	ids: string[]; // set of known opening ids
	updatedAt: string; // ISO
}; 