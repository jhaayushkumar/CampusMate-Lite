import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

export default function StatCard({ title, value, variant = 'primary', icon = '📋' }) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'warning':
        return {
          cardBg: '#FFFDF5',
          borderColor: '#FDE68A',
          textColor: '#B45309',
          badgeBg: '#FEF3C7',
        };
      case 'success':
        return {
          cardBg: '#F6FEF9',
          borderColor: '#A7F3D0',
          textColor: '#047857',
          badgeBg: '#D1FAE5',
        };
      case 'primary':
      default:
        return {
          cardBg: '#F8FAFF',
          borderColor: '#C7D2FE',
          textColor: COLORS.primary,
          badgeBg: COLORS.primaryLight,
        };
    }
  };

  const currentVariant = getVariantStyles();

  return (
    <View style={[styles.card, { backgroundColor: currentVariant.cardBg, borderColor: currentVariant.borderColor }]}>
      <View style={styles.topRow}>
        <View style={[styles.iconContainer, { backgroundColor: currentVariant.badgeBg }]}>
          <Text style={styles.iconText}>{icon}</Text>
        </View>
        <Text style={[styles.value, { color: currentVariant.textColor }]}>{value}</Text>
      </View>
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 100,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: SIZES.radiusMd,
    borderWidth: 1.5,
    marginHorizontal: 4,
    // subtle elevation
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 16,
  },
  value: {
    fontSize: 22,
    fontWeight: '800',
  },
  title: {
    fontSize: SIZES.xs,
    fontWeight: '600',
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
});
