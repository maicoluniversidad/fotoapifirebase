import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet, Alert, ScrollView } from 'react-native';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/firebaseConfig'; // Asegúrate de exportar 'db' en tu config
import { useNavigation } from '@react-navigation/native';

export default function Registro() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [fecha, setFecha] = useState('');
  const [telefono, setTelefono] = useState('');
  
  const navigation = useNavigation();

  const handleRegistro = async () => {
    // Validación básica
    if (!nombre || !correo || !contrasena) {
      Alert.alert('Error', 'Por favor llena los campos obligatorios (Nombre, Correo y Contraseña)');
      return;
    }

    try {
      // 1. Crear usuario en Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, correo, contrasena);
      const user = userCredential.user;

      // 2. Guardar datos adicionales en Firestore
      // Usamos el UID generado por Auth para que el documento sea fácil de encontrar
      await setDoc(doc(db, 'usuarios', user.uid), {
        uid: user.uid,
        nombre: nombre,
        correo: correo,
        fechaRegistro: new Date().toISOString() // Opcional: saber cuándo se registró
      });

      Alert.alert('Éxito', 'Usuario registrado correctamente');
      
      // No es necesario navegar manualmente si en App.js tienes la lógica 
      // de onAuthStateChanged, pero lo dejamos por si acaso:
      // navigation.navigate('Login'); 

    } catch (error) {
      let mensajeError = 'Ocurrió un error';
      if (error.code === 'auth/email-already-in-use') mensajeError = 'Este correo ya está registrado';
      if (error.code === 'auth/weak-password') mensajeError = 'La contraseña debe tener al menos 6 caracteres';
      
      Alert.alert('Error al registrarse', mensajeError);
      console.log(error.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Crear Cuenta</Text>
      
      <TextInput placeholder="Nombre Completo" value={nombre}
        onChangeText={setNombre} style={styles.input} />
        
      <TextInput placeholder="Correo Electrónico" value={correo}
        onChangeText={setCorreo} keyboardType="email-address" autoCapitalize="none"
        style={styles.input} />
        
      <TextInput placeholder="Contraseña (mín. 6 caracteres)" value={contrasena}
        onChangeText={setContrasena} secureTextEntry style={styles.input} />
        
      <TextInput placeholder="Fecha de nacimiento (DD/MM/AAAA)" value={fecha}
        onChangeText={setFecha} style={styles.input} />
        
      <TextInput placeholder="Teléfono" value={telefono}
        onChangeText={setTelefono} keyboardType="phone-pad"
        style={styles.input} />

      <View style={styles.buttonContainer}>
        <Button title="Registrarse" onPress={handleRegistro} color="#2196F3" />
      </View>

      <View style={{ marginTop: 15 }}>
        <Text style={{ textAlign: 'center', marginBottom: 5 }}>¿Ya tienes cuenta?</Text>
        <Button title="Inicia sesión aquí" onPress={() => navigation.navigate('Login')} color="#607D8B" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: 25, backgroundColor: '#fff' },
  titulo: { fontSize: 28, fontWeight: 'bold', marginBottom: 30, textAlign: 'center', color: '#333' },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 15, marginBottom: 15, borderRadius: 10, fontSize: 16 },
  buttonContainer: { marginTop: 10, borderRadius: 10, overflow: 'hidden' }
});