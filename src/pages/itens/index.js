import React, { useRef, useState } from 'react';
import {
  View,
  TouchableOpacity,
  Image,
  StyleSheet,
  Text,
  FlatList,
  SafeAreaView,
  ScrollView,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useFavorites } from '../../context/FavoritesContext';

const screenWidth = Dimensions.get('window').width;

// número de colunas dinâmico (2 no celular, 3-4 em telas maiores)
const numColumns = screenWidth < 768 ? 2 : screenWidth < 1024 ? 3 : 4;


const products = [
  {
    id: '1',
    name: 'Air Cooler Deepcool Ag200',
    price: 'R$ 80,67',
    image: 'https://levelupshop.com.br/wp-content/uploads/2025/04/air-cooler-deepcool-gammaxx-series-ag200-preto-imagem-2-fundo-preto-700x700.webp',
    info: `Compatível: AMD AM4/AM5, Intel LGA 115x/1200/1700
Tamanho: 119×77×133 mm / 304 g
Heatpipes: 2×6 mm cobre (contato direto)
Ventoinha: 92 mm PWM, 500–3050 RPM, até 30,5 dB, fluxo 36,7 CFM
TDP: ~100 W`,
  },
  {
    id: '2',
    name: 'Adaptador Usb 4 Em 1 Keytime Synczone Kyt00034',
    price: 'R$ 63,78',
    image: 'https://levelupshop.com.br/wp-content/uploads/2025/04/kyt00034-synczone-keytime-imagem-1-fundo-preto-700x700.webp',
    info: `Conexão de entrada: USB-C
Saídas: 4 x USB-A (USB 3.2 Gen 1) com até 5 Gbps de transferência
Material: Corpo em alumínio, leve e resistente
Dimensões: 109,5 × 19,84 × 7,48 mm
Comprimento do cabo: 15 cm
Peso: cerca de 47 g (líquido)
Uso: Plug-and-play, sem necessidade de drivers`, 
  },
  {
    id: '3',
    name: 'Controle Gamer Kalkan Tyr Preto Pc Switch Android Ios',
    price: 'R$ 193,48',
    image: 'https://levelupshop.com.br/wp-content/uploads/2025/05/gamepad-klk00004-tyr-preto-imagem-1-fundo-preto-700x700.webp',
    info: `Recurso Detalhe
Plataformas: PC, Switch, Android, iOS
Conexão: USB-C + Bluetooth 2.2
Entrada (Input): Direct Input / X-Input
Extras: Botões traseiros + Turbo, giroscópio 6 eixos
Iluminação: RGB no joystick direito
Bateria: 800 mAh
Suporte móvel: Incluso
Peso aproximado: 310–340 g`,
  },
  {
    id: '4',
    name: 'Combo Teclado + Mouse Redragon Bs-7092 Sem Fio',
    price: 'R$ 84,92',
    image: 'https://levelupshop.com.br/wp-content/uploads/2025/04/bs-7092-combo-mouse-e-teclado-preto-6950376724403-imagem-2-fundo-preto-700x700.webp',
    info: `Teclado: membrana, full-size, ABNT2, 14 teclas multimídia, resistente a respingos.
Mouse: óptico 1200 DPI, ambidestro, 3 botões + scroll.
Conexão: USB (com fio, plug-and-play).
Peso do kit: ~780 g.`,
  },
  {
    id: '5',
    name: 'Mouse Redragon Hana Rgb Usb/bt/wireless M694',
    price: 'R$ 144,91',
    image: 'https://levelupshop.com.br/wp-content/uploads/2025/07/mouse-redragon-m694-rgb-hana-preto-imagem-2-fundo-preto-700x700.webp',
    info: `Conectividade Tri-Mode: com fio via USB-C, sem fio via receptor 2.4 GHz e Bluetooth, com alcance de até 10 m.
Sensor Óptico: até 7200 DPI ajustáveis em cinco níveis.
Ultra-leve: pesa apenas 82 g com design honeycomb (casca vazada), que ajuda a ventilar as mãos.
Iluminação RGB: efeitos personalizáveis via software e LED com 1,6 milhão de cores.
Botões Programáveis: possui 7 botões customizáveis para macros ou funções específicas via software.
Autonomia de Bateria: até 80 horas de uso contínuo com uma única carga.
Polling Rate / Taxa de Atualização: até 1 000 Hz.`,
  },
  {
    id: '6',
    name: 'Gabinete Kalkan Joturn 4 Fans Argb Mid Tower Vidro',
    price: 'R$ 337,498',
    image: 'https://levelupshop.com.br/wp-content/uploads/2025/05/gabinete-klk00038-joturn-preto-com-4-fans-imagem-7-fundo-preto-700x700.webp',
    info: `Tipo: Mid Tower em aço + vidro temperado
Ventoinhas incl.: 4x ARGB de 120 mm
Painel frontal: USB 3.0, USB 2.0 (×2), áudio/mic
Suporte de refrigeração: Até 9 fans; watercoolers até 360 mm
Espaço intern. máximo: GPU: 300 mm, Cooler CPU: 165 mm, Fonte: até 180 mm
Dimensões (L×A×P): 350 × 470 × 212 mm
Peso: Aproximadamente 5,7 kg`,
  },
  {
    "id": "7",
    "name": "monitor com tela curva de 34 polegadas, 240Hz",
    "price": "R$ 959,99",
    "image": "https://www.mundoconectado.com.br/wp-content/uploads/2023/08/Novo-monitor-ASUS-Divulgacao-ASUS-912x569.jpg",
    "info": "Tela ultrawide curva de 34 polegadas.\n Taxa de atualização: 240Hz (ideal para jogos competitivos).\n Imersão visual ampliada"
  },
  {
    "id": "8",
    "name": "Gabinete Redragon Deflect Preto Mid Tower Vidro",
    "price": "R$ 299,99",
    "image": "https://levelupshop.com.br/wp-content/uploads/2025/08/gabinete-redragon-deflect-preto-ca609b-imagem-1-fundo-preto-700x525.webp",
    "info": "Lateral em vidro temperado.\n Suporte para sistemas gamers e boa refrigeração"
  },
  {
    "id": "9",
    "name": "Gabinete Gamer Gamdias Aura Gc2 Elite Argb Preto",
    "price": "R$ 349,99",
    "image": "https://levelupshop.com.br/wp-content/uploads/2025/02/gabinete-gamdias-aura-gc2-elite-preto-imagem-10-fundo-preto-700x700.webp",
    "info": "Cor: Preto.\n Painel frontal com iluminação ARGB.\n Mid Tower com vidro lateral e suporte a setups gamer"
  },
  {
    "id": "10",
    "name": "Memoria Kingston Fury Beast DDR4 8gb 2666u",
    "price": "R$ 249,99",
    "image": "https://levelupshop.com.br/wp-content/uploads/2025/06/memoria-kingston-fury-beast-8-e-16gb-imagem-2-fundo-preto-700x700.webp",
    "info": "Tipo: DDR4.\n Capacidade: 8GB.\n Frequência: 2666MHz.\n Modelo de alta confiabilidade para jogos e multitarefa"
  },
  {
    "id": "11",
    "name": "Headset Gamer Mento PTO Redragon H270-RGB",
    "price": "R$ 320,99",
    "image": "https://levelupshop.com.br/wp-content/uploads/2025/05/headset-redragon-h270-rgb-mento-imagem-8-fundo-preto-700x700.webp",
    "info": "Som estéreo imersivo.\n Iluminação RGB.\n Microfone ajustável.\n Design confortável para longas sessões"
  },
  {
    "id": "12",
    "name": "Water Cooler DeepCool V2 ARGB 360mm Preto",
    "price": "R$ 499,99",
    "image": "https://levelupshop.com.br/wp-content/uploads/2025/08/water-cooler-deepcool-le360-v2-rgb-preto-imagem-1-fundo-preto-700x700.webp",
    "info": "Tamanho: 360mm (3 ventoinhas).\n Sistema de refrigeração líquida.\n Iluminação ARGB personalizável.\n Indicado para alto desempenho e overclock"
  },
  {
    "id": "13",
    "name": "Mouse Redragon Reaping Plus Preto",
    "price": "R$ 260,90",
    "image": "https://levelupshop.com.br/wp-content/uploads/2025/07/mouse-reaping-plus-preto-m987p-k-redragon-imagem-2-fundo-preto-700x700.webp",
    "info": "Sensor: Alta precisão (geralmente até 16000 DPI).\n Botões: 8 botões programáveis.\n Iluminação: RGB personalizável.\n Ergonomia: Design ergonômico, ideal para sessões de jogos longas.\n Conexão: Fio (USB).\n Outros: Ajuste de DPI com controles rápidos, ideal para jogos que exigem alta precisão."
  },
  {
    "id": "14",
    "name": "MOUSE GAMER COBRA RGB ROSA COM BRANCO ",
    "price": "R$ 76,00",
    "image": "https://cdn.awsli.com.br/2500x2500/1318/1318167/produto/225712938/m711pw-1-q1t3jueslf.png",
    "info": "Iluminação: RGB com várias cores e modos.\n Design: Estiloso, nas cores rosa e branco.\n Ergonomia: Confortável e leve, ideal para longas sessões de uso.\n Conexão: Fio (USB).\n Outros: Ideal para quem busca um bom custo-benefício, com boa resposta para jogos casuais."
  },
  {
    "id": "15",
    "name": "Headset Fone C/mic Gamer Usb Vortex C3tech",
    "price": "R$ 344,17",
    "image": "https://levelupshop.com.br/wp-content/uploads/2025/05/headset-c3tech-vortex-imagem-1-fundo-preto-700x700.webp",
    "info": "Conexão: USB.\n Áudio: Som de alta qualidade, ideal para jogos imersivos.\n Microfone: Integrado, com boa captação para chat de voz.\n Ergonomia: Almofadas acolchoadas e arco ajustável para conforto durante o uso prolongado.\n Design: Fones grandes, estilo gamer com iluminação RGB.\n Uso: Ideal para gamers que precisam de boa comunicação em jogos online."
  },
  {
    id: "16",
    "name": "Teclado Mecanico 75% Preto Abnt2 Switch Marrom",
    "price": "R$ 299,00",
    "image": "https://levelupshop.com.br/wp-content/uploads/2025/05/teclado-kalkan-klk00016-blaze-pro-gasket-rgb-preto-imagem-1-fundo-preto-700x700.webp",
    "info": "Switches: Switches mecânicos marrons (feedback tátil e silencioso).\n Layout: Compacto (75% das teclas de um teclado convencional).\n Iluminação: RGB com diversas opções de personalização.\n Teclas: Duráveis e com alta taxa de resposta, projetado para jogos e digitação.\n Conexão: Fio (USB).\n Design: Compacto e robusto, ideal para setups mais compactos."
  },
];


