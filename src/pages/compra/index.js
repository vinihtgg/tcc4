import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  SafeAreaView,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';

import { Footer } from '../footer/index';
import { Header } from '../header/index';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useCart } from '../../context/CartContext';

const { width } = Dimensions.get('window');
const IMAGE_SIZE = width > 768 ? 420 : width * 0.8; // PC = 350px, Celular = 80%


// Componente para exibir descrição com bullets
const ProductDescription = ({ info }) => {
  if (!info) return null;

  const lines = info.split('\n');

  return (
    <View style={descStyles.container}>
      {lines.map((line, index) => (
        <View key={index} style={descStyles.lineContainer}>
          <Text style={descStyles.bullet}>•</Text>
          <Text style={descStyles.text}>{line}</Text>
        </View>
      ))}
    </View>
  );
};

export function Compra() {
  const navigation = useNavigation();
  const route = useRoute();
  const { produto } = route.params;
  const { addToCart } = useCart();

  const [rating, setRating] = useState(0);
  const [reviewsCount] = useState(1);

  const handleAddToCart = () => {
    addToCart(produto);
    Alert.alert('Sucesso', 'Produto adicionado ao carrinho!');
    navigation.navigate('Cart');
  };

  const handleStarPress = (star) => {
    setRating(star);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
    <View style={styles.drop}>
      <Header />
      </View>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>⬅ Voltar</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={{ paddingBottom: 50 }}>
        <View style={styles.purchaseContainer}>
          {/* Imagem do produto */}
          <View style={styles.imageColumn}>
            <Image
              source={
                produto.image
                  ? typeof produto.image === 'string' &&
                    produto.image.startsWith('http')
                    ? { uri: produto.image }
                    : produto.image
                  : require('../../assets/placeholder.webp')
              }
              style={styles.productImage}
              resizeMode="contain"
            />
          </View>

          {/* Informações do produto */}
          <View style={styles.specificationsWrapper}>
            <Text style={specStyles.title}>Especificações do Produto</Text>
            <Text style={specStyles.specName}>{produto.name}</Text>
            <ProductDescription info={produto.info} />
            <Text style={styles.priceText}>{produto.price}</Text>

            <TouchableOpacity
              style={styles.addToCartButton}
              onPress={handleAddToCart}
            >
              <View style={styles.buttonContent}>
                <Icon
                  name="shopping-cart"
                  size={20}
                  color="#fff"
                  style={{ marginRight: 8 }}
                />
                <Text style={styles.addToCartButtonText}>
                  Adicionar ao carrinho
                </Text>
              </View>
            </TouchableOpacity>

            {/* Rating */}
            <View style={styles.ratingContainer}>
              {[1, 2, 3, 4, 5].map((star) => (
                <TouchableOpacity
                  key={star}
                  onPress={() => handleStarPress(star)}
                >
                  <Icon
                    name={star <= rating ? 'star' : 'star-o'}
                    size={28}
                    color="#FFD700"
                    style={styles.starIcon}
                  />
                </TouchableOpacity>
              ))}
              <Text style={styles.ratingNumber}>{rating}/5</Text>
              <Text style={styles.reviewsCount}>
                ({reviewsCount} avaliações)
              </Text>
            </View>
          </View>
        </View>

        <Footer />
      </ScrollView>
    </SafeAreaView>
  );
}

// Estilos principais
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0d0d0d',
  },
    drop: {
    zIndex:999,
  },
  backButton: {
    backgroundColor: '#4b0149',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginHorizontal: 16,
    marginTop: 8,
  },
  backButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  purchaseContainer: {
    flexDirection: width > 768 ? 'row' : 'column', // no PC lado a lado, no celular empilha
    backgroundColor: '#121212',
    margin: 16,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  imageColumn: {
    marginBottom: width > 768 ? 0 : 20,
    alignItems: 'center',
  },
  productImage: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    borderRadius: 12,
  },
  specificationsWrapper: {
    flex: 1,
    paddingHorizontal: 10,
  },
  priceText: {
    color: 'purple',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 12,
    textAlign: 'right',
  },
  addToCartButton: {
    backgroundColor: 'purple',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: 'purple',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 8,
    marginBottom: 20,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addToCartButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  ratingContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  starIcon: {
    marginHorizontal: 4,
  },
  ratingNumber: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  reviewsCount: {
    color: '#FFD700',
    fontSize: 14,
    marginLeft: 6,
  },
});

// Estilos da descrição


// Estilos das especificações
const specStyles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
    color: 'purple',
    marginLeft: width > 768 ? '29%' : 0,
  },
  specName: {
    color: '#a626a6',
    fontSize: 20,
    fontWeight: 'bold',
    paddingBottom: 12,
    marginLeft: width > 768 ? '25%' : 0,
  },
});

const descStyles = StyleSheet.create({
  container: {
    marginTop: 8,
    marginBottom: 12,
    marginLeft: width > 768 ? '25%' : 0, // no PC joga para direita, no celular fica normal
  },
  lineContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  bullet: {
    color: 'purple',
    fontSize: 16,
    marginRight: 8,
    lineHeight: 20,
  },
  text: {
    color: 'white',
    fontSize: 14,
    lineHeight: 20,
    flex: 1,
  },
});
