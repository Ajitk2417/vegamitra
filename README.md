# Vegamitra Technologies
Existing v0 export with defensive fixes to header and canvas lifecycle. The exported header already declares setActive; the earlier preview error could not be reproduced here.

## Local development
Use Node.js 22 or newer and the pnpm version specified in package.json (via Corepack or a compatible installation).

    pnpm install --frozen-lockfile
    pnpm dev

Open http://localhost:3000. Before deployment run `pnpm typecheck` and `pnpm build`.

## Before publishing
Verify hello@vegamitra.com and domain ownership. Contact currently uses mailto, not a backend form. Project graphics are illustrative; verify all service and project claims. No WhatsApp number or social URLs have been supplied. Dependency installation and production build could not be completed in the editing environment; browser testing remains required.
