import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { loginUser } from '../database';
import { shared } from './sharedStyles';

export default function LoginScreen({ navigation, onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  async function handleLogin() {
    if (!email.trim() || !password.trim()) {
      setMessage('Informe email e senha.');
      return;
    }

    const user = await loginUser(email.trim().toLowerCase(), password);
    if (!user) {
      setMessage('Dados invalidos.');
      return;
    }

    setMessage('');
    onLogin(user);
  }

  return (
    <SafeAreaView style={shared.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={[shared.scroll, { flexGrow: 1, justifyContent: 'center' }]}>
          <View style={shared.card}>
            <Text style={shared.title}>App Servicos</Text>
            <Text style={shared.subtitle}>Entre com sua conta para acessar as funcionalidades.</Text>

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
              placeholder="Digite sua senha"
              secureTextEntry
            />

            <TouchableOpacity style={shared.button} onPress={handleLogin}>
              <Text style={shared.buttonText}>Entrar</Text>
            </TouchableOpacity>

            <TouchableOpacity style={shared.secondaryButton} onPress={() => navigation.navigate('Register')}>
              <Text style={shared.secondaryButtonText}>Criar conta</Text>
            </TouchableOpacity>

            {message ? <Text style={shared.error}>{message}</Text> : null}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
