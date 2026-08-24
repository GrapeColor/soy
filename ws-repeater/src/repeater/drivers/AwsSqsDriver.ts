import type { Driver } from '../Driver.js';
import type { Payload } from '../Payloed.js';

export default class AwsSqsDriver implements Driver {
	public send(payload: Payload): void {
		console.log(`Sending event: ${payload.event} with data:`, payload.data);
	}
}
