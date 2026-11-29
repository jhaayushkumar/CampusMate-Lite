import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import Header from '../components/Header';
import TaskCard from '../components/TaskCard';
import EmptyState from '../components/EmptyState';

export default function TasksScreen({
  tasks,
  onToggleStatus,
  onDeleteTask,
  onOpenAddTask,
}) {
  const [filter, setFilter] = useState('ALL'); // 'ALL', 'PENDING', 'COMPLETED'
  const [searchQuery, setSearchQuery] = useState('');

  // Counts for filter tabs
  const pendingCount = tasks.filter((t) => !t.completed).length;
  const completedCount = tasks.filter((t) => t.completed).length;

  // Filter & Search Logic
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      // Status filter
      if (filter === 'PENDING' && task.completed) return false;
      if (filter === 'COMPLETED' && !task.completed) return false;

      // Search query filter (title or subject)
      if (searchQuery.trim().length > 0) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = task.title.toLowerCase().includes(query);
        const matchesSubject = (task.subject || '').toLowerCase().includes(query);
        return matchesTitle || matchesSubject;
      }
      return true;
    });
  }, [tasks, filter, searchQuery]);

  return (
    <View style={styles.container}>
      <Header
        title="Task Manager"
        subtitle="Organize, filter, and track all course deliverables"
      />

      {/* Search Input Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search by title or subject..."
            placeholderTextColor={COLORS.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
            clearButtonMode="while-editing"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Text style={styles.clearSearch}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Filter Tabs (All, Pending, Completed) */}
      <View style={styles.filterRow}>
        <TouchableOpacity
          style={[styles.filterTab, filter === 'ALL' && styles.filterTabActive]}
          onPress={() => setFilter('ALL')}
          activeOpacity={0.7}
        >
          <Text style={[styles.filterTabText, filter === 'ALL' && styles.filterTabTextActive]}>
            All ({tasks.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterTab, filter === 'PENDING' && styles.filterTabActive]}
          onPress={() => setFilter('PENDING')}
          activeOpacity={0.7}
        >
          <Text style={[styles.filterTabText, filter === 'PENDING' && styles.filterTabTextActive]}>
            ⏳ Pending ({pendingCount})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterTab, filter === 'COMPLETED' && styles.filterTabActive]}
          onPress={() => setFilter('COMPLETED')}
          activeOpacity={0.7}
        >
          <Text style={[styles.filterTabText, filter === 'COMPLETED' && styles.filterTabTextActive]}>
            ✓ Done ({completedCount})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Task List */}
      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onToggleStatus={onToggleStatus}
            onDelete={onDeleteTask}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            title={
              searchQuery.length > 0
                ? 'No matching tasks'
                : filter === 'COMPLETED'
                ? 'No completed tasks yet'
                : filter === 'PENDING'
                ? 'All caught up!'
                : 'No tasks added yet'
            }
            subtitle={
              searchQuery.length > 0
                ? `No tasks matched "${searchQuery}". Try a different keyword.`
                : filter === 'COMPLETED'
                ? 'Mark your pending tasks as done to see them listed here.'
                : filter === 'PENDING'
                ? 'Great job! You have completed all scheduled tasks.'
                : 'Start tracking your academic assignments and labs now.'
            }
            buttonText={searchQuery.length > 0 ? 'Clear Search' : '+ Add New Task'}
            onPressAction={searchQuery.length > 0 ? () => setSearchQuery('') : onOpenAddTask}
            icon={filter === 'COMPLETED' ? '🎉' : '📚'}
          />
        }
      />

      {/* Floating Add Button for fast access */}
      <TouchableOpacity
        style={styles.fab}
        onPress={onOpenAddTask}
        activeOpacity={0.85}
      >
        <Text style={styles.fabText}>+ Add Task</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    backgroundColor: COLORS.card,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceSubtle,
    borderRadius: SIZES.radiusMd,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchIcon: {
    marginRight: 8,
    fontSize: 14,
  },
  searchInput: {
    flex: 1,
    fontSize: SIZES.sm,
    color: COLORS.textPrimary,
    padding: 0,
  },
  clearSearch: {
    fontSize: 14,
    color: COLORS.textMuted,
    paddingHorizontal: 6,
  },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: 8,
  },
  filterTab: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: SIZES.radiusPill,
    backgroundColor: COLORS.surfaceSubtle,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  filterTabActive: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primary,
  },
  filterTabText: {
    fontSize: SIZES.xs,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  filterTabTextActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  listContent: {
    padding: 16,
    paddingBottom: 90, // Leave room for FAB and TabBar
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: SIZES.radiusPill,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  fabText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: SIZES.sm,
  },
});
