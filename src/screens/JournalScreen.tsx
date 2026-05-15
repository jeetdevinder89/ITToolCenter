import { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Card } from '../components/Card';
import { Header } from '../components/Header';
import { PrimaryButton } from '../components/PrimaryButton';
import { colors, radius, spacing } from '../constants/theme';
import { getJournalEntries, saveJournalEntry } from '../services/storage';
import { JournalEntry } from '../types';

export function JournalScreen() {
  const [value, setValue] = useState('');
  const [entries, setEntries] = useState<JournalEntry[]>([]);

  useEffect(() => {
    getJournalEntries().then(setEntries);
  }, []);

  const onSave = async () => {
    const trimmed = value.trim();
    if (!trimmed) {
      return;
    }

    await saveJournalEntry(trimmed);
    setEntries(await getJournalEntries());
    setValue('');
  };

  return (
    <>
      <Header title="Thought Journal" subtitle="Dump thoughts quickly to reduce rumination and mental load." />

      <Card title="Write for 2 minutes">
        <TextInput
          multiline
          placeholder="What is on your mind right now?"
          placeholderTextColor={colors.textSecondary}
          value={value}
          onChangeText={setValue}
          style={styles.input}
        />
        <PrimaryButton label="Save Entry" onPress={onSave} />
      </Card>

      <Card title="Recent Entries">
        {entries.length === 0 ? (
          <Text style={styles.empty}>No entries yet. Start with one sentence.</Text>
        ) : (
          entries.slice(0, 5).map((entry) => (
            <View key={entry.id} style={styles.entry}>
              <Text style={styles.entryText}>{entry.text}</Text>
              <Text style={styles.entryTime}>{new Date(entry.createdAt).toLocaleString()}</Text>
            </View>
          ))
        )}
      </Card>
    </>
  );
}

const styles = StyleSheet.create({
  input: {
    minHeight: 110,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.md,
    color: colors.textPrimary,
    padding: spacing.sm,
    textAlignVertical: 'top',
    marginBottom: spacing.sm,
    backgroundColor: '#0F1730',
  },
  empty: {
    color: colors.textSecondary,
  },
  entry: {
    borderTopColor: colors.border,
    borderTopWidth: 1,
    paddingTop: spacing.sm,
    marginTop: spacing.sm,
  },
  entryText: {
    color: colors.textPrimary,
    lineHeight: 20,
  },
  entryTime: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: spacing.xs,
  },
});
