import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

// Simple in-memory subject structure
// { id: string, name: string, details: string }

export default function SubjectsScreen() {
  const [subjects, setSubjects] = useState([]);
  const [screen, setScreen] = useState('list'); // 'list' | 'newSubject' | 'questions'
  const [selectedSubject, setSelectedSubject] = useState(null);

  const [name, setName] = useState('');
  const [details, setDetails] = useState('');

  const handleCreatePress = () => {
    setName('');
    setDetails('');
    setScreen('newSubject');
  };

  const handleSaveSubject = () => {
    if (!name.trim()) {
      // You can add a nicer validation message here later
      return(
        console.warn('Subject name is required.')
      );
    }

    const newSubject = {
      id: Date.now().toString(),
      name: name.trim(),
      details: details.trim(),
    };

    setSubjects((prev) => [...prev, newSubject]);
    setScreen('list');
    setName('');
    setDetails('');
  };

  const handleSubjectPress = (subject) => {
    setSelectedSubject(subject);
    setScreen('questions');
  };

  const handleBackToList = () => {
    setScreen('list');
    setSelectedSubject(null);
  };

  const renderSubjectCard = ({ item }) => (
    <TouchableOpacity style={styles.subjectCard} onPress={() => handleSubjectPress(item)}>
      <Text style={styles.subjectName}>{item.name}</Text>
      {!!item.details && <Text style={styles.subjectDetails}>{item.details}</Text>}
      <Text style={styles.cardHint}>Tap to go to questions</Text>
    </TouchableOpacity>
  );

  const renderListScreen = () => (
    <View style={styles.contentContainer}>
      <Text style={styles.screenTitle}>Subjects</Text>
      {subjects.length === 0 ? (
        <Text style={styles.emptyText}>No subjects yet. Tap the + button to add one.</Text>
      ) : (
        <FlatList
          data={subjects}
          keyExtractor={(item) => item.id}
          renderItem={renderSubjectCard}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );

  const renderNewSubjectScreen = () => (
    <KeyboardAvoidingView
      style={styles.contentContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Text style={styles.screenTitle}>New Subject</Text>

      <Text style={styles.label}>Subject name</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Mathematics"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Details (optional)</Text>
      <TextInput
        style={[styles.input, styles.multilineInput]}
        placeholder="Short description of this subject"
        value={details}
        onChangeText={setDetails}
        multiline
      />

      <View style={styles.formButtonsRow}>
        <TouchableOpacity style={styles.secondaryButton} onPress={handleBackToList}>
          <Text style={styles.secondaryButtonText}>Cancel</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.primaryButton} onPress={handleSaveSubject}>
          <Text style={styles.primaryButtonText}>Save</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );

  const renderQuestionsScreen = () => (
    <View style={styles.contentContainer}>
      <Text style={styles.screenTitle}>Questions</Text>
      {selectedSubject && (
        <View style={styles.questionsHeader}>
          <Text style={styles.questionsSubjectName}>{selectedSubject.name}</Text>
          {!!selectedSubject.details && (
            <Text style={styles.questionsSubjectDetails}>{selectedSubject.details}</Text>
          )}
        </View>
      )}

      <Text style={styles.placeholderText}>
        Here you can later add your questions for this subject.
      </Text>

      <TouchableOpacity style={styles.secondaryButton} onPress={handleBackToList}>
        <Text style={styles.secondaryButtonText}>Back to subjects</Text>
      </TouchableOpacity>
    </View>
  );

  let content;
  if (screen === 'newSubject') {
    content = renderNewSubjectScreen();
  } else if (screen === 'questions') {
    content = renderQuestionsScreen();
  } else {
    content = renderListScreen();
  }

  return (
    <View style={styles.screenContainer}>
      {content}

      {/* Floating + button in a circle at bottom-right */}
      {screen === 'list' && (
        <TouchableOpacity style={styles.fab} onPress={handleCreatePress}>
          <Text style={styles.fabText}>+</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  contentContainer: {
    flex: 1,
    paddingTop: 48,
    paddingHorizontal: 20,
  },
  screenTitle: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 16,
    color: '#111827',
  },
  emptyText: {
    marginTop: 12,
    fontSize: 14,
    color: '#6b7280',
  },
  listContent: {
    paddingBottom: 96,
  },
  subjectCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  subjectName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  subjectDetails: {
    marginTop: 4,
    fontSize: 14,
    color: '#4b5563',
  },
  cardHint: {
    marginTop: 8,
    fontSize: 12,
    color: '#9ca3af',
  },
  label: {
    marginTop: 16,
    marginBottom: 4,
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    backgroundColor: '#ffffff',
  },
  multilineInput: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  formButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 24,
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#2563eb',
    borderRadius: 999,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: '#e5e7eb',
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  secondaryButtonText: {
    color: '#374151',
    fontSize: 14,
    fontWeight: '500',
  },
  questionsHeader: {
    marginBottom: 16,
  },
  questionsSubjectName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
  questionsSubjectDetails: {
    marginTop: 4,
    fontSize: 14,
    color: '#4b5563',
  },
  placeholderText: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 24,
  },
  fab: {
    position: 'absolute',
    right: 30,
    bottom: 100,
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 6,
  },
  fabText: {
    color: '#ffffff',
    fontSize: 40,
    lineHeight: 40,
    marginTop: -8,
  },
});
