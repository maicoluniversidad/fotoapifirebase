import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, Alert } from 'react-native';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/firebaseConfig';

export default function Logout() {
  
  useEffect(() => {
    const ejecutarLogout = async () => {
      try {
        // Esperamos un segundo opcional para que el usuario vea el mensaje
        // y no sea un salto tan brusco
        await signOut(auth);
      } catch (error) {
        console.error("Error al cerrar sesión: ", error);
        Alert.alert("Error", "No se pudo cerrar la sesión correctamente.");
      }
    };

    ejecutarLogout();
  }, []);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#FF5252" />
      <Text style={styles.texto}>Cerrando sesión...</Text>
      <Text style={styles.subtexto}>Espera un momento</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  texto: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  subtexto: {
    marginTop: 5,
    fontSize: 14,
    color: '#666',
  },
});