import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View, Image } from 'react-native';

interface Produto{
  id: number;
  title: string;
  price: number;
  image: string;
}
export default function App() { 
  const [listProdutos, setListProdutos] = useState<Produto[]>([]);
  
  useEffect(()=>{
    carregarProdutos();
  }, []);


  const carregarProdutos = async()=>{
    const response = await fetch('https://fakestoreapi.com/products');
    const data = await response.json();
    setListProdutos(data);
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{paddingBottom: 60}}>
      <Text style={{color:'cyan', fontSize: 25, fontWeight:'bold', margin:18, textAlign: 'center'}}>Lista de Produtos</Text>
      {listProdutos.map((prod)=>
      <View style={styles.listItem} key={prod.id}>
        <Text style={styles.lista}>{prod.title}</Text>
        <Text style={styles.lista}>Preço: {prod.price}</Text>
        <Image source={{uri: prod.image}} style={{width:100, height:100, resizeMode:'contain'}} />  
      </View>
      )}
      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000ff',
  },
  listItem: {
    flexDirection: 'column',
    alignItems: 'center',
    padding: 10,
    margin: 10,
    backgroundColor: 'cyan',
    borderRadius: 10,
  },
  lista: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    width: 150,
  }
});
