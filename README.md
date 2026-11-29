# Twitch Streamer Suite

**MVP unique : Stream Health**, un voyant discret destiné au streamer, indiquant si le live reste visible et audible. La suite modulaire est la vision à long terme ; le tableau statistique existant est secondaire.

## État réel

| État | Signification |
|---|---|
| Vert | Twitch live, OBS envoi sain et preuve récente de réception image/audio côté spectateur. Simulation seulement aujourd'hui. |
| Orange | Twitch live mais anomalie confirmée. |
| Rouge | Coupure involontaire confirmée après délai de grâce. |
| Gris | Avant live, arrêt volontaire, preuve manquante ou périmée. |

Le moteur de décision, les connecteurs Twitch Helix/OBS WebSocket et l'interface locale sont codés. **La sonde spectateur n'est pas intégrée : le vrai voyant ne peut pas devenir vert.** `/probe/` est une expérience de capture d'onglet volontaire et non une preuve du décodage Twitch. Les tests sont hors ligne ; aucune validation en live ni fenêtre always-on-top livrée.

## Démarrer le voyant (Node.js 22+)

```bash
npm run check
npm test
npm start
```

Ouvrir http://127.0.0.1:8767/. Configurer les variables locales décrites dans [.env.example](.env.example) et [docs/SECURITY.md](docs/SECURITY.md). Ne jamais committer de secrets. Le serveur lit l'environnement du processus ; il ne charge pas automatiquement un fichier .env. Armer la surveillance avant le direct et désarmer lors de l'arrêt volontaire. Lire [docs/TEST_PLAN.md](docs/TEST_PLAN.md) pour les essais encore nécessaires.

## Démonstration et module secondaire

Depuis la racine : `python -m http.server 8000 --bind 127.0.0.1`, puis http://localhost:8000/. Le lien principal mène au voyant réel sur son port local ; `/web/` est une simulation. Le module [Stream Desk](modules/stream-desk/) est disponible à http://localhost:8000/modules/stream-desk/ : lecteur/chat officiels, journal manuel, chronomètre, archive et exports. Il ne collecte pas de statistiques automatiques. Le changement de chemin conserve les clés de stockage pour une même origine (protocole, hôte, port). Voir [guide du module](docs/STREAM_DESK.md).

## Priorités et passation

- P0 : rendre le voyant fiable en conditions réelles, notamment la preuve viewer.
- P1 : cockpit de lancement des outils.
- P2 : compteur, subathon, overlay privé, Discord simplifié.
- P3/R&D : cohérence audio casque/stream et automatisations de récompenses.

[Backlog de la suite](docs/STREAMER_SUITE_BACKLOG.md) · [Backlog actif](docs/TASKS.md) · [Reprise Codex](docs/CODEX_ACTIVE_WORK.md) · [Produit](docs/PRODUCT.md) · [Architecture](docs/ARCHITECTURE.md) · [Historique](docs/CHATGPT_PROJECT_HISTORY.md).

`main` est la branche de référence stable, `develop` la branche d'intégration. Les deux historiques ont été réunis le 29 novembre 2026 ; les changements se font sur des branches dédiées, puis intégration et promotion après validation. Les archives de fusion précédentes restent historiques.
