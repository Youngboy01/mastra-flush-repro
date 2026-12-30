# EventEmitterPubSub flush reproduction

Run with Node.js 24.19.0 and npm 12.2.1 (tested on Windows 11).

```sh
npm ci
node repro.mjs
```

The second order fills the batch. The first callback yields for one event loop turn.
Both orders should finish before `flush()` resolves.

Expected output

```text
processed 1
processed 2
flushed
```

Actual output with `@mastra/core@1.91.0`

```text
flushed
processed 1
```

Change `maxSize` from 2 to 3 and rerun. Both orders finish before `flushed`.
