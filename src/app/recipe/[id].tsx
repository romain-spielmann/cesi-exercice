import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';

import { fetchRecipe } from '@/api/recipes';
import { useColors } from '@/context/settings';
import type { Recipe } from '@/data/recipes';

export default function RecipeScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const [error, setError] = useState<string | null>(null);
  const [recipe, setRecipe] = useState<Recipe | null>(null);

  useEffect(() => {
    let ignore = false;
    fetchRecipe(id)
      .then((data) => {
        if (!ignore) setRecipe(data);
      })
      .catch((e: Error) => {
        if (!ignore) setError(e.message || 'Une erreur est survenue');
      });
    return () => {
      ignore = true;
    };
  }, [id]);

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }
  if (!recipe) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: recipe.title }} />
      <Text style={styles.emoji}>{recipe.emoji}</Text>
      <Text style={[styles.meta, { color: colors.muted }]}>
        {recipe.minutes} min · {recipe.difficulty}
      </Text>
      <Text style={[styles.description, { color: colors.text }]}>{recipe.description}</Text>

      <Text style={[styles.section, { color: colors.text }]}>Ingrédients</Text>
      {recipe.ingredients.map((ingredient) => (
        <Text key={ingredient} style={[styles.ingredient, { color: colors.text }]}>
          • {ingredient}
        </Text>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  content: { padding: 20, gap: 8 },
  emoji: { fontSize: 72, textAlign: 'center' },
  meta: { textAlign: 'center', fontSize: 15 },
  description: { fontSize: 17, lineHeight: 24, marginTop: 12 },
  section: { fontSize: 20, fontWeight: '700', marginTop: 20 },
  ingredient: { fontSize: 16 },
  error: { color: 'red', textAlign: 'center' },
});
