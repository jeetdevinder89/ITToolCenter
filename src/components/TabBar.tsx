import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TabKey } from '../types';
import { colors, radius, spacing } from '../constants/theme';

const tabs: Array<{ key: TabKey; label: string; icon: keyof typeof Ionicons.glyphMap }> = [
  { key: 'home', label: 'Home', icon: 'home-outline' },
  { key: 'breathe', label: 'Breathe', icon: 'leaf-outline' },
  { key: 'journal', label: 'Journal', icon: 'create-outline' },
  { key: 'sleep', label: 'Sleep', icon: 'moon-outline' },
  { key: 'sos', label: 'SOS', icon: 'alert-circle-outline' },
];

interface TabBarProps {
  activeTab: TabKey;
  onChange: (tab: TabKey) => void;
}

export function TabBar({ activeTab, onChange }: TabBarProps) {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const active = tab.key === activeTab;
        return (
          <Pressable
            key={tab.key}
            onPress={() => onChange(tab.key)}
            style={[styles.tab, active && styles.tabActive]}
          >
            <Ionicons
              name={active ? tab.icon.replace('-outline', '') as keyof typeof Ionicons.glyphMap : tab.icon}
              size={16}
              style={[styles.icon, active && styles.iconActive]}
            />
            <Text style={[styles.label, active && styles.labelActive]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderColor: colors.border,
    borderWidth: 1,
    paddingHorizontal: spacing.xs,
    paddingVertical: spacing.xs,
    shadowColor: colors.shadow,
    shadowOpacity: 1,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    elevation: 2,
  },
  tab: {
    width: '19%',
    borderRadius: radius.md,
    paddingVertical: 8,
    paddingHorizontal: spacing.xs,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: 'rgba(18, 171, 151, 0.14)',
  },
  icon: {
    color: colors.textSecondary,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  iconActive: {
    color: colors.accent,
  },
  label: {
    color: colors.textSecondary,
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
  },
  labelActive: {
    color: colors.accent,
  },
});
