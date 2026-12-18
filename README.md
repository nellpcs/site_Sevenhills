# Seven Hills — site vitrine et commande en ligne

Site du restaurant Seven Hills (Yaoundé) : menu, panier, choix du mode de commande (sur place, à emporter, livraison) et écran de confirmation.

HTML, CSS et JavaScript vanille, sans framework ni étape de build. Seule dépendance externe : Google Fonts (les photos du menu sont pour l'instant chargées depuis Unsplash).

## Lancer en local

Ouvrir `index.html` dans un navigateur, ou servir le dossier avec n'importe quel serveur statique, par exemple :

```
npx serve .
```

## Personnaliser

Tout se règle en haut de `app.js` :

- `CONFIG` : nom, téléphone, WhatsApp, adresse, horaires, délais d'attente.
- `MENU` et `CATEGORIES` : plats, descriptions, prix (en FCFA, nombres entiers) et photos.
- `envoyerCommande(commande)` : point d'entrée à brancher sur le backend. Pour l'instant, la commande est enregistrée dans le `localStorage` du navigateur.

Le logo se trouve dans `assets/logo-seven-hills.svg` et en SVG dans `index.html`.

## Fichiers

- `index.html` : la page
- `style.css` : styles et animations
- `app.js` : données, panier, commande, effets
- `design-ref/` : maquette de référence
