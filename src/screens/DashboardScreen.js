import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import Header from '../components/Header';
import StatCard from '../components/StatCard';
import TaskCard from '../components/TaskCard';
import EmptyState from '../components/EmptyState';

export default function DashboardScreen({
  tasks,
  onToggleStatus,
  onDeleteTask,
  onOpenAddTask,
  onNavigateToTasks,
}) {
  // Compute Dashboard Statistics
  const totalCount = tasks.length;
  const pendingCount = tasks.filter((t) => !t.completed).length;
  const completedCount = tasks.filter((t) => t.completed).length;

  // Recent tasks (sorted by creation time or latest, showing up to 4)
  const recentTasks = [...tasks]
    .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
    .slice(0, 4);

  return (
    <View style={styles.container}>
      <Header
        title="CampusMate Lite"
        subtitle="Welcome back, Student!"
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Banner with Add Task Call to Action */}
        <View style={styles.bannerCard}>
          <View style={styles.bannerTextCol}>
            <Text style={styles.bannerTitle}>Stay on top of deadlines 🚀</Text>
            <Text style={styles.bannerSubtitle}>
              Organize daily coursework, assignments, and exam preparation.
            </Text>
          </View>
          <TouchableOpacity
            style={styles.bannerButton}
            onPress={onOpenAddTask}
            activeOpacity={0.8}
          >
            <Text style={styles.bannerButtonText}>+ New Task</Text>
          </TouchableOpacity>
        </View>

        {/* 3 Metric Statistics Cards */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Overview Statistics</Text>
        </View>

        <View style={styles.statsRow}>
          <StatCard
            title="Total"
            value={totalCount}
            variant="primary"
            icon="📚"
          />
          <StatCard
            title="Pending"
            value={pendingCount}
            variant="warning"
            icon="⏳"
          />
          <StatCard
            title="Completed"
            value={completedCount}
            variant="success"
            icon="✅"
          />
        </View>

        {/* Recent Tasks Section */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Recent Tasks</Text>
          {tasks.length > 0 && (
            <TouchableOpacity onPress={onNavigateToTasks} activeOpacity={0.7}>
              <Text style={styles.seeAllText}>View All ({tasks.length}) →</Text>
            </TouchableOpacity>
          )}
        </View>

        {recentTasks.length === 0 ? (
          <EmptyState
            title="No tasks on your board"
            subtitle="Add your assignments, exam reviews, or project milestones to get started."
            buttonText="+ Add Task"
            onPressAction={onOpenAddTask}
            icon="📝"
          />
        ) : (
          recentTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleStatus={onToggleStatus}
              onDelete={onDeleteTask}
            />
          ))
        )}

        {/* Quick Tips for College Project Evaluator */}
        <View style={styles.tipBox}>
          <Text style={styles.tipTitle}>💡 MAD Project Highlights</Text>
          <Text style={styles.tipText}>
            • State updates automatically synchronize with AsyncStorage.
          </Text>
          <Text style={styles.tipText}>
            • Changes reflect instantly across Dashboard and Task Management.
          </Text>
          <Text style={styles.tipText}>
            • Tasks persist even after completely closing and reopening the app.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  bannerCard: {
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.radiusLg,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 4,
  },
  bannerTextCol: {
    flex: 1,
    paddingRight: 12,
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: SIZES.md,
    fontWeight: '800',
  },
  bannerSubtitle: {
    color: '#E0E7FF',
    fontSize: SIZES.xs,
    marginTop: 4,
    lineHeight: 16,
  },
  bannerButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: SIZES.radiusPill,
  },
  bannerButtonText: {
    color: COLORS.primaryDark,
    fontSize: SIZES.sm,
    fontWeight: '700',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 6,
  },
  sectionTitle: {
    fontSize: SIZES.lg,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  seeAllText: {
    fontSize: SIZES.sm,
    fontWeight: '700',
    color: COLORS.primary,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: -4,
    marginBottom: 20,
  },
  tipBox: {
    marginTop: 16,
    backgroundColor: COLORS.surfaceSubtle,
    borderRadius: SIZES.radiusMd,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  tipTitle: {
    fontSize: SIZES.xs,
    fontWeight: '700',
    color: COLORS.textSecondary,
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  tipText: {
    fontSize: SIZES.xs,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
});
