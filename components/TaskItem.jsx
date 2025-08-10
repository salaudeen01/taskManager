import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function TaskItem({ task, onToggle, onEdit, onPress, onDelete }) {
  return (
    <TouchableOpacity style={styles.row} onPress={() => onPress(task)}>
      <View style={styles.left}>
        <TouchableOpacity onPress={() => onToggle(task.id)} style={[styles.checkbox, task.completed && styles.checked]}>
          {task.completed ? <Ionicons name="checkmark" size={18} color="#fff" /> : null}
        </TouchableOpacity>
      </View>

      <View style={styles.mid}>
        <Text style={[styles.title, task.completed && styles.completed]} numberOfLines={1}>
          {task.title}
        </Text>
        {task.description ? <Text style={styles.desc} numberOfLines={1}>{task.description}</Text> : null}
      </View>

      <View style={styles.right}>
        <TouchableOpacity onPress={() => onEdit(task)} style={styles.iconBtn}>
          <Ionicons name="pencil" size={20} color="#f59e0b" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onDelete(task.id)} style={styles.iconBtn}>
          <Ionicons name="trash" size={20} color="#ef4444" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', padding: 12, borderRadius: 10,
    marginBottom: 10, elevation: 1
  },
  left: { paddingRight: 8 },
  checkbox: {
    width: 28, height: 28, borderRadius: 8,
    backgroundColor: '#e5e7eb', alignItems: 'center', justifyContent: 'center'
  },
  checked: { backgroundColor: '#10b981' },
  mid: { flex: 1 },
  title: { fontSize: 16, fontWeight: '600', color: '#111827' },
  desc: { fontSize: 13, color: '#6b7280', marginTop: 2 },
  completed: { textDecorationLine: 'line-through', color: '#6b7280' },
  right: { flexDirection: 'row' },
  iconBtn: { marginLeft: 10 }
});
