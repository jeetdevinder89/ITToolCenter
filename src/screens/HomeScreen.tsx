import { StyleSheet, Text, View } from 'react-native';
import { Card } from '../components/Card';
import { Header } from '../components/Header';
import { PrimaryButton } from '../components/PrimaryButton';
import { TabKey } from '../types';
import { colors, radius, spacing } from '../constants/theme';

interface HomeScreenProps {
  onNavigate: (tab: TabKey) => void;
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  return (
    <>
      <Header
        title="MindReset"
        subtitle="Your 2-minute emotional first-aid space for anxiety spikes, overthinking, and sleep disruption."
      />

      <View style={styles.hero}>
        <Text style={styles.heroKicker}>TODAY'S RESET</Text>
        <Text style={styles.heroTitle}>Take one small action now.</Text>
        <Text style={styles.heroSubtitle}>
          Nervous systems calm faster with short guided actions than with willpower alone.
        </Text>
      </View>

      <Card title="Start in 60 seconds">
        <Text style={styles.bodyText}>Choose what matches your current state.</Text>
        <PrimaryButton label="I feel anxious" onPress={() => onNavigate('breathe')} />
        <PrimaryButton label="My mind is noisy" variant="secondary" onPress={() => onNavigate('journal')} />
        <PrimaryButton label="I cannot sleep" variant="secondary" onPress={() => onNavigate('sleep')} />
        <PrimaryButton label="I need immediate grounding" variant="danger" onPress={() => onNavigate('sos')} />
      </Card>

      <Card title="Why this matters">
        <Text style={styles.bodyText}>
          Chronic stress and poor sleep are among the most common global health challenges. This app helps
          people calm their nervous system quickly with practical actions.
        </Text>
      </Card>
    </>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: '#132F52',
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: '#274D7A',
  },
  heroKicker: {
    color: '#A6CEF7',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: spacing.xs,
  },
  heroTitle: {
    color: '#F7FBFF',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: spacing.xs,
  },
  heroSubtitle: {
    color: '#D1E6FA',
    fontSize: 14,
    lineHeight: 21,
  },
  bodyText: {
    color: colors.textSecondary,
    marginBottom: spacing.sm,
    lineHeight: 22,
    fontSize: 15,
  },
});
