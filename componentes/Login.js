import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/firebaseConfig';
import { useNavigation } from '@react-navigation/native';

export default function Login() {
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [cargando, setCargando] = useState(false); // Para deshabilitar el botón al presionar
  const navigation = useNavigation();

  const handleLogin = async () => {
    if (!correo || !contrasena) {
      Alert.alert('Campos vacíos', 'Por favor ingresa tu correo y contraseña.');
      return;
    }

    setCargando(true);
    try {
      // .trim() elimina espacios accidentales al inicio o final del correo
      await signInWithEmailAndPassword(auth, correo.trim(), contrasena);
    } catch (error) {
      let mensaje = 'Ocurrió un error inesperado';
      
      // Mensajes de error más amigables
      if (error.code === 'auth/invalid-credential') {
        mensaje = 'El correo o la contraseña son incorrectos.';
      } else if (error.code === 'auth/invalid-email') {
        mensaje = 'El formato del correo no es válido.';
      } else if (error.code === 'auth/user-not-found') {
        mensaje = 'No existe una cuenta con este correo.';
      }

      Alert.alert('Error al iniciar sesión', mensaje);
    } finally {
      setCargando(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>¡Bienvenido!</Text>
      <Text style={styles.subtitulo}>Inicia sesión para continuar</Text>

      <TextInput
        placeholder="Correo electrónico"
        value={correo}
        onChangeText={setCorreo}
        style={styles.input}
        autoCapitalize="none"
        keyboardType="email-address"
        autoCorrect={false}
      />

      <TextInput
        placeholder="Contraseña"
        value={contrasena}
        onChangeText={setContrasena}
        style={styles.input}
        secureTextEntry
      />

      <TouchableOpacity 
        style={[styles.boton, cargando && { backgroundColor: '#ccc' }]} 
        onPress={handleLogin}
        disabled={cargando}
      >
        <Text style={styles.textoBoton}>{cargando ? 'Entrando...' : 'Ingresar'}</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text>¿No tienes cuenta? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Registro')}>
          <Text style={styles.link}>Regístrate</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 30,
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333',
  },
  subtitulo: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
    marginBottom: 30,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
    backgroundColor: '#f9f9f9',
  },
  boton: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  textoBoton: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25,
  },
  link: {
    color: '#2196F3',
    fontWeight: 'bold',
  },
});