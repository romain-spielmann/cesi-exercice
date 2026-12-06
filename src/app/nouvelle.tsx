import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { addRecipe } from '@/api/recipes';
import { useColors } from '@/context/settings';

export default function NewRecipeScreen() {
  const colors = useColors();
  const [title, setTitle] = useState('');
  const [minutes, setMinutes] = useState('');
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    if (title.trim().length < 2 || !Number(minutes)) {
      setError('Donnez un nom et une durée en minutes.');
      return;
    }
    setError(null);
    await addRecipe({ title: title.trim(), minutes: Number(minutes) });
    setTitle('');
    setMinutes('');
    router.back();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.illustration}>👩‍🍳</Text>
      <Text style={[styles.lead, { color: colors.muted }]}>
        Partagez votre recette avec la communauté Popote.
      </Text>

      <Text style={[styles.label, { color: colors.text }]}>Nom de la recette</Text>
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Gratin dauphinois"
        style={[styles.input, { color: colors.text, backgroundColor: colors.card }]}
      />

      <Text style={[styles.label, { color: colors.text }]}>Durée (minutes)</Text>
      <TextInput
        value={minutes}
        onChangeText={setMinutes}
        placeholder="45"
        style={[styles.input, { color: colors.text, backgroundColor: colors.card }]}
      />

      {error && <Text style={styles.error}>{error}</Text>}

      <Pressable
        onPress={submit}
        style={({ pressed }) => [styles.button, { backgroundColor: colors.accent }, pressed && { opacity: 0.7 }]}>
        <Text style={styles.buttonText}>Publier la recette</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 8, justifyContent: 'flex-end', paddingBottom: 32 },
  illustration: { fontSize: 120, textAlign: 'center' },
  lead: { textAlign: 'center', fontSize: 16, marginBottom: 24 },
  label: { fontSize: 15, fontWeight: '600', marginTop: 8 },
  input: { borderRadius: 12, padding: 14, fontSize: 16 },
  error: { color: '#C92A2A', marginTop: 4 },
  button: { marginTop: 16, padding: 16, borderRadius: 12, alignItems: 'center' },
  buttonText: { color: 'white', fontWeight: '600', fontSize: 16 },
});
