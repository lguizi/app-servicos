import React, { useCallback, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { listImcHistory } from '../database';
import { formatDate } from '../data';
import { colors, shared } from './sharedStyles';

export default function ImcHistoryScreen({ user }) {
  const [history, setHistory] = useState([]);

  useFocusEffect(
    useCallback(() => {
      listImcHistory(user.id).then(setHistory);
    }, [user.id])
  );

  return (
    <SafeAreaView style={shared.safe}>
      <ScrollView contentContainerStyle={shared.scroll}>
        <Text style={shared.title}>Historico de IMC</Text>
        <Text style={shared.subtitle}>Calculos salvos para o usuario logado.</Text>

        {history.length === 0 ? (
          <View style={shared.card}>
            <Text style={styles.empty}>Nenhum calculo salvo ainda.</Text>
          </View>
        ) : (
          history.map((item) => (
            <View key={item.id} style={shared.card}>
              <Text style={styles.value}>IMC {Number(item.imc).toFixed(2)}</Text>
              <Text style={styles.text}>{item.classificacao}</Text>
              <Text style={styles.text}>Peso: {item.peso} kg | Altura: {item.altura} m</Text>
              <Text style={styles.date}>{formatDate(item.created_at)}</Text>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  value: {
    fontSize: 24,
    fontWeight: '900',
    color: colors.primary,
    marginBottom: 6,
  },
  text: {
    fontSize: 15,
    color: colors.text,
    marginBottom: 4,
  },
  date: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 6,
  },
  empty: {
    color: colors.muted,
    fontSize: 15,
  },
});
