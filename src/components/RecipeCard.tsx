import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useColors } from '@/context/settings';
import type { Recipe } from '@/data/recipes';

type Props = {
  recipe: Recipe;
  onPress: () => void;
};

export function RecipeCard({ recipe, onPress }: Props) {
  const colors = useColors();
  const [favorite, setFavorite] = useState(false);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, { backgroundColor: colors.card }, pressed && { opacity: 0.7 }]}>
      <Text style={styles.emoji}>{recipe.emoji}</Text>
      <View style={styles.info}>
        <Text style={[styles.title, { color: colors.text }]}>{recipe.title}</Text>
        <Text style={{ color: colors.muted }}>
          {recipe.minutes} min · {recipe.difficulty}
        </Text>
      </View>
      <Pressable onPress={() => setFavorite(!favorite)} hitSlop={12}>
        <Text style={styles.star}>{favorite ? '★' : '☆'}</Text>
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: 16 },
  emoji: { fontSize: 32 },
  info: { flex: 1, gap: 2 },
  title: { fontSize: 17, fontWeight: '600' },
  star: { fontSize: 26, color: '#E8A10C' },
});
