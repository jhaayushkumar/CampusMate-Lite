import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

export default function Header({ title = 'CampusMate Lite', subtitle = 'Welcome back, Student!' }) {
  return (
    <View style={styles.container}>
      <View style={styles.badgeRow}>
        <View style={styles.tag}>
          <Text style={styles.tagText}>🎓 ACADEMIC PLANNER</Text>
        </View>
        <Text style={styles.appVersion}>v1.0 • MAD Project</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 14,
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  tag: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: SIZES.radiusPill,
  },
  tagText: {
    color: COLORS.primary,
    fontSize: SIZES.xs,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  appVersion: {
    fontSize: SIZES.xs,
    color: COLORS.textMuted,
    fontWeight: '500',
  },
  title: {
    fontSize: SIZES.xxl,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
    fontWeight: '400',
  },
});
