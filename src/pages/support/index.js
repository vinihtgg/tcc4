import React from 'react';
import { ScrollView, StyleSheet, View, Text, TouchableOpacity, Image, Alert, Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Footer } from '../footer/index';
import { Header } from '../header/index';

// Ícones locais
import emailIcon from '../../assets/icon/email.webp';
import facebookIcon from '../../assets/icon/face.webp';
import instagramIcon from '../../assets/icon/insta.webp';


export function Support() {
  const navigation = useNavigation();

  // Função para abrir links externos
  const handleLink = async (url) => {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      Alert.alert('Erro', `Não foi possível abrir: ${url}`);
    }
  };

  // Função para abrir cliente de email
  const handleEmailPress = () => {
    const email = 'gameloot2025@gmail.com';
    const subject = 'Suporte Game Loot';
    const body = '';
    const mailUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    handleLink(mailUrl);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <View style={styles.drop}>
          <Header />
        </View>
        <View style={styles.content}>
          <Text style={styles.title}>Central de Suporte - Game Loot</Text>
          <Text style={styles.subtitle}>Fale com a gente</Text>
          <Text style={styles.description}>
            Precisa de ajuda com seu pedido, produto ou tem alguma dúvida? Clique em um dos botões abaixo para entrar em contato.
          </Text>

          {/* Botões com ícones locais */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.iconButton} onPress={handleEmailPress}>
              <Image source={emailIcon} style={styles.icon} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.iconButton} onPress={() => handleLink('https://www.facebook.com/share/g/1GEPcFtfYb/')}>
              <Image source={facebookIcon} style={styles.icon} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.iconButton} onPress={() => handleLink('https://www.instagram.com/gameloot2025')}>
              <Image source={instagramIcon} style={styles.icon} />
            </TouchableOpacity>
          </View>

          <Text style={styles.subtitle}>Canais de Atendimento</Text>
          <Text style={styles.info}>
            📧 E-mail: gameloot2025@gmail.com{'\n'}
            ⏰ Atendimento: Segunda à sexta, das 09h às 18h
          </Text>
        </View>
        <Footer />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  drop: {
    zIndex: 999,
  },
  scrollViewContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  content: {
    padding: 20,
  },
  title: {
    color: 'purple',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    color: 'purple',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 10,
  },
  description: {
    color: 'white',
    fontSize: 16,
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 20,
  },
  iconButton: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    width: 80,
    height: 80,
  },
  icon: {
    width: 85,
    height: 85,
    resizeMode: 'contain',
  },
  info: {
    color: 'white',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 40,
  },
});
