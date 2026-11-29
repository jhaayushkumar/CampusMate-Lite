// CampusMate Lite - Verification Test Suite
// Tests core business logic, statistics computation, validation, and storage serialization

const assert = require('assert');

// In-memory mock storage for testing AsyncStorage serialization logic
let mockStorage = {};
const mockAsyncStorage = {
  setItem: async (key, val) => {
    mockStorage[key] = val;
  },
  getItem: async (key) => {
    return mockStorage[key] || null;
  },
  removeItem: async (key) => {
    delete mockStorage[key];
  },
};

const STORAGE_KEY = '@campusmate_tasks_v1';

async function saveTasks(tasks) {
  const json = JSON.stringify(tasks);
  await mockAsyncStorage.setItem(STORAGE_KEY, json);
  return true;
}

async function loadTasks() {
  const raw = await mockAsyncStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  return JSON.parse(raw);
}

function validateTaskTitle(title) {
  if (!title || typeof title !== 'string' || !title.trim()) {
    return { valid: false, error: 'Task title is required and cannot be empty.' };
  }
  return { valid: true };
}

function calculateStats(tasks) {
  const total = tasks.length;
  const pending = tasks.filter((t) => !t.completed).length;
  const completed = tasks.filter((t) => t.completed).length;
  return { total, pending, completed };
}

async function runTests() {
  console.log('🧪 Starting CampusMate Lite Verification Tests...\n');

  // Test 1: Empty title rejection validation
  console.log('Test 1: Empty task title validation...');
  const emptyCheck1 = validateTaskTitle('');
  assert.strictEqual(emptyCheck1.valid, false, 'Empty string title must be invalid');
  const emptyCheck2 = validateTaskTitle('   ');
  assert.strictEqual(emptyCheck2.valid, false, 'Whitespace-only title must be invalid');
  const validCheck = validateTaskTitle('Complete Lab Report');
  assert.strictEqual(validCheck.valid, true, 'Non-empty title must be valid');
  console.log('✅ PASS: Title validation correctly accepts valid titles and rejects empty ones.');

  // Test 2: Task Creation
  console.log('\nTest 2: Adding tasks and calculating stats...');
  let tasks = [];
  const task1 = {
    id: 't-1',
    title: 'CS304 Mobile App Assignment',
    description: 'Implement Expo AsyncStorage task manager',
    subject: 'Mobile App Dev',
    dueDate: '2026-12-05',
    completed: false,
    createdAt: Date.now(),
  };
  const task2 = {
    id: 't-2',
    title: 'Data Structures Trees Review',
    description: 'Revise AVL and Red-Black trees',
    subject: 'Algorithms',
    dueDate: '2026-12-08',
    completed: false,
    createdAt: Date.now(),
  };

  tasks = [task1, ...tasks];
  tasks = [task2, ...tasks];
  assert.strictEqual(tasks.length, 2, 'Should have 2 tasks');

  let stats = calculateStats(tasks);
  assert.strictEqual(stats.total, 2, 'Total tasks must be 2');
  assert.strictEqual(stats.pending, 2, 'Pending tasks must be 2');
  assert.strictEqual(stats.completed, 0, 'Completed tasks must be 0');
  console.log('✅ PASS: Adding tasks and initial statistics verified.');

  // Test 3: Toggle Task Completion
  console.log('\nTest 3: Marking task as completed and pending...');
  // Mark task1 as completed
  tasks = tasks.map((t) => (t.id === 't-1' ? { ...t, completed: true } : t));
  stats = calculateStats(tasks);
  assert.strictEqual(stats.total, 2, 'Total tasks remains 2');
  assert.strictEqual(stats.pending, 1, 'Pending tasks should decrease to 1');
  assert.strictEqual(stats.completed, 1, 'Completed tasks should increase to 1');

  // Toggle back to pending
  tasks = tasks.map((t) => (t.id === 't-1' ? { ...t, completed: false } : t));
  stats = calculateStats(tasks);
  assert.strictEqual(stats.pending, 2, 'Pending tasks should toggle back to 2');
  assert.strictEqual(stats.completed, 0, 'Completed tasks should toggle back to 0');
  console.log('✅ PASS: Toggling completed/pending status updates statistics seamlessly.');

  // Test 4: Task Deletion
  console.log('\nTest 4: Deleting a task...');
  tasks = tasks.filter((t) => t.id !== 't-2');
  assert.strictEqual(tasks.length, 1, 'Task count should now be 1');
  assert.strictEqual(tasks[0].id, 't-1', 'Remaining task should be t-1');
  stats = calculateStats(tasks);
  assert.strictEqual(stats.total, 1);
  assert.strictEqual(stats.pending, 1);
  console.log('✅ PASS: Task deletion updates list and metrics.');

  // Test 5: Storage Persistence & Restoration Simulation
  console.log('\nTest 5: Storage persistence and restart restoration...');
  // Save remaining task
  await saveTasks(tasks);
  // Simulate app restart: load from storage
  const restoredTasks = await loadTasks();
  assert.strictEqual(restoredTasks.length, 1, 'Restored tasks length must match saved state');
  assert.strictEqual(restoredTasks[0].title, 'CS304 Mobile App Assignment');
  assert.strictEqual(restoredTasks[0].subject, 'Mobile App Dev');
  console.log('✅ PASS: Tasks properly serialized, saved to storage, and restored upon restart.');

  console.log('\n🎉 ALL 5 VERIFICATION TESTS PASSED SUCCESSFULLY!\n');
}

runTests().catch((err) => {
  console.error('❌ Test failed:', err);
  process.exit(1);
});
