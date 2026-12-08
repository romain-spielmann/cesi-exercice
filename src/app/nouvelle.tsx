import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

import { addRecipe } from '@/api/recipes';
import { useColors } from '@/context/settings';

export default function NewRecipeScreen() {
  const colors = useColors();
  const [title, setTitle] = useState('');
  const [minutes, setMinutes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  async function submit() {
    if (sending) return;
    if (title.trim().length < 2 || !Number(minutes)) {
      setError('Donnez un nom et une durée en minutes.');
      return;
    }
    setError(null);
    setSending(true);
    try {
      await addRecipe({ title: title.trim(), minutes: Number(minutes) });
      router.back();
    } catch {
      setError('La recette n’a pas pu être publiée. Réessayez.');
    } finally {
      setSending(false);
    }
  }

  return (
    <KeyboardAwareScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled">
      <Text style={styles.illustration}>👩‍🍳</Text>
      <Text style={[styles.lead, { color: colors.muted }]}>
        Partagez votre recette avec la communauté Popote.
      </Text>

      <Text style={[styles.label, { color: colors.text }]}>Nom de la recette</Text>
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Gratin dauphinois"
        returnKeyType="next"
        style={[styles.input, { color: colors.text, backgroundColor: colors.card }]}
      />

      <Text style={[styles.label, { color: colors.text }]}>Durée (minutes)</Text>
      <TextInput
        value={minutes}
        onChangeText={setMinutes}
        placeholder="45"
        keyboardType="number-pad"
        style={[styles.input, { color: colors.text, backgroundColor: colors.card }]}
      />

      {error && <Text style={styles.error}>{error}</Text>}

      <Pressable
        onPress={submit}
        disabled={sending}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: colors.accent },
          (pressed || sending) && { opacity: 0.7 },
        ]}>
        <Text style={styles.buttonText}>{sending ? 'Publication…' : 'Publier la recette'}</Text>
      </Pressable>
    </KeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  container: { padding: 20, gap: 8, paddingBottom: 32 },
  illustration: { fontSize: 120, textAlign: 'center' },
  lead: { textAlign: 'center', fontSize: 16, marginBottom: 24 },
  label: { fontSize: 15, fontWeight: '600', marginTop: 8 },
  input: { borderRadius: 12, padding: 14, fontSize: 16 },
  error: { color: '#C92A2A', marginTop: 4 },
  button: { marginTop: 16, padding: 16, borderRadius: 12, alignItems: 'center' },
  buttonText: { color: 'white', fontWeight: '600', fontSize: 16 },
});
