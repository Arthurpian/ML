import React, { useState } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

export default function Compras() {


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo as Compras</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});