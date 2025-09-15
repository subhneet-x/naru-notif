import type { Snapshot } from "../../domain/types";
import type { StateStorage, EnvWithState } from "./index";

const SNAPSHOT_KEY = "snapshot:v1";

export function kvStorage(env: EnvWithState["STATE"]): StateStorage {
	return {
		async getSnapshot(): Promise<Snapshot | null> {
			const raw = await env.get(SNAPSHOT_KEY);
			if (!raw) return null;
			try {
				return JSON.parse(raw) as Snapshot;
			} catch {
				return null;
			}
		},
		async saveSnapshot(snapshot: Snapshot): Promise<void> {
			await env.put(SNAPSHOT_KEY, JSON.stringify(snapshot));
		},
	};
} 