import React, { useState, useEffect, useRef } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  StatusBar,
  Platform,
} from 'react-native';
import { COLORS, SIZES } from './src/constants/theme';
import {
  loadTasksFromStorage,
  saveTasksToStorage,
} from './src/storage/taskStorage';
import DashboardScreen from './src/screens/DashboardScreen';
import TasksScreen from './src/screens/TasksScreen';
import AddTaskModal from './src/screens/AddTaskModal';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentTab, setCurrentTab] = useState('DASHBOARD'); // 'DASHBOARD' | 'TASKS'
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Prevent initial empty state from overwriting saved tasks
  const isInitialMount = useRef(true);

  // 1. Restore saved tasks on startup
  useEffect(() => {
    async function initializeAppData() {
      try {
        const storedTasks = await loadTasksFromStorage();
        setTasks(storedTasks);
      } catch (err) {
        console.error('Error restoring tasks:', err);
      } finally {
        setIsLoading(false);
      }
    }
    initializeAppData();
  }, []);

  // 2. Persist tasks to AsyncStorage whenever tasks state changes
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    saveTasksToStorage(tasks);
  }, [tasks]);

  // Handler: Add new task
  const handleAddTask = (newTask) => {
    setTasks((prevTasks) => [newTask, ...prevTasks]);
  };

  // Handler: Toggle completed status
  const handleToggleStatus = (taskId) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Handler: Delete task
  const handleDeleteTask = (taskId) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading CampusMate Lite...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Screen Body */}
      <View style={styles.screenContainer}>
        {currentTab === 'DASHBOARD' ? (
          <DashboardScreen
            tasks={tasks}
            onToggleStatus={handleToggleStatus}
            onDeleteTask={handleDeleteTask}
            onOpenAddTask={() => setIsAddModalOpen(true)}
            onNavigateToTasks={() => setCurrentTab('TASKS')}
          />
        ) : (
          <TasksScreen
            tasks={tasks}
            onToggleStatus={handleToggleStatus}
            onDeleteTask={handleDeleteTask}
            onOpenAddTask={() => setIsAddModalOpen(true)}
          />
        )}
      </View>

      {/* Bottom Navigation Bar */}
      <View style={styles.bottomNav}>
        {/* Dashboard Tab */}
        <TouchableOpacity
          style={[styles.navItem, currentTab === 'DASHBOARD' && styles.navItemActive]}
          onPress={() => setCurrentTab('DASHBOARD')}
          activeOpacity={0.7}
        >
          <Text style={styles.navIcon}>📊</Text>
          <Text
            style={[
              styles.navLabel,
              currentTab === 'DASHBOARD' && styles.navLabelActive,
            ]}
          >
            Dashboard
          </Text>
        </TouchableOpacity>

        {/* Center Add Action Button */}
        <TouchableOpacity
          style={styles.centerAddBtn}
          onPress={() => setIsAddModalOpen(true)}
          activeOpacity={0.85}
        >
          <Text style={styles.centerAddIcon}>+</Text>
        </TouchableOpacity>

        {/* Tasks Tab */}
        <TouchableOpacity
          style={[styles.navItem, currentTab === 'TASKS' && styles.navItemActive]}
          onPress={() => setCurrentTab('TASKS')}
          activeOpacity={0.7}
        >
          <Text style={styles.navIcon}>📋</Text>
          <Text
            style={[
              styles.navLabel,
              currentTab === 'TASKS' && styles.navLabelActive,
            ]}
          >
            Tasks ({tasks.length})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Add Task Modal */}
      <AddTaskModal
        visible={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddTask={handleAddTask}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.card,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  screenContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'space-around',
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 8,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    paddingHorizontal: 16,
    borderRadius: SIZES.radiusSm,
  },
  navItemActive: {
    backgroundColor: COLORS.primaryLight,
  },
  navIcon: {
    fontSize: 20,
    marginBottom: 2,
  },
  navLabel: {
    fontSize: SIZES.xs,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  navLabelActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  centerAddBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -16,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 6,
  },
  centerAddIcon: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '300',
    lineHeight: 30,
  },
});
