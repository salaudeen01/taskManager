import React, { useEffect, useState } from 'react';
import { View, Text, SafeAreaView, StyleSheet, Button } from 'react-native';
import { loadTasks, saveTasks } from '../utils/storage';

export default function DetailsScreen({ route, navigation }) {
  const { task } = route.params;
  const [current, setCurrent] = useState(task);

  useEffect(() => {
    setCurrent(task);
  }, [task]);

  const toggleComplete = async () => {
    const tasks = await loadTasks();
    const next = tasks.map(t => t.id === task.id ? { ...t, completed: !t.completed } : t);
    await saveTasks(next);
    setCurrent(prev => ({ ...prev, completed: !prev.completed }));
  };

  return (
    <SafeAreaView style={styles.page}>
      <View style={styles.card}>
        <Text style={styles.title}>{current.title}</Text>
        <Text style={styles.desc}>{current.description || 'No description'}</Text>
        <Text style={styles.meta}>Status: {current.completed ? '✅ Completed' : '⏳ Pending'}</Text>

        <View style={{ marginTop: 16 }}>
          <Button title={current.completed ? 'Mark Pending' : 'Mark Completed'} onPress={toggleComplete} color="#4f46e5" />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#f3f4f6' },
  card: { backgroundColor: '#fff', margin: 16, padding: 16, borderRadius: 12, elevation: 2 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 8 },
  desc: { color: '#6b7280', marginBottom: 12 },
  meta: { fontWeight: '600' }
});
