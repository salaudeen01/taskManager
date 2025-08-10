import React, { useEffect, useState } from 'react';
import { View, Text, SafeAreaView, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { loadTasks, saveTasks } from '../utils/storage';
import TaskItem from '../components/TaskItem';
import FloatingButton from '../components/FloatingButton';

export default function HomeScreen({ navigation }) {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all'); // all | completed | pending
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const t = await loadTasks();
      setTasks(t);
      setLoading(false);
    })();
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', async () => {
      const t = await loadTasks();
      setTasks(t);
    });
    return unsubscribe;
  }, [navigation]);

  const addTask = () => navigation.navigate('AddEdit', { mode: 'add' });
  const editTask = (task) => navigation.navigate('AddEdit', { mode: 'edit', task });
  const viewDetails = (task) => navigation.navigate('Details', { task });

  const toggleTask = (id) => setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  const deleteTask = (id) => setTasks(prev => prev.filter(t => t.id !== id));

  const filtered = tasks.filter(t => {
    if (filter === 'completed') return t.completed;
    if (filter === 'pending') return !t.completed;
    return true;
  });

  return (
    <SafeAreaView style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>My Tasks</Text>
        <TouchableOpacity onPress={() => setTasks([])}>
          <Text style={{color:'#ef4444'}}>Clear</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filterRow}>
        {['all','completed','pending'].map(f => (
          <TouchableOpacity
            key={f}
            style={[styles.filterBtn, filter === f && styles.filterActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {loading ? <Text style={{padding:16}}>Loading...</Text> : (
        <FlatList
          data={filtered.sort((a,b)=> (b.createdAt || 0) - (a.createdAt || 0))}
          keyExtractor={item => String(item.id)}
          contentContainerStyle={{ padding: 16 }}
          renderItem={({ item }) => (
            <TaskItem
              task={item}
              onToggle={toggleTask}
              onEdit={editTask}
              onPress={viewDetails}
              onDelete={deleteTask}
            />
          )}
          ListEmptyComponent={<View style={{padding: 20}}><Text style={{color:'#6b7280'}}>No tasks yet — add one.</Text></View>}
        />
      )}

      <FloatingButton onPress={addTask} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#f3f4f6' },
  header: { padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: '700', color: '#111827' },
  filterRow: { flexDirection: 'row', justifyContent: 'center', paddingBottom: 8 },
  filterBtn: {
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: '#e6e7ff', marginHorizontal: 6
  },
  filterActive: { backgroundColor: '#001973' },
  filterText: { color: '#4f46e5', fontWeight: '600' },
  filterTextActive: { color: '#fff' }
});
