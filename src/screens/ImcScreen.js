import React, { useState } from 'react';
import { Alert, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { addImcHistory } from '../database';
import { colors, shared } from './sharedStyles';

function getClassification(imc) {
  if (imc < 18.5) return 'Abaixo do peso';
  if (imc < 25) return 'Peso normal';
  if (imc < 30) return 'Sobrepeso';
  if (imc < 35) return 'Obesidade grau I';
  if (imc < 40) return 'Obesidade grau II';
  return 'Obesidade grau III';
}

export default function ImcScreen({ navigation, user }) {
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [resultado, setResultado] = useState(null);

  async function calcular() {
    const pesoNumero = Number(peso.replace(',', '.'));
    const alturaNumero = Number(altura.replace(',', '.'));

    if (!pesoNumero || !alturaNumero || pesoNumero <= 0 || alturaNumero <= 0) {
      Alert.alert('IMC', 'Informe peso e altura validos.');
      return;
    }

    const imc = pesoNumero / (alturaNumero * alturaNumero);
    const classificacao = getClassification(imc);
    const dados = { imc, classificacao };

    await addImcHistory(user.id, pesoNumero, alturaNumero, imc, classificacao);
    setResultado(dados);
  }

  return (
    <SafeAreaView style={shared.safe}>
      <ScrollView contentContainerStyle={shared.scroll}>
        <View style={shared.card}>
          <Text style={shared.title}>Calculadora de IMC</Text>
          <Text style={shared.subtitle}>Informe peso e altura. O resultado fica salvo no historico.</Text>

          <Text style={shared.label}>Peso (kg)</Text>
          <TextInput style={shared.input} value={peso} onChangeText={setPeso} keyboardType="numeric" placeholder="Ex.: 72.5" />

          <Text style={shared.label}>Altura (m)</Text>
          <TextInput style={shared.input} value={altura} onChangeText={setAltura} keyboardType="numeric" placeholder="Ex.: 1.75" />

          <TouchableOpacity style={shared.button} onPress={calcular}>
            <Text style={shared.buttonText}>Calcular</Text>
          </TouchableOpacity>

          <TouchableOpacity style={shared.secondaryButton} onPress={() => navigation.navigate('ImcHistory')}>
            <Text style={shared.secondaryButtonText}>Ver historico</Text>
          </TouchableOpacity>
        </View>

        {resultado ? (
          <View style={styles.result}>
            <Text style={styles.resultLabel}>Resultado</Text>
            <Text style={styles.resultValue}>{resultado.imc.toFixed(2)}</Text>
            <Text style={styles.resultText}>{resultado.classificacao}</Text>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  result: {
    backgroundColor: '#e3f6ee',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#bfebd8',
  },
  resultLabel: {
    color: colors.muted,
    fontWeight: '700',
    marginBottom: 8,
  },
  resultValue: {
    color: '#116149',
    fontSize: 42,
    fontWeight: '900',
  },
  resultText: {
    color: '#116149',
    fontSize: 18,
    fontWeight: '800',
  },
});
