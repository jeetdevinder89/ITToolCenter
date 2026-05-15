import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, ScrollView, StyleSheet, View, Animated, Easing } from 'react-native';
import { TabBar } from './src/components/TabBar';
import { colors, spacing } from './src/constants/theme';
import { BreatheScreen } from './src/screens/BreatheScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { JournalScreen } from './src/screens/JournalScreen';
import { SleepScreen } from './src/screens/SleepScreen';
import { SosScreen } from './src/screens/SosScreen';
import { TabKey } from './src/types';
import { useEffect, useMemo, useRef, useState } from 'react';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const contentOpacity = useRef(new Animated.Value(1)).current;
  const contentTranslateY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    contentOpacity.setValue(0);
    contentTranslateY.setValue(8);

    Animated.parallel([
      Animated.timing(contentOpacity, {
        toValue: 1,
        duration: 220,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(contentTranslateY, {
        toValue: 0,
        duration: 220,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [activeTab, contentOpacity, contentTranslateY]);

  const screen = useMemo(() => {
    if (activeTab === 'breathe') {
      return <BreatheScreen />;
    }

    if (activeTab === 'journal') {
      return <JournalScreen />;
    }

    if (activeTab === 'sleep') {
      return <SleepScreen />;
    }

    if (activeTab === 'sos') {
      return <SosScreen />;
    }

    return <HomeScreen onNavigate={setActiveTab} />;
  }, [activeTab]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View pointerEvents="none" style={styles.background} />
      <View pointerEvents="none" style={styles.blobTop} />
      <View pointerEvents="none" style={styles.blobMid} />
      <ScrollView contentContainerStyle={styles.content}>
        <Animated.View
          style={{
            opacity: contentOpacity,
            transform: [{ translateY: contentTranslateY }],
          }}
        >
          {screen}
        </Animated.View>
      </ScrollView>
      <View style={styles.tabWrap}>
        <TabBar activeTab={activeTab} onChange={setActiveTab} />
      </View>
      <StatusBar style="light" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.background,
  },
  blobTop: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 140,
    backgroundColor: 'rgba(18, 171, 151, 0.12)',
    top: -70,
    right: -60,
  },
  blobMid: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 160,
    backgroundColor: 'rgba(42, 129, 255, 0.1)',
    bottom: 160,
    left: -120,
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
  },
  tabWrap: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
  },
});
