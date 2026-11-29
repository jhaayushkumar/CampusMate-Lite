import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

export default function TaskCard({ task, onToggleStatus, onDelete }) {
  const isCompleted = task.completed;

  const handleDeletePress = () => {
    Alert.alert(
      'Delete Task',
      `Are you sure you want to delete "${task.title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => onDelete(task.id),
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <View style={[styles.card, isCompleted && styles.cardCompleted]}>
      {/* Top Header Row with Status Tag and Subject */}
      <View style={styles.metaRow}>
        <View style={styles.subjectBadge}>
          <Text style={styles.subjectText} numberOfLines={1}>
            📚 {task.subject || 'General'}
          </Text>
        </View>

        <View style={[styles.statusBadge, isCompleted ? styles.badgeCompleted : styles.badgePending]}>
          <Text style={[styles.statusText, isCompleted ? styles.statusCompletedText : styles.statusPendingText]}>
            {isCompleted ? '✓ Completed' : '⏳ Pending'}
          </Text>
        </View>
      </View>

      {/* Main Content Row: Checkbox, Title & Description */}
      <View style={styles.contentRow}>
        <TouchableOpacity
          style={[styles.checkbox, isCompleted ? styles.checkboxCompleted : styles.checkboxPending]}
          onPress={() => onToggleStatus(task.id)}
          activeOpacity={0.7}
        >
          {isCompleted ? <Text style={styles.checkmark}>✓</Text> : null}
        </TouchableOpacity>

        <View style={styles.textContainer}>
          <Text style={[styles.title, isCompleted && styles.titleCompleted]}>
            {task.title}
          </Text>
          {task.description ? (
            <Text style={[styles.description, isCompleted && styles.descriptionCompleted]}>
              {task.description}
            </Text>
          ) : null}
        </View>
      </View>

      {/* Bottom Footer Row: Due Date and Actions */}
      <View style={styles.footerRow}>
        <View style={styles.dateBadge}>
          <Text style={styles.dateText}>
            📅 Due: {task.dueDate || 'No due date'}
          </Text>
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.toggleBtn}
            onPress={() => onToggleStatus(task.id)}
            activeOpacity={0.6}
          >
            <Text style={styles.toggleBtnText}>
              {isCompleted ? 'Mark Pending' : 'Mark Done'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteBtn}
            onPress={handleDeletePress}
            activeOpacity={0.6}
          >
            <Text style={styles.deleteBtnText}>🗑 Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusMd,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  cardCompleted: {
    backgroundColor: '#F8FAFC',
    borderColor: '#E2E8F0',
    opacity: 0.88,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  subjectBadge: {
    backgroundColor: COLORS.surfaceSubtle,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: SIZES.radiusPill,
    maxWidth: '60%',
  },
  subjectText: {
    fontSize: SIZES.xs,
    fontWeight: '700',
    color: COLORS.primaryDark,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: SIZES.radiusPill,
  },
  badgePending: {
    backgroundColor: COLORS.warningLight,
  },
  badgeCompleted: {
    backgroundColor: COLORS.successLight,
  },
  statusText: {
    fontSize: SIZES.xs,
    fontWeight: '700',
  },
  statusPendingText: {
    color: COLORS.warning,
  },
  statusCompletedText: {
    color: COLORS.success,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  checkboxPending: {
    borderColor: COLORS.secondary,
    backgroundColor: '#FFFFFF',
  },
  checkboxCompleted: {
    borderColor: COLORS.success,
    backgroundColor: COLORS.success,
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: SIZES.md,
    fontWeight: '700',
    color: COLORS.textPrimary,
    lineHeight: 20,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: COLORS.textMuted,
  },
  description: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: 4,
    lineHeight: 18,
  },
  descriptionCompleted: {
    color: COLORS.textMuted,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSubtle,
  },
  dateBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    fontSize: SIZES.xs,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  toggleBtn: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: COLORS.primaryLight,
  },
  toggleBtnText: {
    fontSize: SIZES.xs,
    color: COLORS.primary,
    fontWeight: '600',
  },
  deleteBtn: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: COLORS.dangerLight,
  },
  deleteBtnText: {
    fontSize: SIZES.xs,
    color: COLORS.danger,
    fontWeight: '600',
  },
});
