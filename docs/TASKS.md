# Backlog actif — voyant de santé (P0)

État consolidé au 29 novembre 2026. « Codé » signifie code et tests hors ligne, pas validation réelle.

| Phase | Tâche | État |
|---|---|---|
| S0 | Contrat vert/orange/rouge/gris | Documenté |
| S1 | Moteur, hystérésis, fraîcheur et tests | Codé |
| S2 | Interface de simulation et monitor local | Codé, pas always-on-top |
| S3 | OBS WebSocket 5, émission/reconnexion/pertes | Codé, essai réel à faire |
| S4 | Twitch Helix live/offline | Codé, essai réel à faire ; EventSub non intégré |
| S5 | Sonde viewer vidéo/audio fiable, intégration au moteur | R&D critique ; capture d'onglet expérimentale non reliée |
| S6 | Calibration réelle : silences, images statiques, panne, latence | À faire |
| S7 | Fenêtre always-on-top, streamer-only, packaging Windows | À faire |
| S8 | Validation commerciale et distribution | À faire |

## Hors MVP
P1 cockpit ; P2 compteurs, subathon, overlay privé, Discord ; P3/R&D cohérence audio casque/stream et récompenses Twitch. Voir STREAMER_SUITE_BACKLOG.md. Le module secondaire Stream Desk est conservé, avec validation renforcée des sessions ; pas de nouvelle fonctionnalité statistique prioritaire.

## Acceptation
Vert seulement avec preuve récente Twitch + OBS + réception viewer ; orange sur incident confirmé en live ; rouge sur arrêt involontaire confirmé ; gris si preuve insuffisante. Aucun lecteur caché. Tester réellement avant toute annonce de fonctionnement en production.

- [x] 2026-12-26 — Reproduire le contrat statique des modules hors ligne (voir PROJECT_TOOLKIT.md).
