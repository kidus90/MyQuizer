import React from 'react';
import { StyleSheet, View, Text } from 'react-native';

export default function SubjectsScreen() {
  return (
    <View style={styles.screenContainer}>
      <Text style={styles.screenTitle}>Subjects</Text>
      <Text>List your subjects here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 8,
  },
});
