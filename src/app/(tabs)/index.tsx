import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { fetchRecipes } from '@/api/recipes';
import { RecipeCard } from '@/components/RecipeCard';
import { useColors, useSettings } from '@/context/settings';
import type { Recipe } from '@/data/recipes';

type Sort = 'title' | 'minutes';

export default function HomeScreen() {
  const settings = useSettings();
  const colors = useColors();
  const [name] = useState(settings.name);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);
  const [sort, setSort] = useState<Sort>('title');

  // On recharge la liste à chaque retour sur l'onglet, pour voir les recettes ajoutées.
  useFocusEffect(
    useCallback(() => {
      fetchRecipes()
        .then(setRecipes)
        .finally(() => setLoading(false));
    }, []),
  );

  const sorted = [...recipes].sort((a, b) =>
    sort === 'title' ? a.title.localeCompare(b.title) : a.minutes - b.minutes,
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={[styles.hello, { color: colors.text }]}>Bonjour {name} 👋</Text>
      <Text style={{ color: colors.muted }}>Qu’est-ce qu’on cuisine aujourd’hui ?</Text>

      <View style={styles.sortRow}>
        {(['title', 'minutes'] as const).map((value) => (
          <Pressable
            key={value}
            onPress={() => setSort(value)}
            style={[
              styles.chip,
              { borderColor: colors.accent },
              sort === value && { backgroundColor: colors.accent },
            ]}>
            <Text style={{ color: sort === value ? 'white' : colors.accent, fontWeight: '600' }}>
              {value === 'title' ? 'A → Z' : 'Les plus rapides'}
            </Text>
          </Pressable>
        ))}
      </View>

      {sorted.map((recipe, index) => (
        <RecipeCard
          key={index}
          recipe={recipe}
          onPress={() => router.push({ pathname: '/recipe/[id]', params: { id: recipe.id } })}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  content: { padding: 16, gap: 12 },
  hello: { fontSize: 28, fontWeight: '700' },
  sortRow: { flexDirection: 'row', gap: 8, marginVertical: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
});
