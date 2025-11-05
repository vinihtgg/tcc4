import React from 'react';
import {
  View,
  TouchableOpacity,
  Image,
  StyleSheet,
  Text,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';

import { Footer } from '../footer/index';
import { Header } from '../header/index';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

// Importe os hooks dos contextos de favoritos e carrinho
import { useFavorites } from '../../context/FavoritesContext'; 
import { useCart } from '../../context/CartContext'; 

export function Like() {
  const navigation = useNavigation();

  // Obtém a lista de favoritos e a função de remover do contexto
  const { favorites, removeFavorite } = useFavorites();
  
  // Obtém a função de adicionar ao carrinho do contexto
  const { addToCart } = useCart();

  // Função para remover item dos favoritos com confirmação
  const handleRemoveFavorite = (id) => {
     removeFavorite(id);
  };

  // Função para adicionar o produto ao carrinho
  const handleAddToCart = (item) => {
        navigation.navigate('Cart');
    addToCart(item);
    Alert.alert('Sucesso', 'Produto adicionado ao carrinho!');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.drop}>
        <Header />
      </View>
      <ScrollView>
        <View style={styles.container}>
          <Text style={styles.title}>Seus Favoritos</Text>
          {favorites.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Nenhum produto favorito.</Text>
              <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate('Home')}
              >
                <Text style={styles.buttonText}>Ver Produtos</Text>
              </TouchableOpacity>
            </View>
          ) : (
            favorites.map((item) => (
              <View key={item.id} style={styles.productItem}>
                <Image
  source={
    item.image
      ? typeof item.image === 'string' && item.image.startsWith('http')
        ? { uri: item.image } 
        : item.image          
      : require('../../assets/placeholder.webp') 
  }
  style={styles.productImage}
/>

                <View style={styles.productInfo}>
                  <Text style={styles.productName}>{item.name}</Text>
                  <Text style={styles.productPrice}>{item.price}</Text>
                </View>
                <View style={styles.buttonsContainer}>
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => handleRemoveFavorite(item.id)}
                  >
                    <Ionicons name="heart-dislike" size={26} color="white" />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.addToCartButton}
                    onPress={() => handleAddToCart(item)} // Usa a nova função
                  >
                    <Text style={styles.addToCartButtonText}>Carrinho</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </View>
        <View style={styles.fundo}>
          <Footer />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'black',
  },
  drop: {
    zIndex: 999,
  },
  container: {
    padding: 16,
    marginHorizontal: '5%',
  },
  title: {
    fontSize: 35,
    color: '#a626a6',
    marginBottom: 16,
    fontWeight: 'bold',
    marginLeft: '3%',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 200,
  },
  emptyText: {
    color: 'white',
    fontSize: 18,
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#6b21a8',
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
  },
  productItem: {
    flexDirection: 'row',
    backgroundColor: '#3C0061',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    alignItems: 'center',
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  productInfo: {
    flex: 1,
    marginLeft: 10,
    justifyContent: 'center',
  },
  productName: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  productDescription: {
    color: 'gray',
    fontSize: 14,
    marginVertical: 4,
  },
  productPrice: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonsContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column', 
  },
  addToCartButton: {
    backgroundColor: '#6b21a8',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 5,
  },
  addToCartButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  removeButton: {
    backgroundColor: '#6b21a8',
    borderRadius: 5,
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  fundo: {
    paddingTop: '45%',
  },
});