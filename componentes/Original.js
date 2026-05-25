import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  Image, 
  StyleSheet, 
  ActivityIndicator, 
  ScrollView 
} from 'react-native';

export default function Original() {
  const [datos, setDatos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerFotos = async () => {
      try {
        const res = await fetch("https://picsum.photos/v2/list?limit=50");
        const data = await res.json();

        // Agrupamos por autor
        const grupos = data.reduce((acc, foto) => {
          if (!acc[foto.author]) {
            acc[foto.author] = [];
          }
          acc[foto.author].push(foto);
          return acc;
        }, {});

        // Convertimos el objeto en un array para el FlatList
        const listaFormateada = Object.keys(grupos).map(autor => ({
          autor,
          fotos: grupos[autor]
        }));

        setDatos(listaFormateada);
      } catch (error) {
        console.error("Error al cargar imágenes:", error);
      } finally {
        setCargando(false);
      }
    };

    obtenerFotos();
  }, []);

  if (cargando) {
    return (
      <View style={styles.centrado}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Cargando autores y fotos...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.tituloPrincipal}>Explora el mundo por autores</Text>
      
      <FlatList
        data={datos}
        keyExtractor={(item) => item.autor}
        renderItem={({ item }) => (
          <View style={styles.seccionAutor}>
            <Text style={styles.nombreAutor}>👤 {item.autor}</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {item.fotos.map((foto) => (
                <View key={foto.id} style={styles.tarjetaFoto}>
                  <Image 
                    source={{ uri: foto.download_url }} 
                    style={styles.imagen} 
                  />
                  <Text style={styles.idTexto}>ID: {foto.id}</Text>
                </View>
              ))}
            </ScrollView>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 20,
  },
  centrado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tituloPrincipal: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 15,
    color: '#333',
  },
  seccionAutor: {
    marginBottom: 25,
    paddingLeft: 15,
  },
  nombreAutor: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#444',
  },
  tarjetaFoto: {
    marginRight: 15,
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    padding: 5,
    elevation: 2,
  },
  imagen: {
    width: 150,
    height: 150,
    borderRadius: 8,
  },
  idTexto: {
    fontSize: 12,
    color: '#888',
    marginTop: 5,
  },
});