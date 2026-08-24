import type { GatewayDispatchEvents } from 'discord-api-types/v10';

export interface Payload {
	event: GatewayDispatchEvents;
	data: unknown;
}
