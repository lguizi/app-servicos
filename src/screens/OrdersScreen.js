import React, { useMemo, useState } from 'react';
import { Alert, Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { addOrderHistory } from '../database';
import { bebidas, formatMoney, produtos } from '../data';
import { colors, shared } from './sharedStyles';

export default function OrdersScreen({ navigation, user }) {
  const [produto, setProduto] = useState(produtos[0].nome);
  const [bebida, setBebida] = useState(bebidas[0].nome);

  const produtoAtual = useMemo(() => produtos.find((item) => item.nome === produto), [produto]);
  const bebidaAtual = useMemo(() => bebidas.find((item) => item.nome === bebida), [bebida]);
  const total = produtoAtual.preco + bebidaAtual.preco;

  async function confirmOrder() {
    await addOrderHistory(user.id, produtoAtual.nome, bebidaAtual.nome, total);
    Alert.alert('Pedido', 'Pedido salvo no historico.');
  }

  return (
    <SafeAreaView style={shared.safe}>
      <ScrollView contentContainerStyle={shared.scroll}>
        <Text style={shared.title}>Pedidos</Text>
        <Text style={shared.subtitle}>Escolha o lanche e a bebida. Cada pedido confirmado fica salvo.</Text>

        <View style={styles.block}>
          <Text style={shared.label}>Produto</Text>
          <View style={styles.picker}>
            <Picker selectedValue={produto} onValueChange={setProduto}>
              {produtos.map((item) => <Picker.Item key={item.nome} label={item.nome} value={item.nome} />)}
            </Picker>
          </View>
          <Image source={{ uri: produtoAtual.imagem }} style={styles.image} />
          <Text style={styles.itemName}>{produtoAtual.nome}</Text>
          <Text style={styles.price}>{formatMoney(produtoAtual.preco)}</Text>
        </View>

        <View style={styles.block}>
          <Text style={shared.label}>Bebida</Text>
          <View style={styles.picker}>
            <Picker selectedValue={bebida} onValueChange={setBebida}>
              {bebidas.map((item) => <Picker.Item key={item.nome} label={item.nome} value={item.nome} />)}
            </Picker>
          </View>
          <Image source={{ uri: bebidaAtual.imagem }} style={styles.image} />
          <Text style={styles.itemName}>{bebidaAtual.nome}</Text>
          <Text style={styles.price}>{formatMoney(bebidaAtual.preco)}</Text>
        </View>

        <View style={styles.totalBox}>
          <Text style={styles.totalLabel}>Total do pedido</Text>
          <Text style={styles.total}>{formatMoney(total)}</Text>
        </View>

        <TouchableOpacity style={shared.button} onPress={confirmOrder}>
          <Text style={shared.buttonText}>Confirmar pedido</Text>
        </TouchableOpacity>
        <TouchableOpacity style={shared.secondaryButton} onPress={() => navigation.navigate('OrdersHistory')}>
          <Text style={shared.secondaryButtonText}>Ver historico</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  block: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#dce6ef',
  },
  picker: {
    backgroundColor: '#f8fbfd',
    borderWidth: 1,
    borderColor: '#cad7e3',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 14,
  },
  image: {
    width: '100%',
    height: 170,
    borderRadius: 14,
    marginBottom: 12,
  },
  itemName: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center',
  },
  price: {
    color: colors.muted,
    fontSize: 16,
    textAlign: 'center',
    marginTop: 5,
  },
  totalBox: {
    backgroundColor: '#e4f7df',
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    marginBottom: 12,
  },
  totalLabel: {
    color: '#246b18',
    fontWeight: '800',
    marginBottom: 6,
  },
  total: {
    color: '#246b18',
    fontSize: 30,
    fontWeight: '900',
  },
});
