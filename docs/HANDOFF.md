# Passation — Twitch Streamer Suite

Voir [CODEX_ACTIVE_WORK.md](CODEX_ACTIVE_WORK.md) et [TASKS.md](TASKS.md) pour l'état courant. Le 29 novembre 2026, le propriétaire a validé le retour à la vision de develop et la consolidation de ses documents avec le code de main. Un seul MVP : voyant de santé du streaming.

- `npm run check && npm test` avec Node 22+, puis `npm start`. Configurer Twitch/OBS seulement avec secrets locaux (SECURITY.md).
- Simuler les quatre états via le démonstrateur web. En réel, `viewer:null` reste volontaire jusqu'à une preuve fiable ; aucun vert automatique.
- Exécuter les essais réels du TEST_PLAN.md et résoudre VIEWER_PROBE_PLAN.md avant toute intégration de sonde. Toujours distinguer réception d'une session de lecture et réception universelle.
- Les idées cockpit, audio, compteurs, subathon, overlay, Discord, récompenses restent dans STREAMER_SUITE_BACKLOG.md.
- Stream Desk a été déplacé sans retirer ses fonctionnalités. Voir STREAM_DESK.md ; il reste indépendant et secondaire.
- Ne pas modifier le dépôt twitch-pokemon-chat-bot, indépendant. Ne pas réintroduire le projet dans l'incubateur.
- Les PR et documents datés d'octobre sont historiques ; conserver leurs preuves sans les interpréter comme des instructions courantes.

Aucun test Twitch/OBS authentifié, navigateur réel ou packaging n'est attesté par cette consolidation. Les tests automatisés valident les contrats simulés.

## 2026-12-26 — QA facultative

Contrat statique de Stream Health et Stream Desk vérifié sur 3 fichiers et 4 scripts, 19 attentes absentes refusées, 5 cas synthétiques de parité et 48 tests locaux réussis. Aucun accès Twitch ou OBS réel. Voir [le protocole](../PROJECT_TOOLKIT.md). Le P0 et les essais réels restent inchangés.
