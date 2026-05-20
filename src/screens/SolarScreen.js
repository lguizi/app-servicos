import React, { useState } from 'react';
import { Image, Modal, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { planets } from '../data';
import { colors, shared } from './sharedStyles';

export default function SolarScreen() {
  const [selected, setSelected] = useState(null);

  return (
    <SafeAreaView style={[shared.safe, styles.safe]}>
      <ScrollView contentContainerStyle={shared.scroll}>
        <Text style={[shared.title, styles.title]}>Sistema Solar</Text>
        <Text style={[shared.subtitle, styles.subtitle]}>Toque em um planeta para ver mais detalhes.</Text>

        {planets.map((planet) => (
          <TouchableOpacity key={planet.id} style={styles.card} onPress={() => setSelected(planet)}>
            <Image source={{ uri: planet.imagem }} style={styles.image} />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{planet.nome}</Text>
              <Text style={styles.info}>{planet.tipo}</Text>
              <Text style={styles.info}>{planet.distancia}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Modal visible={!!selected} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modalBox}>
            {selected ? (
              <>
                <Image source={{ uri: selected.imagem }} style={styles.modalImage} />
                <Text style={styles.modalTitle}>{selected.nome}</Text>
                <Text style={styles.modalText}>{selected.tipo}</Text>
                <Text style={styles.modalText}>{selected.distancia}</Text>
                <Text style={styles.description}>{selected.descricao}</Text>
              </>
            ) : null}
            <TouchableOpacity style={shared.button} onPress={() => setSelected(null)}>
              <Text style={shared.buttonText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    backgroundColor: '#081120',
  },
  title: {
    color: '#ffffff',
  },
  subtitle: {
    color: '#c8d8ef',
  },
  card: {
    backgroundColor: '#13243e',
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    width: 82,
    height: 82,
    borderRadius: 41,
    marginRight: 14,
  },
  name: {
    color: '#ffffff',
    fontSize: 21,
    fontWeight: '900',
    marginBottom: 6,
  },
  info: {
    color: '#d8e4ff',
    fontSize: 14,
    marginBottom: 3,
  },
  modalBg: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    padding: 22,
  },
  modalBox: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 20,
    alignItems: 'center',
  },
  modalImage: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 14,
  },
  modalTitle: {
    color: colors.text,
    fontSize: 27,
    fontWeight: '900',
  },
  modalText: {
    color: colors.muted,
    fontSize: 15,
    marginTop: 5,
    textAlign: 'center',
  },
  description: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 22,
    marginVertical: 16,
    textAlign: 'center',
  },
});
