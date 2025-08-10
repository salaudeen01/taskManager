import React from 'react';
import { TouchableOpacity, StyleSheet, Text } from 'react-native';

export default function FloatingButton({ onPress }) {
  return (
    <TouchableOpacity style={styles.fab} onPress={onPress}>
      <Text style={{color:'#fff', fontSize:24}}>＋</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 30,
    backgroundColor: '#001973',
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center', justifyContent: 'center',
    elevation: 4
  }
});
