import { REST } from '@discordjs/rest';
import { WebSocketManager, WebSocketShardEvents } from '@discordjs/ws';
import { Repeater } from './repeater/Repeater.js';

const wsManager = new WebSocketManager({
	intents: 0,
	rest: new REST({ version: '10' }).setToken(process.env['DISCORD_TOKEN'] as string),
});

const repeater = new Repeater();
repeater.initialize();

wsManager.on(WebSocketShardEvents.Dispatch, (payload) => repeater.repeat(payload));

await wsManager.connect();
