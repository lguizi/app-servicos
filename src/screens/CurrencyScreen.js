import React, { useMemo, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { currencies, formatMoney } from '../data';
import { colors, shared } from './sharedStyles';

const options = Object.values(currencies);

export default function CurrencyScreen() {
  const [amount, setAmount] = useState('');
  const [from, setFrom] = useState('BRL');
  const [to, setTo] = useState('USD');
  const [result, setResult] = useState(null);

  const description = useMemo(() => {
    if (!result) return 'O resultado aparece aqui.';
    return `${formatMoney(result.original, from)} = ${formatMoney(result.converted, to)}`;
  }, [from, result, to]);

  function convert() {
    const value = Number(amount.replace(',', '.'));
    if (!value || from === to) {
      setResult(null);
      return;
    }

    const converted = (value * currencies[from].rate) / currencies[to].rate;
    setResult({ original: value, converted });
  }

  return (
    <SafeAreaView style={shared.safe}>
      <ScrollView contentContainerStyle={shared.scroll}>
        <View style={shared.card}>
          <Text style={shared.title}>Conversor de Moedas</Text>
          <Text style={shared.subtitle}>Conversao com taxas fixas para uso offline.</Text>

          <Text style={shared.label}>Valor</Text>
          <TextInput style={shared.input} value={amount} onChangeText={setAmount} keyboardType="numeric" placeholder="Digite o valor" />

          <Text style={shared.label}>Moeda de origem</Text>
          <View style={styles.picker}>
            <Picker selectedValue={from} onValueChange={setFrom}>
              {options.map((item) => <Picker.Item key={item.code} label={`${item.name} (${item.code})`} value={item.code} />)}
            </Picker>
          </View>

          <Text style={shared.label}>Moeda de destino</Text>
          <View style={styles.picker}>
            <Picker selectedValue={to} onValueChange={setTo}>
              {options.map((item) => <Picker.Item key={item.code} label={`${item.name} (${item.code})`} value={item.code} />)}
            </Picker>
          </View>

          <TouchableOpacity style={shared.button} onPress={convert}>
            <Text style={shared.buttonText}>Converter</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.result}>
          <Text style={styles.resultTitle}>Resultado</Text>
          <Text style={styles.resultText}>{description}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  picker: {
    backgroundColor: '#f8fbfd',
    borderWidth: 1,
    borderColor: '#cad7e3',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 14,
  },
  result: {
    backgroundColor: '#fff4df',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#f4d39f',
  },
  resultTitle: {
    color: colors.text,
    fontWeight: '900',
    fontSize: 20,
    marginBottom: 8,
  },
  resultText: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
});
