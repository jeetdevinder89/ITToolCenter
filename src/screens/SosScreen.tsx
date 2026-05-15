import { Text, View } from 'react-native';
import { Card } from '../components/Card';
import { Header } from '../components/Header';
import { emergencyGroundingSteps } from '../constants/content';
import { colors } from '../constants/theme';

export function SosScreen() {
  return (
    <>
      <Header
        title="SOS Grounding"
        subtitle="Use this when panic spikes. If you are in danger, contact local emergency services now."
      />

      <Card title="Immediate steps">
        {emergencyGroundingSteps.map((step, idx) => (
          <View key={step} style={{ flexDirection: 'row', marginBottom: 8 }}>
            <Text style={{ color: colors.accent, width: 24, fontWeight: '700' }}>{idx + 1}.</Text>
            <Text style={{ color: colors.textPrimary, flex: 1, lineHeight: 20 }}>{step}</Text>
          </View>
        ))}
      </Card>

      <Card title="Safety note">
        <Text style={{ color: colors.textSecondary, lineHeight: 20 }}>
          This app is supportive, not a replacement for professional care. If symptoms are severe or persistent,
          seek help from a licensed clinician.
        </Text>
      </Card>
    </>
  );
}
