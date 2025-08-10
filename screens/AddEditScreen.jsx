import React, { useEffect, useState } from 'react';
import { View, TextInput, Button, StyleSheet, SafeAreaView, Text, Alert } from 'react-native';
import { saveTasks, loadTasks } from '../utils/storage';

export default function AddEditScreen({ route, navigation }) {
  const { mode, task } = route.params || { mode: 'add' };
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');

  useEffect(() => {
    navigation.setOptions({ title: mode === 'add' ? 'Add Task' : 'Edit Task' });
  }, []);

  const submit = async () => {
    if (!title.trim()) return Alert.alert('Validation', 'Please enter title');

    const tasks = await loadTasks();
    if (mode === 'add') {
      const newTask = {
        id: Date.now(),
        title: title.trim(),
        description: description.trim(),
        completed: false,
        createdAt: Date.now()
      };
      const next = [newTask, ...tasks];
      await saveTasks(next);
      navigation.goBack();
    } else {
      const next = tasks.map(t => t.id === task.id ? { ...t, title: title.trim(), description: description.trim() } : t);
      await saveTasks(next);
      navigation.goBack();
    }
  };

  return (
    <SafeAreaView style={styles.page}>
      <View style={styles.form}>
        <Text style={styles.label}>Title</Text>
        <TextInput value={title} onChangeText={setTitle} placeholder="Buy groceries" style={styles.input} />

        <Text style={styles.label}>Description</Text>
        <TextInput value={description} onChangeText={setDescription} placeholder="Milk, eggs..." style={[styles.input, {height:100}]} multiline />

        <View style={styles.actions}>
          <Button title={mode==='add' ? 'Add Task' : 'Update Task'} onPress={submit} color="#4f46e5" />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#f3f4f6' },
  form: { padding: 16 },
  input: { backgroundColor: '#fff', padding: 12, borderRadius: 10, marginBottom: 12 },
  label: { marginBottom: 6, fontWeight: '600', color: '#374151' },
  actions: { marginTop: 8 }
});
