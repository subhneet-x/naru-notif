import type { Snapshot } from "../../domain/types";
import type { KVNamespace } from "@cloudflare/workers-types";

export interface StateStorage {
	getSnapshot(): Promise<Snapshot | null>;
	saveSnapshot(snapshot: Snapshot): Promise<void>;
}

export type EnvWithState = {
	STATE: KVNamespace;
}; 