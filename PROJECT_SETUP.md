# Create a TypeScript + Express project

Follow these steps in a terminal to create a small Express API using TypeScript, npm, and `tsx`. The same setup works for future projects; replace `project-name` and the example routes as needed.

## 1. Create the project

```sh
node --version
npm --version
mkdir project-name
cd project-name
npm init -y
npm pkg set type=module
```

Use a Node.js version supported by your deployment environment. `npm init -y` creates `package.json`; `type=module` enables modern ESM imports.

## 2. Install dependencies

```sh
npm install express
npm install -D typescript tsx nodemon @types/node @types/express
```

Express is the runtime dependency. TypeScript, `tsx`, the Node/Express types, and nodemon are development dependencies. `tsx` runs `.ts` files directly; nodemon restarts the server when source files change. No separate `ts-node` dependency is needed.

With pnpm, use:

```sh
pnpm init
pnpm add express
pnpm add -D typescript tsx nodemon @types/node @types/express
```

## 3. Add npm scripts

Run these commands from the project root:

```sh
npm pkg set 'scripts.dev=nodemon --watch src --ext ts,json --exec tsx src/server.ts'
npm pkg set 'scripts.start=tsx src/server.ts'
npm pkg set 'scripts.typecheck=tsc --noEmit'
npm pkg set 'scripts.debug:inspect=node --inspect=127.0.0.1:9229 --enable-source-maps --import tsx src/server.ts'
```

`dev` runs with automatic restarts, `start` runs once, `typecheck` checks types, and `debug:inspect` starts Node with its Inspector for VS Code to attach to. Keep any scripts npm created or that you added separately.

## 4. Create the TypeScript configuration

Create `tsconfig.json` in the project root:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "sourceMap": true,
    "inlineSources": true,
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "noEmit": true
  },
  "include": ["src/**/*.ts"]
}
```

`sourceMap` and `inlineSources` help VS Code map breakpoints to TypeScript. `noEmit` prevents `tsc` from writing generated JavaScript; `tsx` handles runtime execution.

## 5. Create the app and server entry point

Keep the Express app and the process that starts it in separate files. The npm scripts above run `src/server.ts`; `src/app.ts` defines and exports the app.

```sh
mkdir -p src
```

Create `src/app.ts` with the API routes:

```ts
import express from "express";

const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "API is running" });
});

app.post("/echo", (req, res) => {
  res.status(201).json({ received: req.body });
});

export default app;
```

Create `src/server.ts` to start listening:

```ts
import app from "./app.js";

const port = Number(process.env.PORT ?? 3000);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
```

The `PORT` environment variable is optional; the server uses port `3000` when it is not set. Keep `app.listen()` in `server.ts` so importing the app for tests or other tools does not start another server. `express.json()` parses JSON request bodies and must be registered before routes that use `req.body`.

## 6. Ignore generated and private files

Create or update `.gitignore` in the project root:

```gitignore
node_modules/
dist/
.env
.env.*
!.env.example
```

This keeps installed packages, build output, and local environment secrets out of Git. Add a `.env` loader only if the project needs one; Node does not load `.env` automatically in this setup.

## 7. Run and verify

```sh
npm run typecheck
npm run dev
```

The type check should finish without errors. Keep the development server running and use another terminal or Postman to call:

- `GET http://localhost:3000/` — returns `{ "message": "API is running" }`.
- `POST http://localhost:3000/echo` — set `Content-Type: application/json`, send a JSON body, and the server returns it.

Stop the server with **Ctrl+C**. If startup reports `EADDRINUSE`, another process is already using the port; stop that server or choose a different `PORT`.

## 8. Add VS Code debugging (optional)

The `debug:inspect` script is ready for terminal-and-attach debugging. For the `.vscode/launch.json`, breakpoint, and Postman workflow, follow [DEBUG_SETUP.md](./DEBUG_SETUP.md). Run only one server at a time: either `npm run dev`, `npm run debug:inspect`, or the VS Code launch profile. Running multiple copies on port `3000` prevents the new one from starting.

## Resulting structure

```text
project-name/
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── src/
    ├── app.ts
    └── server.ts
```
