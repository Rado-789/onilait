# ONILAIT-App-Finances
Application de gestion d'élevage laitier (Malagasy / Français).

## Lancer en local
npm install
npm run dev

## Mettre en ligne (Cloudflare Pages + GitHub)
1. Pousser ce dossier sur GitHub (branche main).
2. Cloudflare Dashboard > Workers & Pages > Create > Pages > Connect to Git.
3. Framework preset: Vite — Build command: npm run build — Output: dist.
4. Chaque `git push` republie automatiquement.
