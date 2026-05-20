import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { createUser } from '../database';
import { shared } from './sharedStyles';

export default function RegisterScreen({ onLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  async function handleRegister() {
    if (!name.trim() || !email.trim() || !password.trim()) {
      setMessage('Preencha todos os campos.');
      return;
    }

    try {
      const user = await createUser(name.trim(), email.trim().toLowerCase(), password);
      onLogin(user);
    } catch (error) {
      Alert.alert('Cadastro', 'Este email ja esta cadastrado.');
    }
  }

  return (
    <SafeAreaView style={shared.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={shared.scroll}>
          <View style={shared.card}>
            <Text style={shared.title}>Criar conta</Text>
            <Text style={shared.subtitle}>Os dados ficam salvos no SQLite local do aplicativo.</Text>

            <Text style={shared.label}>Nome</Text>
            <TextInput style={shared.input} value={name} onChangeText={setName} placeholder="Seu nome" />

            <Text style={shared.label}>Email</Text>
            <TextInput
              style={shared.input}
              value={email}
              onChangeText={setEmail}
              placeholder="seuemail@email.com"
              autoCapitalize="none"
              keyboardType="email-address"
            />

            <Text style={shared.label}>Senha</Text>
            <TextInput
              style={shared.input}
              value={password}
              onChangeText={setPassword}
              placeholder="Digite uma senha"
              secureTextEntry
            />

            <TouchableOpacity style={shared.button} onPress={handleRegister}>
              <Text style={shared.buttonText}>Cadastrar</Text>
            </TouchableOpacity>

            {message ? <Text style={shared.error}>{message}</Text> : null}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