export function Itens() {
  const navigation = useNavigation();
  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  const scrollToIndex = (index) => {
    const newIndex = Math.max(0, Math.min(index, products.length - 1));
    flatListRef.current.scrollToIndex({ index: newIndex, animated: true });
    setCurrentIndex(newIndex);
  };

  const navitations = (item) => {
    navigation.navigate('Compra', { produto: item });
  };

  const handleToggleFavorite = (item) => {
    if (isFavorite(item.id)) {
      removeFavorite(item.id);
    } else {
      addFavorite(item);
    }
  };

  const renderItem = ({ item }) => {
    const isFav = isFavorite(item.id);
    const heartIconName = isFav ? 'heart' : 'heart-outline';
    const heartIconColor = isFav ? '#900C3F' : '#6b21a8';

    return (
      <View style={[styles.card, { width: screenWidth / numColumns - 20 }]}>
        <Image source={{ uri: item.image }} style={styles.image} />
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>{item.price}</Text>
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.comprar}
            onPress={() => navitations(item)}
          >
            <Text style={styles.btn}>Comprar</Text>
            <Icon
              name="shopping-cart"
              size={20}
              color="white"
              style={styles.icon}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.heartButton}
            onPress={() => handleToggleFavorite(item)}>
            <Ionicons name={heartIconName} size={26} color={heartIconColor} />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView>
        <Text style={styles.subtitle}>Novos produtos</Text>
        <FlatList
          ref={flatListRef}
          data={products}
          renderItem={renderItem}
          numColumns={numColumns} 
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.flatListContainer}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'black',
  },
  subtitle: {
    color: 'white',
    fontSize: 35,
    marginLeft: 50,
    margin: 20,
    marginTop: 50,
    fontWeight: 'bold',
    padding: 10,
    paddingLeft: 16,
    borderRadius: 15,
    backgroundColor: 'purple',
    width: 300,
  },
  flatListContainer: {
    paddingBottom: 20,
    alignItems: 'center',
  },
  card: {
    backgroundColor: 'black',
    borderRadius: 10,
    padding: 2,
    margin: 2,
    height: 380,
    alignItems: 'center',
    justifyContent: 'flex-start',
    borderColor: 'purple',
    borderWidth: 3,
  },
  image: {
    height: 180,
    width: '100%',
    resizeMode: 'contain',
    borderRadius: 8,
  },
  name: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'white',
  },
  price: {
    fontSize: 20,
    color: 'white',
    backgroundColor: 'rgba(128, 0, 128, 0.8)',
    marginTop: 13,
    borderRadius: 20,
    padding: 5,
    marginBottom: 5,
    borderWidth: 2,
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 'auto',
    marginBottom: 10,
    width: '100%',
    paddingHorizontal: 10,
  },
  comprar: {
    paddingHorizontal: 15,
    backgroundColor: 'purple',
    paddingVertical: 10,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    marginRight: 10,
  },
  heartButton: {
    padding: 0,
    margin: 0,
  },
  btn: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  icon: {
    marginLeft: 5,
  },
});
