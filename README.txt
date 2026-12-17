# Tableau A13 — version de démarrage

## Contenu
- `index.html` : tableau de bord, météo Open-Meteo, connexion Supabase, tâches et réglages synchronisés.
- `manifest.webmanifest` et `sw.js` : installation PWA et cache de base.

## Déploiement GitHub Pages
1. Crée un dépôt GitHub public nommé `tableau-a13`.
2. Téléverse les trois fichiers à la racine du dépôt.
3. Dans Settings > Pages, choisis `Deploy from a branch`, branche `main`, dossier `/ (root)`, puis Save.
4. Attends l'URL GitHub Pages et ouvre-la sur les deux téléphones.
5. Dans Réglages, saisis la Project URL et la Publishable key Supabase sur chaque téléphone.
6. Connecte-toi avec le même compte sur les deux appareils.

## Important
- Ne mets jamais une clé `service_role` ou `secret` dans cette application.
- La Publishable key est destinée au client. La sécurité des données repose sur les politiques RLS de Supabase.
- Cette première version comprend la météo et la synchronisation des tâches/réglages. Les données temps réel PRIM, l'agenda complet et les actualités seront ajoutés ensuite.
- Le bloc transports n'affiche pas encore de données en direct. Ne saisis pas ton jeton PRIM dans le code public GitHub.
