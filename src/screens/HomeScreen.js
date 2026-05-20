import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, shared } from './sharedStyles';

const menu = [
  { title: 'Calculadora de IMC', screen: 'IMC', detail: 'Calculo e historico' },
  { title: 'Conversor de Moedas', screen: 'Currency', detail: 'BRL, USD, EUR e GBP' },
  { title: 'Sistema Solar', screen: 'Solar', detail: 'Planetas e detalhes' },
  { title: 'Pedidos', screen: 'Orders', detail: 'Monte e salve pedidos' },
];

export default function HomeScreen({ navigation, user, onLogout }) {
  return (
    <SafeAreaView style={shared.safe}>
      <ScrollView contentContainerStyle={shared.scroll}>
        <View style={styles.hero}>
          <Text style={styles.hello}>Ola, {user.name}</Text>
          <Text style={styles.email}>{user.email}</Text>
        </View>

        {menu.map((item) => (
          <TouchableOpacity key={item.screen} style={styles.item} onPress={() => navigation.navigate(item.screen)}>
            <View>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemDetail}>{item.detail}</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}

        <View style={styles.row}>
          <TouchableOpacity style={styles.smallButton} onPress={() => navigation.navigate('Account')}>
            <Text style={styles.smallButtonText}>Minha conta</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.smallButton, styles.exitButton]} onPress={onLogout}>
            <Text style={styles.exitText}>Sair</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  hello: {
    color: '#ffffff',
    fontSize: 27,
    fontWeight: '800',
    marginBottom: 6,
  },
  email: {
    color: '#c9e4ff',
    fontSize: 15,
  },
  item: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 17,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#dce6ef',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
  },
  itemDetail: {
    fontSize: 14,
    color: colors.muted,
    marginTop: 4,
  },
  arrow: {
    fontSize: 34,
    color: colors.secondary,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  smallButton: {
    flex: 1,
    backgroundColor: '#d8ebef',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  smallButtonText: {
    color: colors.primary,
    fontWeight: '800',
  },
  exitButton: {
    backgroundColor: '#f8dddd',
  },
  exitText: {
    color: colors.danger,
    fontWeight: '800',
  },
});
