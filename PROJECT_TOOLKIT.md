# Vérifier la parité du contrat statique des modules

Base de comparaison sur `develop` au commit `4068899050c4195e908b2f2299c533c7602092ac`. Le 26 décembre 2026, capacité `web-static-page-contract` vérifiée sur Agent Toolkit 0.11.1 au commit `523e0e49f1f8b31658f267d4bbf9733318e4a02c`. Contrôle local facultatif avec Git et un clone privé autorisé. Aucun accès privé requis dans la CI publique.

## Reproduire depuis la racine

```powershell
$env:AGENT_TOOLKIT_DIR = 'D:\chemin\agent-toolkit'
npm run check
npm test
node tools/check-toolkit.mjs
```

Contrat statique de Stream Health et Stream Desk vérifié sur 3 fichiers et 4 scripts, 19 attentes absentes refusées, 5 cas synthétiques de parité et 48 tests locaux réussis. Aucun accès Twitch ou OBS réel. Rejouer aussi `node "$env:AGENT_TOOLKIT_DIR/tools/web-qa/static-page-contract/tests/compare_source.mjs" tests/module-layout.test.cjs` avec le témoin original. Node 24.22.3 local. Une présence textuelle ne garantit ni le rendu, ni la récupération des sessions. Reprise de la seule référence AGENTS ajoutée entre develop et main (776c0b1).

## Maintenance

Le profil reste dans ce dépôt. Aucun changement de l’outil générique. Conserver les deux commandes, vérifier le catalogue, les tests et les écarts avant un changement de SHA. Aucune synchronisation automatique. La réversion de la PR retire uniquement le contrôle optionnel et sa documentation.
