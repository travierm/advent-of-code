# Advent Of Code

Advent of Code in TypeScript, run directly with Node (no build step).

## Setup

```bash
nvm use        # Node version from .nvmrc
pnpm install   # only types + tsc, for editor support and type checking
```

## Running a day

```bash
node src/2026/day1.ts
pnpm typecheck            # type check everything
```

In Zed:

- **Run:** `task: spawn` → **node: run current file**
- **Debug:** set a breakpoint in the gutter (or write `debugger;`), then F4 → **Debug current day file**. Evaluate expressions in the Console tab only while paused; once the program exits you'll see `client is closed`.

Read input relative to the day file so it works from any directory:

```ts
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const input = readFileSync(join(import.meta.dirname, 'inputs', 'day1_input.txt'), 'utf8');
```

### TypeScript gotcha

Node runs `.ts` by *stripping* types, not compiling them. Syntax that generates code
(`enum`, `namespace`, constructor parameter properties like `constructor(private x: number)`)
fails at runtime. `erasableSyntaxOnly` in `tsconfig.json` makes the editor flag these.
Use `as const` objects or union types instead of enums.

---

## API reference

Docs are pinned to Node 26. `https://nodejs.org/api/` always points at the newest release.

### JavaScript itself (most of what you'll use): MDN

Most puzzle work is plain JavaScript built-ins, which MDN documents better than the Node docs.

- [Global objects index](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects): start here
- [Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array): `map`, `filter`, `reduce`, `toSorted`, `flatMap`, `findLastIndex`, `Array.from({ length })`
- [String](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String): `split`, `matchAll`, `padStart`, `at`
- [RegExp](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp) and the [regex syntax guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions)
- [Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map) / [Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set): Set also has `union`, `intersection`, `difference`
- [Object](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object): `entries`, `fromEntries`, `groupBy`
- [Iterator helpers](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator): `.map/.filter/.take` on iterators
- [Math](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math) and [Number](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number): watch `Number.MAX_SAFE_INTEGER`
- [BigInt](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt): for answers that overflow regular numbers
- [structuredClone](https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone): deep-copy grids/state
- [Destructuring](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring) and [spread](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax)

### Node modules

- [API index](https://nodejs.org/docs/latest-v26.x/api/): every module
- [fs](https://nodejs.org/docs/latest-v26.x/api/fs.html): `readFileSync`, `writeFileSync`
- [path](https://nodejs.org/docs/latest-v26.x/api/path.html): `join`, `resolve`
- [ES modules / import.meta](https://nodejs.org/docs/latest-v26.x/api/esm.html#importmeta): `import.meta.dirname`, `import.meta.filename`
- [util](https://nodejs.org/docs/latest-v26.x/api/util.html): `inspect` (print deep objects, e.g. `console.dir(x, { depth: null })`), `parseArgs`
- [assert](https://nodejs.org/docs/latest-v26.x/api/assert.html): `assert.equal(answer, 142)` to check against the example
- [Test runner](https://nodejs.org/docs/latest-v26.x/api/test.html): `node --test`, built in
- [perf_hooks](https://nodejs.org/docs/latest-v26.x/api/perf_hooks.html): `performance.now()` for timing
- [process](https://nodejs.org/docs/latest-v26.x/api/process.html): `process.argv` (e.g. pass `example` vs `input`)
- [Globals](https://nodejs.org/docs/latest-v26.x/api/globals.html): everything available without importing
- [Console](https://nodejs.org/docs/latest-v26.x/api/console.html): `console.table`, `console.time`
- [TypeScript support](https://nodejs.org/docs/latest-v26.x/api/typescript.html): what type stripping allows
- [Debugger](https://nodejs.org/docs/latest-v26.x/api/debugger.html) and [CLI options](https://nodejs.org/docs/latest-v26.x/api/cli.html)

### TypeScript

- [Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Everyday types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
- [Utility types](https://www.typescriptlang.org/docs/handbook/utility-types.html): `Record`, `Partial`, `ReturnType`, …
- [Cheat sheets](https://www.typescriptlang.org/cheatsheets/)

### Offline / in-editor

- Hover a function in Zed to see its docs; **go to definition** (F12) opens the type definitions from `@types/node` and the TypeScript lib files, which include signatures and doc comments.
- [DevDocs](https://devdocs.io/): JavaScript, Node, and TypeScript docs in one searchable page; enable them in settings to use offline.
- In the REPL (`node`), type `[].` or `new Map().` and press Tab twice to list the available methods.
