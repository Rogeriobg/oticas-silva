<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/8c3ff447-5809-4b56-abe1-9e2f5eb3eb73

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Deploy na Vercel

Este projeto é um site estático em Vite + React + TypeScript.

1. Faça commit e push de `package.json`, `package-lock.json`, `index.html`, `vite.config.ts`, `vercel.json`, `.vercelignore`, `tsconfig.json` e `src/`.
2. Na Vercel, clique em **Add New → Project** e importe o repositório do GitHub.
3. Deixe os valores detectados automaticamente (ou confirme):
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. Clique em **Deploy**. Não é necessário configurar variáveis de ambiente — o site é estático e não usa `GEMINI_API_KEY` em runtime.

A pasta `boardui-main/` é um projeto separado e está ignorada via `.vercelignore` e `.gitignore`. Se não for utilizá-la, pode removê-la do repositório.
