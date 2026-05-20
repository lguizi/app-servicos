import 'react-native-gesture-handler';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { initDatabase } from './src/database';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import HomeScreen from './src/screens/HomeScreen';
import AccountScreen from './src/screens/AccountScreen';
import ImcScreen from './src/screens/ImcScreen';
import ImcHistoryScreen from './src/screens/ImcHistoryScreen';
import CurrencyScreen from './src/screens/CurrencyScreen';
import SolarScreen from './src/screens/SolarScreen';
import OrdersScreen from './src/screens/OrdersScreen';
import OrdersHistoryScreen from './src/screens/OrdersHistoryScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function start() {
      await initDatabase();
      setReady(true);
    }

    start();
  }, []);

  if (!ready) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#123c69' },
          headerTintColor: '#ffffff',
          headerTitleAlign: 'center',
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: '#eef3f8' },
        }}
      >
        {!user ? (
          <>
            <Stack.Screen name="Login" options={{ title: 'Login' }}>
              {(props) => <LoginScreen {...props} onLogin={setUser} />}
            </Stack.Screen>
            <Stack.Screen name="Register" options={{ title: 'Criar Conta' }}>
              {(props) => <RegisterScreen {...props} onLogin={setUser} />}
            </Stack.Screen>
          </>
        ) : (
          <>
            <Stack.Screen name="Home" options={{ title: 'Home' }}>
              {(props) => <HomeScreen {...props} user={user} onLogout={() => setUser(null)} />}
            </Stack.Screen>
            <Stack.Screen name="Account" options={{ title: 'Minha Conta' }}>
              {(props) => <AccountScreen {...props} user={user} onUpdate={setUser} />}
            </Stack.Screen>
            <Stack.Screen name="IMC" options={{ title: 'Calculadora de IMC' }}>
              {(props) => <ImcScreen {...props} user={user} />}
            </Stack.Screen>
            <Stack.Screen name="ImcHistory" options={{ title: 'Historico de IMC' }}>
              {(props) => <ImcHistoryScreen {...props} user={user} />}
            </Stack.Screen>
            <Stack.Screen name="Currency" component={CurrencyScreen} options={{ title: 'Conversor' }} />
            <Stack.Screen name="Solar" component={SolarScreen} options={{ title: 'Sistema Solar' }} />
            <Stack.Screen name="Orders" options={{ title: 'Pedidos' }}>
              {(props) => <OrdersScreen {...props} user={user} />}
            </Stack.Screen>
            <Stack.Screen name="OrdersHistory" options={{ title: 'Historico de Pedidos' }}>
              {(props) => <OrdersHistoryScreen {...props} user={user} />}
            </Stack.Screen>
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
