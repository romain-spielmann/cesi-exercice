import { StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLORS, useSettings } from '@/context/settings';

export default function SettingsScreen() {
  const settings = useSettings();
  const { theme, setTheme } = settings;
  const colors = COLORS[theme];

  return (
    <SafeAreaView edges={['top']} style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>Réglages</Text>

      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.label, { color: colors.muted }]}>Votre prénom</Text>
        <TextInput
          value={settings.name}
          onChangeText={settings.setName}
          autoCapitalize="words"
          style={[styles.input, { color: colors.text, borderColor: colors.muted }]}
        />
      </View>

      <View style={[styles.card, styles.row, { backgroundColor: colors.card }]}>
        <Text style={[styles.rowText, { color: colors.text }]}>Thème sombre</Text>
        <Switch
          value={theme === 'dark'}
          onValueChange={(dark) => setTheme(dark ? 'dark' : 'light')}
        />
      </View>

      <Text style={[styles.version, { color: colors.muted }]}>Popote · version 1.0.0</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 16 },
  title: { fontSize: 34, fontWeight: '700' },
  card: { borderRadius: 16, padding: 16, gap: 8 },
  label: { fontSize: 14 },
  input: { borderWidth: 1, borderRadius: 12, padding: 12, fontSize: 16 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  rowText: { fontSize: 17 },
  version: { marginTop: 'auto', textAlign: 'center', fontSize: 13 },
});
