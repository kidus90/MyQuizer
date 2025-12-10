import React from 'react';
import { StyleSheet, View, Text } from 'react-native';

export default function QuestScreen() {
  return (
    <View style={styles.screenContainer}>
      <Text style={styles.screenTitle}>Quest</Text>
      <Text>Your quiz quests will show here.</Text>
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
