import { EventEmitterPubSub } from '@mastra/core/events';
import { setImmediate } from 'node:timers/promises';

const bus = new EventEmitterPubSub();
await bus.subscribe('orders', async ({ data }) => {
  if (data === 1) await setImmediate();
  console.log('processed', data);
}, { batch: { maxSize: 2 } });

for (const data of [1, 2]) {
  await bus.publish('orders', { type: 'order', runId: 'r1', data });
}

await bus.flush();
console.log('flushed');
await bus.close();
