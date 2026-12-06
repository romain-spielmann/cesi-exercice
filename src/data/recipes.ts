export type Recipe = {
  id: string;
  title: string;
  emoji: string;
  minutes: number;
  difficulty: 'Facile' | 'Moyen' | 'Difficile';
  description: string;
  ingredients: string[];
};

export const RECIPES: Recipe[] = [
  {
    id: '1',
    title: 'Crêpes',
    emoji: '🥞',
    minutes: 30,
    difficulty: 'Facile',
    description: 'La pâte repose 1 h si vous avez le temps, sinon ça marche aussi.',
    ingredients: ['250 g de farine', '4 œufs', '50 cl de lait', '1 pincée de sel'],
  },
  {
    id: '2',
    title: 'Ratatouille',
    emoji: '🍆',
    minutes: 75,
    difficulty: 'Moyen',
    description: 'Cuire chaque légume séparément avant de tout réunir.',
    ingredients: ['1 aubergine', '2 courgettes', '1 poivron', '4 tomates', '1 oignon'],
  },
  {
    id: '3',
    title: 'Croque-monsieur',
    emoji: '🥪',
    minutes: 15,
    difficulty: 'Facile',
    description: 'Une touche de béchamel sur le dessus et c’est un croque de bistrot.',
    ingredients: ['4 tranches de pain de mie', '2 tranches de jambon', '100 g d’emmental'],
  },
  {
    id: '4',
    title: 'Bœuf bourguignon',
    emoji: '🍲',
    minutes: 210,
    difficulty: 'Difficile',
    description: 'Encore meilleur réchauffé le lendemain.',
    ingredients: ['1 kg de bœuf', '75 cl de vin rouge', '200 g de lardons', '250 g de champignons'],
  },
  {
    id: '5',
    title: 'Salade niçoise',
    emoji: '🥗',
    minutes: 20,
    difficulty: 'Facile',
    description: 'Pas de riz, pas de pommes de terre : la vraie, selon les Niçois.',
    ingredients: ['4 tomates', '2 œufs durs', '1 boîte de thon', 'Olives noires', 'Anchois'],
  },
  {
    id: '6',
    title: 'Quiche lorraine',
    emoji: '🥧',
    minutes: 50,
    difficulty: 'Moyen',
    description: 'Pas de fromage dans la recette d’origine.',
    ingredients: ['1 pâte brisée', '200 g de lardons', '3 œufs', '20 cl de crème'],
  },
  {
    id: '7',
    title: 'Tarte au citron meringuée',
    emoji: '🍋',
    minutes: 90,
    difficulty: 'Difficile',
    description: 'La meringue italienne tient mieux que la meringue française.',
    ingredients: ['1 pâte sablée', '3 citrons', '4 œufs', '150 g de sucre'],
  },
  {
    id: '8',
    title: 'Mousse au chocolat',
    emoji: '🍫',
    minutes: 25,
    difficulty: 'Moyen',
    description: 'À préparer la veille pour qu’elle prenne bien.',
    ingredients: ['200 g de chocolat noir', '6 œufs', '1 pincée de sel'],
  },
];
