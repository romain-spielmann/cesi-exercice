# Popote

Popote est une petite app de recettes : une liste de recettes, une fiche par recette, un formulaire pour en publier une, et des réglages.

Vous venez d’arriver dans l’équipe. L’app « marche », mais les testeurs remontent plein de petits problèmes. Votre mission : les trouver, comprendre leur cause et les corriger.

## Lancer l’app

```bash
npm install
npx expo start
```

Scannez le QR code avec Expo Go (Android) ou l’appareil photo (iPhone). Testez sur votre téléphone : certains bugs ne se voient pas dans un navigateur.

L’app n’utilise pas Internet : une fausse API répond toujours en 2 secondes.

## Votre mission

L’app contient **10 bugs**. Aucun ne fait planter l’app : ce sont des écrans mal gérés, des données qui ne se mettent pas à jour, des comportements qui ne respectent pas les conventions mobiles. Tout a été vu pendant les deux premiers jours.

L’exercice se fait en deux temps.

### Phase 1 : trouver les bugs

Utilisez l’app, **sans modifier le code**. Pour chaque bug trouvé, notez dans `BUGS.md` :

1. **Le symptôme** : ce que voit l’utilisateur.
2. **Comment le reproduire** : les étapes, sur quel téléphone.

Ne corrigez rien pour l’instant : on met en commun la liste avant de passer à la suite.

### Phase 2 : corriger

Pour chaque bug de la liste commune, complétez `BUGS.md` :

3. **La cause** : le fichier et la ligne, et pourquoi ça ne marche pas.
4. **La correction** : ce que vous avez changé, et pourquoi c’est la bonne solution.

Vous pouvez utiliser l’IA. Mais à la fin, vous devez pouvoir expliquer chaque correction à l’oral, comme en entretien.

## Pistes pour chercher

- Utilisez l’app comme un vrai utilisateur : changez d’onglet, revenez en arrière, modifiez les réglages, publiez une recette, ouvrez toutes les recettes.
- Regardez ce qui se passe pendant les 2 secondes d’attente.
- Comparez avec ce qu’on attend d’une app iOS ou Android.

## Structure

```
src/
├── api/recipes.ts        Fausse API (délai de 2 s)
├── app/
│   ├── _layout.tsx       Stack racine
│   ├── (tabs)/           Onglets Recettes et Réglages
│   ├── recipe/[id].tsx   Fiche d’une recette
│   └── nouvelle.tsx      Formulaire de publication
├── components/RecipeCard.tsx
├── context/settings.tsx  Prénom et thème
└── data/recipes.ts       Les recettes
```
