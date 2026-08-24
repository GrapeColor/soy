import { createRequire } from 'node:module';
import type { GatewayDispatchPayload } from 'discord-api-types/v10';
import type { Driver } from './Driver.js';

const require = createRequire(import.meta.url);

export class Repeater {
	private driver: Driver | null = null;

	public initialize(): void {
		const driverName = process.env['DRIVER'] as string;

		try {
			this.driver = new (
				require(`./drivers/${driverName}Driver.js`).default
			)();
		} catch (error) {
			throw new Error(`Failed to initialize driver: ${driverName}`);
		}
	}

	public repeat(payload: GatewayDispatchPayload): void {
		if (this.driver == null) {
			throw new Error('Driver is not initialized.');
		}
		this.driver.send({ event: payload.t, data: payload.d });
	}
}
