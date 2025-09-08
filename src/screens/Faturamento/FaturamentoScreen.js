import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function FaturamentoScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo ao Faturamento!</Text>
    </View>
  );
}

// Estilos para a tela (opcional, mas recomendado)
const styles = StyleSheet.create({
  container: {
    flex: 1, // Faz o container ocupar a tela inteira
    justifyContent: 'center', // Centraliza o conteúdo verticalmente
    alignItems: 'center', // Centraliza o conteúdo horizontalmente
    padding: 20,
    backgroundColor: '#f5f5f5', // Um fundo leve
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