import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Alert, 
  StyleSheet, 
  ActivityIndicator,
  ScrollView 
} from 'react-native';
import { auth, db } from '../firebase/firebaseConfig';
import { doc, getDoc, updateDoc } from 'firebase/firestore';

export default function Perfil() {
  const [nombre, setNombre] = useState('');
  const [fecha, setFecha] = useState('');
  const [telefono, setTelefono] = useState('');
  const [cargando, setCargando] = useState(true);
  const [actualizando, setActualizando] = useState(false);

  const uid = auth.currentUser?.uid;

  useEffect(() => {
    const traerDatos = async () => {
      if (!uid) {
        setCargando(false);
        return;
      }
      
      try {
        const docRef = doc(db, 'usuarios', uid);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          const data = docSnap.data();
          setNombre(data.nombre || '');
          setFecha(data.fecha || '');
          setTelefono(data.telefono || '');
        } else {
          Alert.alert('Aviso', 'No se encontraron datos adicionales en la base de datos.');
        }
      } catch (error) {
        console.error(error);
        Alert.alert('Error', 'Hubo un problema al obtener tus datos.');
      } finally {
        setCargando(false);
      }
    };

    traerDatos();
  }, [uid]);

  const actualizarDatos = async () => {
    if (!nombre.trim()) {
      Alert.alert('Error', 'El nombre no puede estar vacío.');
      return;
    }

    setActualizando(true);
    try {
      const docRef = doc(db, 'usuarios', uid);
      await updateDoc(docRef, {
        nombre: nombre.trim(),
        fecha: fecha,
        telefono: telefono,
      });
      Alert.alert('Éxito', '¡Datos actualizados correctamente!');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'No se pudo actualizar el perfil.');
    } finally {
      setActualizando(false);
    }
  };

  if (cargando) {
    return (
      <View style={styles.centrado}>
        <ActivityIndicator size="large" color="#2196F3" />
        <Text style={styles.textoCarga}>Cargando perfil...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.contenedor}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarLetra}>{nombre.charAt(0).toUpperCase()}</Text>
        </View>
        <Text style={styles.email}>{auth.currentUser?.email}</Text>
      </View>

      <Text style={styles.label}>Nombre Completo</Text>
      <TextInput
        style={styles.input}
        placeholder="Ej: Maicol Lancheros"
        value={nombre}
        onChangeText={setNombre}
      />

      <Text style={styles.label}>Fecha de Nacimiento</Text>
      <TextInput
        style={styles.input}
        placeholder="DD/MM/AAAA"
        value={fecha}
        onChangeText={setFecha}
      />

      <Text style={styles.label}>Teléfono</Text>
      <TextInput
        style={styles.input}
        placeholder="Tu número"
        value={telefono}
        onChangeText={setTelefono}
        keyboardType="phone-pad"
      />

      <TouchableOpacity 
        style={[styles.boton, actualizando && { backgroundColor: '#ccc' }]} 
        onPress={actualizarDatos}
        disabled={actualizando}
      >
        <Text style={styles.textoBoton}>
          {actualizando ? 'Guardando...' : 'Guardar Cambios'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    padding: 25,
    flexGrow: 1,
    backgroundColor: '#fff',
  },
  centrado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoCarga: {
    marginTop: 10,
    color: '#666',
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 20,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  avatarLetra: {
    color: '#fff',
    fontSize: 35,
    fontWeight: 'bold',
  },
  email: {
    fontSize: 16,
    color: '#666',
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
    marginLeft: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    marginBottom: 20,
    borderRadius: 12,
    backgroundColor: '#f9f9f9',
    fontSize: 16,
  },
  boton: {
    backgroundColor: '#4CAF50',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    elevation: 2,
  },
  textoBoton: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});