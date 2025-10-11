// App.js

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';

// Suas telas
import HomeScreen from './screens/HomeScreen';
import CadastroScreen from './screens/CadastroScreen';
import ConsultaScreen from './screens/ConsultaScreen';
import LoginScreen from './screens/LoginScreen'; // Importa a nova tela de login

const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();

// Esse componente é o seu App principal com o menu lateral
function MainApp() {
  return (
    <Drawer.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#2196F3', // A cor que você já usava
        },
        headerTintColor: '#fff', // Cor do texto no cabeçalho
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Drawer.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ 
          title: 'Início' 
        }} 
      />
      <Drawer.Screen 
        name="Cadastro" 
        component={CadastroScreen} 
        options={{ 
          title: 'Cadastrar Usuário' 
        }} 
      />
      <Drawer.Screen 
        name="Consulta" 
        component={ConsultaScreen} 
        options={{ 
          title: 'Lista de Usuários' 
        }} 
      />
    </Drawer.Navigator>
  );
}

// O App agora vai usar o Stack Navigator como principal
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Login" // A primeira tela agora é o Login
        screenOptions={{
          headerShown: false // Esconde o cabeçalho do Stack
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="MainApp" component={MainApp} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}