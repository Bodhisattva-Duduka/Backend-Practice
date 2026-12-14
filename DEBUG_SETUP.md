# Express + TypeScript debugging setup

This is the short setup reference for this project and future Express + TypeScript projects. The server entry point is `src/server.ts`; it connects to MongoDB and then listens on port `3000`. The Express routes are defined in `src/app.ts`. The project uses ESM, and `tsx`, TypeScript, and the required type packages are already installed. No extra dependency is needed here.

## 1. Dependencies

For a new npm project, install Express and the TypeScript runtime/tooling:

```sh
npm install express
npm install -D typescript tsx @types/node @types/express
```

If the project already has Express, `tsx`, and TypeScript, keep those packages; don’t install them again. For pnpm, use `pnpm add express` and `pnpm add -D typescript tsx @types/node @types/express`.

## 2. TypeScript source maps

Merge these options into the project’s `tsconfig.json`, preserving its other settings. The following is this project’s configuration:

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

`tsx` runs TypeScript directly and maps execution back to `.ts` files. Source maps let VS Code bind breakpoints to the TypeScript you edit.

## 3. npm debug command

Keep existing scripts and add a script using the real entry point:

```json
"debug:inspect": "node --inspect=127.0.0.1:9229 --enable-source-maps --import tsx src/server.ts"
```

For a different project, replace `src/server.ts` with its server entry file. Run with `npm run debug:inspect` (pnpm: `pnpm run debug:inspect`). Node Inspector listens locally on port `9229`.

## 4. VS Code configuration

Create `.vscode/launch.json` in the project root. These profiles match this project; change the entry path for another project:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Express: Launch src/server.ts",
      "type": "node",
      "request": "launch",
      "runtimeExecutable": "node",
      "runtimeArgs": ["--enable-source-maps", "--import", "tsx"],
      "program": "${workspaceFolder}/src/server.ts",
      "cwd": "${workspaceFolder}",
      "console": "integratedTerminal",
      "sourceMaps": true,
      "skipFiles": ["<node_internals>/**"]
    },
    {
      "name": "Express: Attach to port 9229",
      "type": "node",
      "request": "attach",
      "address": "127.0.0.1",
      "port": 9229,
      "restart": true,
      "sourceMaps": true,
      "skipFiles": ["<node_internals>/**"]
    }
  ]
}
```

The **Launch** profile starts the app and debugger together. The **Attach** profile connects VS Code to an app you started with `npm run debug:inspect`.

## 5. Recommended workflow: terminal + attach

This is the workflow verified for this project:

1. Stop any old app session. In terminals running `npm run dev` or `npm start`, press **Ctrl+C**. Only one app should use port `3000`.
2. In a VS Code terminal, run `npm run debug:inspect`. Leave it running. Wait for `Debugger listening on ...9229`, `MongoDB connected successfully`, and `Server running on port 3000`. The server does not listen until its MongoDB connection succeeds.
3. Set a breakpoint on an executable line in `src/app.ts`.
4. In **Run and Debug**, select **Express: Attach to port 9229** and press **F5**.
5. In Postman, send **GET** `http://localhost:3000/` or **POST** `http://localhost:3000/echo` with a JSON body. VS Code should pause at a breakpoint in the matching route in `src/app.ts`; press **F5** to continue.
6. To finish, stop the VS Code debug session with **Shift+F5**, then stop the app terminal with **Ctrl+C**.

Alternatively, stop any existing app process, select **Express: Launch src/server.ts**, and press **F5**. Don’t run this profile and `npm run debug:inspect` at the same time.

## 6. If it does not start or pause

- **No `Server running...` message / `EADDRINUSE`:** another app owns port `3000`. Stop its terminal with Ctrl+C, then restart the chosen debug workflow. On Linux, inspect the owner with `ss -ltnp | grep :3000`.
- **Postman responds but VS Code does not pause:** make sure you attached to port `9229` and only the debug-started app is running. Set the breakpoint in the matching route and send the matching HTTP method/path.
- **Breakpoint is hollow/unbound:** open the project root in VS Code, confirm `sourceMap` is enabled, and restart the debug session.
- **Only `Debugger attached.` appears:** that confirms debugger connection, not that Express is listening. Check the VS Code terminal for the listening message or startup error before sending a request.

For this app, use `GET http://localhost:3000/` or `POST http://localhost:3000/echo`. The server loads `.env` with `dotenv/config`, requires a working `MONGO_URI`, and currently uses port `3000` from `src/server.ts`.

## Reuse checklist

- [ ] Confirm Node/npm, package manager, module type, and actual TypeScript entry point.
- [ ] Install missing dependencies: `express`, `typescript`, `tsx`, `@types/node`, and `@types/express`.
- [ ] Enable `sourceMap` and `inlineSources` in the existing `tsconfig.json`.
- [ ] Add the `debug:inspect` script with the real entry path.
- [ ] Add launch and attach profiles to `.vscode/launch.json` with the real entry path.
- [ ] Start exactly one app process; verify both the Inspector and app listening messages.
- [ ] Attach/launch in VS Code, set a TypeScript breakpoint, send a matching Postman request, and confirm it pauses.
