# early-renewal-feature

Empty Tencent Cloud Mini Program (TCMPP / TCSAS) written in TypeScript.

## Setup

```bash
npm install
npm run build      # compile .ts -> .js next to each source file
npm run watch      # recompile on save while developing
npm run typecheck  # type-check only, no output
```

Then open this folder in **TCSAS-devtools** and press Compile.

The mini program runtime only loads `.js`, so run `build` (or keep `watch` running) before compiling in devtools.
Compiled `.js` files are git-ignored. Types come from
[`miniprogram-api-typings`](https://www.npmjs.com/package/miniprogram-api-typings); shared types live in `typings/index.d.ts`.
`.ts` sources, `typings/`, `node_modules/` and the npm/TS config files are excluded from the uploaded package via `packOptions` in `project.config.json`.
