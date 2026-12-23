# World Football Manager 27 — GitHub Pages build

This is the standalone single-player build. It runs entirely in the browser and saves the career in this browser's local storage, so it does not need the Higgsfield WebSocket/room server.

## Publish
1. Create or open a GitHub repository for the game.
2. Upload the **contents** of this folder (`index.html`, `client.js`, `logic.js`, and `assets/`) to the repository's root.
3. In the repository, open **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main` and `/(root)`, then save.
5. Open the Pages URL GitHub shows you.

The game is single-player and each browser keeps its own saved career. Clearing that browser's site data will clear its saved career.
