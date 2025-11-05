import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  TouchableOpacity,
  Image,
  StyleSheet,
  Text,
  SafeAreaView,
  FlatList,
  Dimensions,
  ScrollView,
} from 'react-native';

import { Footer } from '../footer/index';
import { Header } from '../header/index';
import { Itens } from '../itens/index';
import Cartaz1 from '../../assets/Cartaz1.webp';
import Cartaz2 from '../../assets/Cartaz2.webp';
import Cartaz3 from '../../assets/Cartaz3.webp';
import Cartaz4 from '../../assets/Cartaz4.webp';
import { useNavigation } from '@react-navigation/native';

const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;

const IMAGE_ASPECT_RATIO = 700 / 1300;
const TARGET_WIDTH = screenWidth > 768 
    ? screenWidth * 0.6 
    : screenWidth * 0.9;
const TARGET_HEIGHT = TARGET_WIDTH * IMAGE_ASPECT_RATIO;


// Define a margem condicional
const CARD_MARGIN_HORIZONTAL = screenWidth > 768
    ? screenWidth * 0.20
    : screenWidth * 0.05;
const TARGET_WIDTHz = screenWidth * 0.9;
const TARGET_HEIGHTz = TARGET_WIDTHz * IMAGE_ASPECT_RATIO;

const products = [
  {  image: Cartaz1 },
  {  image: Cartaz2 },
  {  image: Cartaz3 },
  {  image: Cartaz4 },
];

export function Home() {
  const navigation = useNavigation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);
  const intervalRef = useRef(null);

  const scrollToIndex = (index) => {
    if (index >= 0 && index < products.length) {
      flatListRef.current.scrollToIndex({ animated: true, index });
      setCurrentIndex(index);
    }
  };

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % products.length;
        scrollToIndex(nextIndex);
        return nextIndex;
      });
    }, 3000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const renderItem = ({ item }) => (
    <View style={[styles.card, { width: TARGET_WIDTH, height: TARGET_HEIGHT }]}>
      <Image source={item.image} style={styles.image} resizeMode="cover" />
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.drop}>
        <Header />
      </View>
      <ScrollView>
        <View style={styles.carouselWrapper}>
          <FlatList
            ref={flatListRef}
            data={products}
            renderItem={renderItem}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            snapToInterval={TARGET_WIDTH}
            decelerationRate="fast"
          />
        </View>
        <View>
          <Itens />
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
    justifyContent: 'space-between',
  },
  drop: {
    zIndex: 999,
  },
  carouselWrapper: {
    minHeight: TARGET_HEIGHT + 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 50,
  },
  card: {
    backgroundColor: 'black',
    padding: 3,
    marginHorizontal: CARD_MARGIN_HORIZONTAL, 
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    borderRadius: 10,
  },
  fundo: {
    paddingTop: 50,
  },
});
