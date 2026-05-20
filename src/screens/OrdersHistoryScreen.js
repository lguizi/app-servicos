import React, { useCallback, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { listOrderHistory } from '../database';
import { formatDate, formatMoney } from '../data';
import { colors, shared } from './sharedStyles';

export default function OrdersHistoryScreen({ user }) {
  const [history, setHistory] = useState([]);

  useFocusEffect(
    useCallback(() => {
      listOrderHistory(user.id).then(setHistory);
    }, [user.id])
  );

  return (
    <SafeAreaView style={shared.safe}>
      <ScrollView contentContainerStyle={shared.scroll}>
        <Text style={shared.title}>Historico de Pedidos</Text>
        <Text style={shared.subtitle}>Pedidos confirmados pelo usuario logado.</Text>

        {history.length === 0 ? (
          <View style={shared.card}>
            <Text style={styles.empty}>Nenhum pedido salvo ainda.</Text>
          </View>
        ) : (
          history.map((item) => (
            <View key={item.id} style={shared.card}>
              <Text style={styles.value}>{formatMoney(item.total)}</Text>
              <Text style={styles.text}>{item.produto} + {item.bebida}</Text>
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
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  date: {
    color: colors.muted,
    marginTop: 8,
    fontSize: 13,
  },
  empty: {
    color: colors.muted,
    fontSize: 15,
  },
});
