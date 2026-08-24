import type { Payload } from './Payloed.js';

export interface Driver {
	send(payload: Payload): void;
}
