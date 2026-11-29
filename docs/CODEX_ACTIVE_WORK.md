# Codex : travail actif et ordre de reprise

Mise à jour : 2026-11-29. Les branches main/develop ont été réconciliées en préservant les deux historiques : code consolidé de main, contrat et backlog de develop. Les PR #1, #7, #8, #9 sont historiques ; les fonctionnalités fusionnées sont dans le dépôt courant. Ne pas repartir d'une ancienne branche.

## État technique
- Moteur santé `src/health.mjs`, collecteur, OBS WebSocket 5, Helix Get Streams et serveur local `monitor/` intégrés. Les tests sont simulés, sans connexion réelle.
- `/probe/` : capture autorisée d'onglet, RMS, progression des frames de capture ; aucune preuve spécifique de lecture du player Twitch, aucune remontée au moteur. Vert réel interdit.
- `modules/stream-desk/` : code préservé et isolé, segments validés, imports et archives protégés contre données invalides. Ce module n'est pas le P0.
- Exécuter `npm run check && npm test` et consulter la CI consolidée. Les tests ne valident pas l'expérience sur un vrai stream.

## Prochaines actions P0
1. Avec le propriétaire et identifiants locaux, tester OBS et Twitch en réel selon TEST_PLAN.md ; mesurer délais, coupures, reconnexions, faux positifs.
2. Concevoir puis vérifier la preuve viewer image/audio selon VIEWER_PROBE_PLAN.md, avec consentement et respect des contraintes du player. Ne pas raccorder la sonde exploratoire telle quelle.
3. Intégrer seulement une preuve validée et récente, puis calibrer les quatre états.
4. Fenêtre always-on-top, confidentialité streamer-only, packaging et validation commerciale.
5. Le cockpit et les autres modules suivent selon STREAMER_SUITE_BACKLOG.md, pas avant le P0.

Le dépôt incubateur a déjà été nettoyé ; ne pas réintroduire ce projet autonome. Lire AGENTS.md et HANDOFF.md. Ne jamais inventer un historique ou un test réel.
