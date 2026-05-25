import React, { useEffect, useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  Image, 
  FlatList, 
  TextInput, 
  ActivityIndicator,
  TouchableOpacity 
} from 'react-native';

export default function Home() {
  const [data, setData] = useState([]);
  const [filtro, setFiltro] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerFotos = async () => {
      try {
        // Usamos tu API de fotos con un límite de 50
        const res = await fetch("https://picsum.photos/v2/list?limit=50");
        const json = await res.json();
        setData(json);
        setFiltro(json);
      } catch (error) {
        console.error("Error al obtener fotos:", error);
      } finally {
        setCargando(false);
      }
    };
    obtenerFotos();
  }, []);

  // Función para buscar por nombre de AUTOR
  const handleSearch = (texto) => {
    setBusqueda(texto);
    const filtrados = data.filter((foto) => 
      foto.author.toLowerCase().includes(texto.toLowerCase())
    );
    setFiltro(filtrados);
  };

  const renderItem = ({ item }) => {
    return (
      <View style={styles.item}>
        <Text style={styles.idText}>ID: {item.id}</Text>
        <Image
          source={{ uri: item.download_url }} // Usamos la URL real de la foto
          style={styles.imagen}
        />
        <Text style={styles.autor} numberOfLines={1}>
          {item.author}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.tituloHeader}>Galería de Fotos</Text>
      
      <TextInput
        placeholder="Buscar por autor..."
        value={busqueda}
        onChangeText={handleSearch}
        style={styles.buscador}
        autoCorrect={false}
      />

      {cargando ? (
        <View style={styles.centroCarga}>
          <ActivityIndicator size="large" color="#2196F3" />
          <Text style={{ marginTop: 10 }}>Cargando galería...</Text>
        </View>
      ) : (
        <FlatList
          data={filtro}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          numColumns={2}
          columnWrapperStyle={styles.fila}
          contentContainerStyle={styles.listaContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50,
  },
  tituloHeader: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
    color: '#1a1a1a',
  },
  buscador: {
    marginHorizontal: 20,
    padding: 12,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 15,
    backgroundColor: '#f9f9f9',
    marginBottom: 20,
  },
  listaContainer: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
  fila: {
    justifyContent: 'space-between',
  },
  item: {
    backgroundColor: '#fff',
    width: '48%',
    padding: 10,
    alignItems: 'center',
    marginBottom: 15,
    borderRadius: 12,
    // Sombra para que se vea moderno
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  idText: {
    alignSelf: 'flex-start',
    color: '#999',
    fontSize: 10,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  autor: {
    fontWeight: 'bold',
    fontSize: 13,
    color: '#333',
    marginTop: 8,
    textAlign: 'center',
  },
  imagen: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    backgroundColor: '#eee', // Color de fondo mientras carga la imagen
  },
  centroCarga: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  }
});