import type { GatewayDispatchEvents } from 'discord-api-types/v10';

export interface RepeatingPayload {
	event: GatewayDispatchEvents;
	data: unknown;
}
