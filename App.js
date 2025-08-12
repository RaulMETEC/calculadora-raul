import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Picker } from 'react-native';

export default function App() {
  const [numero1, setNumero1] = useState('');
  const [numero2, setNumero2] = useState('');
  const [operacao, setOperacao] = useState('+');
  const [resultado, setResultado] = useState(null);

  const calcular = () => {
    const n1 = parseFloat(numero1);
    const n2 = parseFloat(numero2);

    if (isNaN(n1) || isNaN(n2)) {
      setResultado('Digite dois números válidos.');
      return;
    }

    let res = 0;
    switch (operacao) {
      case '+':
        res = n1 + n2;
        break;
      case '-':
        res = n1 - n2;
        break;
      case '*':
        res = n1 * n2;
        break;
      case '/':
        res = n2 !== 0 ? n1 / n2 : 'Erro: divisão por zero';
        break;
    }

    setResultado(res);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>MUMU E NICOLAS CALCULATOR</Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Digite o primeiro número"
        value={numero1}
        onChangeText={setNumero1}
      />

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Digite o segundo número"
        value={numero2}
        onChangeText={setNumero2}
      />

      <Picker
        selectedValue={operacao}
        onValueChange={(itemValue) => setOperacao(itemValue)}
        style={styles.picker}
      >
        <Picker.Item label="+" value="+" />
        <Picker.Item label="-" value="-" />
        <Picker.Item label="*" value="*" />
        <Picker.Item label="/" value="/" />
      </Picker>

      <Button title="Calcular" onPress={calcular} />

      {resultado !== null && (
        <Text style={styles.resultado}>Resultado: {resultado}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: 'center',
    fontFamily: 'Franklin Gothic Medium',
  },
  input: {
    borderWidth: 1,
    borderColor: '#888',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  picker: {
    marginBottom: 10,
  },
  resultado: {
    marginTop: 20,
    fontSize: 20,
    textAlign: 'center',
    color: '#333',
  },
});
