import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

const COMMON_SUBJECTS = ['Mobile App Dev', 'Data Structures', 'DBMS', 'Web Tech', 'Mathematics'];

export default function AddTaskModal({ visible, onClose, onAddTask }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [subject, setSubject] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Reset local state when closing
  const handleClose = () => {
    setTitle('');
    setDescription('');
    setSubject('');
    setDueDate('');
    setErrorMessage('');
    onClose();
  };

  // Helper to generate a default formatted date
  const setQuickDate = (daysAhead) => {
    const d = new Date();
    d.setDate(d.getDate() + daysAhead);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    setDueDate(`${yyyy}-${mm}-${dd}`);
  };

  // Submission handler with validation
  const handleSubmit = () => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setErrorMessage('Please enter a task title. Title cannot be empty.');
      return;
    }

    const newTask = {
      id: Date.now().toString(),
      title: trimmedTitle,
      description: description.trim(),
      subject: subject.trim() || 'General Coursework',
      dueDate: dueDate.trim() || 'No Deadline',
      completed: false,
      createdAt: Date.now(),
    };

    onAddTask(newTask);
    handleClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.sheetContainer}>
          {/* Header Bar */}
          <View style={styles.sheetHeader}>
            <View>
              <Text style={styles.sheetTitle}>Create New Task</Text>
              <Text style={styles.sheetSubtitle}>Enter academic assignment or review details</Text>
            </View>
            <TouchableOpacity onPress={handleClose} style={styles.closeBtn} activeOpacity={0.7}>
              <Text style={styles.closeBtnText}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            style={styles.formScroll}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Validation Error Banner */}
            {errorMessage ? (
              <View style={styles.errorBanner}>
                <Text style={styles.errorIcon}>⚠️</Text>
                <Text style={styles.errorText}>{errorMessage}</Text>
              </View>
            ) : null}

            {/* Task Title Field (Required) */}
            <View style={styles.formGroup}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>Task Title</Text>
                <Text style={styles.requiredMark}>*Required</Text>
              </View>
              <TextInput
                style={[styles.input, errorMessage ? styles.inputError : null]}
                placeholder="e.g., Complete Chapter 4 Exercises"
                placeholderTextColor={COLORS.textMuted}
                value={title}
                onChangeText={(text) => {
                  setTitle(text);
                  if (errorMessage) setErrorMessage('');
                }}
              />
            </View>

            {/* Subject Field */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Subject / Course Name</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., CS304 Mobile Application Dev"
                placeholderTextColor={COLORS.textMuted}
                value={subject}
                onChangeText={setSubject}
              />
              {/* Quick Subject Chips */}
              <View style={styles.chipRow}>
                {COMMON_SUBJECTS.map((subj) => (
                  <TouchableOpacity
                    key={subj}
                    style={[styles.chip, subject === subj && styles.chipActive]}
                    onPress={() => setSubject(subj)}
                  >
                    <Text style={[styles.chipText, subject === subj && styles.chipTextActive]}>
                      {subj}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Due Date Field */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Due Date (YYYY-MM-DD or text)</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., 2026-12-15 or Friday"
                placeholderTextColor={COLORS.textMuted}
                value={dueDate}
                onChangeText={setDueDate}
              />
              {/* Quick Date Presets */}
              <View style={styles.chipRow}>
                <TouchableOpacity style={styles.chip} onPress={() => setQuickDate(0)}>
                  <Text style={styles.chipText}>Today</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.chip} onPress={() => setQuickDate(1)}>
                  <Text style={styles.chipText}>Tomorrow</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.chip} onPress={() => setQuickDate(3)}>
                  <Text style={styles.chipText}>In 3 Days</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.chip} onPress={() => setQuickDate(7)}>
                  <Text style={styles.chipText}>Next Week</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Description Field (Optional) */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Description (Optional)</Text>
              <TextInput
                style={[styles.input, styles.multilineInput]}
                placeholder="Add any notes, submission portal link, or references..."
                placeholderTextColor={COLORS.textMuted}
                value={description}
                onChangeText={setDescription}
                multiline={true}
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>

            {/* Action Buttons */}
            <View style={styles.actionRow}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={handleClose}
                activeOpacity={0.7}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.submitBtn}
                onPress={handleSubmit}
                activeOpacity={0.85}
              >
                <Text style={styles.submitBtnText}>Add Task</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    backgroundColor: COLORS.card,
    borderTopLeftRadius: SIZES.radiusLg,
    borderTopRightRadius: SIZES.radiusLg,
    maxHeight: '88%',
    paddingBottom: 24,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  sheetTitle: {
    fontSize: SIZES.lg,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  sheetSubtitle: {
    fontSize: SIZES.xs,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.surfaceSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  formScroll: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.dangerLight,
    borderColor: '#FCA5A5',
    borderWidth: 1,
    borderRadius: SIZES.radiusSm,
    padding: 10,
    marginBottom: 16,
  },
  errorIcon: {
    marginRight: 8,
    fontSize: 14,
  },
  errorText: {
    fontSize: SIZES.xs,
    fontWeight: '600',
    color: COLORS.danger,
    flex: 1,
  },
  formGroup: {
    marginBottom: 16,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  label: {
    fontSize: SIZES.xs,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  requiredMark: {
    fontSize: SIZES.xs,
    color: COLORS.danger,
    fontWeight: '600',
  },
  input: {
    backgroundColor: COLORS.surfaceSubtle,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: SIZES.radiusSm,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: SIZES.sm,
    color: COLORS.textPrimary,
  },
  inputError: {
    borderColor: COLORS.danger,
    backgroundColor: COLORS.dangerLight,
  },
  multilineInput: {
    minHeight: 70,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 8,
  },
  chip: {
    backgroundColor: COLORS.surfaceSubtle,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: SIZES.radiusPill,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipActive: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: SIZES.xs,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  chipTextActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 20,
    gap: 12,
  },
  cancelBtn: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: SIZES.radiusSm,
    backgroundColor: COLORS.surfaceSubtle,
  },
  cancelBtnText: {
    color: COLORS.textSecondary,
    fontWeight: '600',
    fontSize: SIZES.sm,
  },
  submitBtn: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: SIZES.radiusSm,
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 3,
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: SIZES.sm,
  },
});
