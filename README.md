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

## Languages (English / Arabic)

Texts live in `i18n/locales/en.ts` and `i18n/locales/ar.ts` and are loaded with [i18next](https://www.i18next.com/).
The runtime loads i18next from `libs/i18next.js`, a copy of the npm package transpiled to ES2017 (TCSAS devtools didn't produce `miniprogram_npm`, so Build npm isn't used). The npm package is only a devDependency for its TypeScript types. To upgrade, replace `libs/i18next.js` with the new `node_modules/i18next/dist/cjs/i18next.js`.
Each page calls `pageI18n('<section>')` and reads texts in WXML as `{{t.key}}`. Arabic turns on right-to-left layout through the `rtl` class in `app.wxss`.
