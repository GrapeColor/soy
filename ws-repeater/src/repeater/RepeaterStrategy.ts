import type { RepeatingPayload } from './RepeatingPayloed.js';

export interface RepeaterStrategy {
	repeat(payload: RepeatingPayload): void;
}
