import React, { useState } from 'react';
import { Alert, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { updateUser } from '../database';
import { shared } from './sharedStyles';

export default function AccountScreen({ user, onUpdate }) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState('');

  async function handleSave() {
    if (!name.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Conta', 'Preencha nome, email e senha.');
      return;
    }

    try {
      const updated = await updateUser(user.id, name.trim(), email.trim().toLowerCase(), password);
      onUpdate(updated);
      Alert.alert('Conta', 'Dados atualizados com sucesso.');
    } catch (error) {
      Alert.alert('Conta', 'Nao foi possivel atualizar. Verifique o email.');
    }
  }

  return (
    <SafeAreaView style={shared.safe}>
      <ScrollView contentContainerStyle={shared.scroll}>
        <View style={shared.card}>
          <Text style={shared.title}>Minha conta</Text>
          <Text style={shared.subtitle}>Altere seus dados de acesso.</Text>

          <Text style={shared.label}>Nome</Text>
          <TextInput style={shared.input} value={name} onChangeText={setName} />

          <Text style={shared.label}>Email</Text>
          <TextInput style={shared.input} value={email} onChangeText={setEmail} autoCapitalize="none" />

          <Text style={shared.label}>Nova senha</Text>
          <TextInput style={shared.input} value={password} onChangeText={setPassword} secureTextEntry />

          <TouchableOpacity style={shared.button} onPress={handleSave}>
            <Text style={shared.buttonText}>Salvar alteracoes</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
