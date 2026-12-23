# Cloud Integration Project

**GOMYCODE — Integration & Cloud Fundamentals**  
**Étudiant : Mohamed Taha Chercheri**

Tunis.explore est une landing page React en français qui permet de découvrir la Médina de Tunis, Sidi Bou Saïd et Carthage. Le bloc Google Maps est au centre de la page et change de destination en fonction des boutons et des cartes sélectionnés.

## Fonctionnalités et technologies

- React et Vite : application à composants avec état local (`useState`).
- Google Maps : carte interactive responsive intégrée avec un iframe, changement de lieu, lien pour ouvrir le lieu sur Google Maps.
- Bootstrap : conteneurs, grille responsive, espacements et utilitaires de mise en page.
- Lucide React : icônes ; CSS personnalisé pour identité graphique et navigation clavier.
- Aucune localisation GPS personnelle n'est demandée.

## Exécution locale

Installer Node.js (version 20.19+ ou 22.12+, selon les exigences de Vite) puis, dans le dossier du projet :

```bash
npm install
npm run dev
```

Ouvrir l'adresse affichée par Vite (généralement http://localhost:5173). Pour produire les fichiers statiques :

```bash
npm run build
npm run preview
```

## Google Maps

Le projet fonctionne avec un iframe Google Maps public sans clé configurée, sous réserve que le navigateur et le réseau autorisent son chargement. Un lien externe est toujours disponible. Pour utiliser **l'API Maps Embed officielle**, activer Maps Embed API dans un projet Google Cloud et créer une clé restreinte aux sites autorisés et à cette API. Copier `.env.example` vers `.env.local`, puis ajouter la valeur de `VITE_GOOGLE_MAPS_API_KEY` et redémarrer Vite. Ne pas publier la valeur dans le code source ou dans Git. Une clé Vite étant disponible dans le navigateur après compilation, ses restrictions sont obligatoires en production.

Le composant `App.jsx` contient la sélection de destination et l'iframe ; `places.js` définit les destinations et construit l'URL de la carte.

## Soumettre le travail sur GitHub

1. Créer un nouveau dépôt sur GitHub nommé `Cloud-Integration-Project`.
2. Depuis ce dossier :

```bash
git init
git add .
git commit -m "Create cloud integration landing page"
git branch -M main
git remote add origin https://github.com/VOTRE-UTILISATEUR/Cloud-Integration-Project.git
git push -u origin main
```

Ne pas envoyer `node_modules` ni `.env.local`. Pour permettre à l'instructeur de consulter le dépôt, vérifier ses droits d'accès, puis copier l'URL du dépôt dans le checkpoint GOMYCODE.

### Publication facultative avec GitHub Pages

Une configuration GitHub Actions est fournie. Dans Settings → Pages, choisir GitHub Actions comme source. Le workflow crée la version de production et la déploie. En mode avec clé officielle, configurer une variable GitHub Actions `VITE_GOOGLE_MAPS_API_KEY` avec une clé restreinte aux référents de GitHub Pages (elle sera exposée au client compilé, comme toute clé Maps pour navigateur).

## Vérifications

- Ouvrir l'app et tester les trois destinations ; le titre et l'adresse de la carte doivent changer.
- Tester les liens externes et la navigation vers la carte.
- Réduire la largeur de l'écran : la carte doit rester lisible et les cartes de destination doivent s'empiler.
- Vérifier que Google Maps s'affiche réellement sur son propre navigateur avant de soumettre.

## Documentation

- [Intégration Google Maps dans React — LogRocket (ressource du checkpoint)](https://blog.logrocket.com/integrating-google-maps-react/)
- [Google Maps : partager ou intégrer une carte](https://support.google.com/maps/answer/7101463)
- [Documentation officielle Maps Embed API](https://developers.google.com/maps/documentation/embed/embedding-map)
- [Bootstrap](https://getbootstrap.com/docs/5.3/getting-started/introduction/)
- [Lucide React](https://lucide.dev/guide/packages/lucide-react)
