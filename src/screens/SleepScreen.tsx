import { Text, View } from 'react-native';
import { Card } from '../components/Card';
import { Header } from '../components/Header';
import { sleepTips } from '../constants/content';
import { colors } from '../constants/theme';

export function SleepScreen() {
  return (
    <>
      <Header title="Sleep Reset" subtitle="Small changes that improve sleep consistency over time." />

      <Card title="Tonight plan (5 minutes)">
        <Text style={{ color: colors.textSecondary, lineHeight: 22 }}>
          Try this pattern now: inhale for 4 seconds, hold for 7, exhale for 8. Repeat 4 cycles.
        </Text>
      </Card>

      <Card title="Better sleep habits">
        {sleepTips.map((tip) => (
          <View key={tip.id} style={{ marginBottom: 12 }}>
            <Text style={{ color: colors.textPrimary, fontWeight: '700', marginBottom: 3 }}>{tip.title}</Text>
            <Text style={{ color: colors.textSecondary, lineHeight: 20 }}>{tip.detail}</Text>
          </View>
        ))}
      </Card>
    </>
  );
}
