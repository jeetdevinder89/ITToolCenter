import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { Card } from '../components/Card';
import { Header } from '../components/Header';
import { PrimaryButton } from '../components/PrimaryButton';
import { colors, spacing } from '../constants/theme';
import { useBreathingSession } from '../hooks/useBreathingSession';

export function BreatheScreen() {
  const { isRunning, round, totalRounds, currentPhase, secondsLeft, start, pause, reset } = useBreathingSession(6);
  const pulseScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!isRunning) {
      pulseScale.stopAnimation();
      pulseScale.setValue(1);
      return;
    }

    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseScale, {
          toValue: 1.12,
          duration: 1400,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(pulseScale, {
          toValue: 0.96,
          duration: 1400,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );

    pulse.start();
    return () => pulse.stop();
  }, [isRunning, pulseScale]);

  return (
    <>
      <Header title="Guided Breathing" subtitle="4-4-6 pattern to calm heart rate and reduce stress fast." />

      <Card>
        <View style={styles.centered}>
          <Text style={styles.phase}>{currentPhase}</Text>
          <Animated.View style={[styles.orb, { transform: [{ scale: pulseScale }] }]}>
            <Text style={styles.timer}>{secondsLeft}s</Text>
          </Animated.View>
          <Text style={styles.round}>Round {round} / {totalRounds}</Text>
        </View>
      </Card>

      <Card title="Controls">
        {!isRunning ? (
          <PrimaryButton label="Start Session" onPress={start} />
        ) : (
          <PrimaryButton label="Pause" variant="secondary" onPress={pause} />
        )}
        <PrimaryButton label="Reset" variant="secondary" onPress={reset} />
      </Card>
    </>
  );
}

const styles = StyleSheet.create({
  centered: {
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  phase: {
    color: colors.accent,
    fontSize: 22,
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  orb: {
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: 'rgba(18, 171, 151, 0.13)',
    borderWidth: 2,
    borderColor: 'rgba(18, 171, 151, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  timer: {
    color: colors.textPrimary,
    fontSize: 52,
    fontWeight: '800',
  },
  round: {
    color: colors.textSecondary,
    fontSize: 14,
    marginTop: spacing.md,
  },
});
