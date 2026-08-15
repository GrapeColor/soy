import type { GatewayDispatchPayload } from 'discord-api-types/v10';
import type { RepeaterStrategy } from './RepeaterStrategy.js';

export class Repeater {
	private repeaterStrategy: RepeaterStrategy | null = null;

	public initialize(): void {
		const repeaterStrategyName = process.env['REPEATER_STRATEGY'] as string;

		try {
			this.repeaterStrategy = new (
				require(`./strategies/${repeaterStrategyName}RepeaterStrategy.js`).default
			)();
		} catch (error) {
			throw new Error(`Failed to initialize repeater strategy: ${repeaterStrategyName}`);
		}
	}

	public repeat(payload: GatewayDispatchPayload): void {
		if (this.repeaterStrategy == null) {
			throw new Error('Repeater strategy is not initialized.');
		}
		this.repeaterStrategy.repeat({ event: payload.t, data: payload.d });
	}
}
