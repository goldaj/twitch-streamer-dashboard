# Instructions ChatGPT / Codex

## Mission et périmètre
Créer un produit rapidement vendable : voyant de santé Twitch discret, destiné au streamer pendant son live. Le projet est une suite modulaire à terme. Le seul MVP actif est Stream Health. Le Stream Desk existe comme module expérimental secondaire dans `modules/stream-desk/` ; le maintenir sans détourner le P0.

## À lire avant intervention
README.md, docs/PRODUCT.md, docs/ARCHITECTURE.md, docs/RESEARCH.md, docs/CODEX_ACTIVE_WORK.md, docs/TASKS.md, docs/HANDOFF.md, docs/CHATGPT_PROJECT_HISTORY.md et docs/STREAMER_SUITE_BACKLOG.md. Pour Stream Desk, docs/STREAM_DESK.md et docs/ACTIVE_TIME_ANALYTICS.md.

## Workflow et sécurité
- Branches de travail feat/* ou fix/* depuis develop ; revue, `npm run check && npm test` (Node 22+), puis develop et promotion main après accord. Ne pas écraser un historique, ni forcer une branche.
- Chaque sous-étape actualise tâches, passation et historique ; distinguer mocks, code présent et preuve de fonctionnement réel.
- Aucun secret Twitch/OBS, stream key, capture privée, export personnel ou token en Git. Pas d'authentification réelle en CI.
- Gris si observation manquante ou obsolète ; jamais de vert déduit de Twitch online/OBS seuls. Pas de rouge pour arrêt volontaire.
- Sondes uniquement autorisées et conformes aux contraintes Twitch, pas de player caché, mesure minimale et aucun enregistrement audiovisuel.
- Normalisation audio, autres widgets et analytics hors P0. Modération soumise aux permissions et protections contre les abus.
- Les données du Stream Desk sont saisies manuellement ; aucune prétention à des métriques Twitch automatiques. Les sessions importées doivent avoir des segments non chevauchants ; un segment ouvert est exclusivement le dernier d'une session live. Conserver les sauvegardes invalides sans les écraser.
- Les documents sous docs/merge-archive et les audits datés sont historiques. Ne pas suivre leurs anciennes instructions de branches ou de PR.


## Socle commun des agents

Lorsque le référentiel privé du propriétaire est accessible via un accès autorisé ou une installation locale, charger ses instructions et les skills pertinents à une révision approuvée. Les règles locales, autorisations, branches et validations restent prioritaires. Signaler les accès manquants et ne pas publier de contenu privé. Cette intégration ne constitue pas une autorisation de déploiement, d'opération financière ou d'expérimentation.

## Contrôle facultatif · Vérifier la parité du contrat statique des modules

Lire [le journal](docs/CHATGPT_PROJECT_HISTORY.md) et [le guide de reproduction](PROJECT_TOOLKIT.md). Conserver le témoin local autonome et vérifier la parité avant de modifier la révision du toolkit.
