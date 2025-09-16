import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Button, TextInput } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';

const STORAGE_KEY = '@produtos_data'

export default function Compras() {

  const [name, setName] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [valor,setValor] = useState('');

  const [dadosSalvos, setDadosSalvos] = useState('');

  useEffect (() => {
    carregarDados();
  },[]);

  const salvarDados = async () => {
    if (!name.trim() || !valor.trim() || !quantidade.trim()){
      Alert.alert('Erro', 'Por facor, preencha todos os campos.');
      return
    }

    const produto = {
      name: name,
      quantidade: quantidade,
      valor: valor,
    };

    try {
      const jsonValue = JSON.stringify(produto);
      await
      AsyncStorage.setItem(STORAGE_KEY,jsonValue);
      Alert.alert('Sucesso','Dados salvos');

      setDadosSalvos(produto);
      setName('');
      setQuantidade('');
      setValor('');
    }catch (e){
      Alert.alert("Erro ao Salvar");
      console.error("Erro ao Salvar", e);
    }
  };

  const carregarDados = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      if (jsonVlaue!== null){
        const produtoCarregado = JSON.parse(jsonValue);
        setDadosSalvos(produtoCarregado);
      }
    }catch (e){
      Alert.alert(' Erro ao carregar');
      console.error("Erro ao carregar");
    }
  };

  return (
    <SafeAreaView
      style={styles.container}>
      <Text 
        style={styles.title}>
          Cadastro de produto
        </Text>

        <TextInput
          style={styles.input}
          placeholder='Nome do produto'
          value={name}
          onChange={setName}/>
        
        <TextInput
        style={styles.input}
        placeholder='Quantidade'
        value={quantidade}
        onChange={setQuantidade}
        keyboardType='numeric'/>

        <TextInput
          style={styles.input}
          placeholder='Preço 99.09'
          value={valor}
          onChange={setValor}
          KeyBoardType='decimal-pad'/>

          <Button 
          title='Salvar Produto'
          onPress={salvarDados}/>

       
       
        )}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5'
  },
  title: {
    fontSize: 24,
    fontWeigth: 'bold',
    textAlign: 'center',
    martginBottom: 20,
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    margimBottom: 25,
    backgroudColor: '#fff',
    fontSize: 16,
    },
    dadosContainer:{
      marginTop: 30,
      padding:20,
      backgroudColor: '#e3f2fd',
      borderRadius: 8,
      borderWidth: 1,
      borderColor:'#bbdefb'
    },
    dadostitle:{
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 10,
    },
    dadosText: {
      fontSize: 16,
      lineHeight: 24,
    }
});