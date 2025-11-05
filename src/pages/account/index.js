import React from 'react';
import {
  View,
  TouchableOpacity,
  Image,
  StyleSheet,
  Text,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { Footer } from '../footer/index';
import { Header } from '../header/index';
import { useNavigation } from '@react-navigation/native';
import { useUser } from '../../context/UserContext';

export function Perfil() {
  const navigation = useNavigation();
  const { user, setUser } = useUser();

  const handleLogout = () => {
    // Limpa os dados do usuário
    setUser({
      nome: '',
      email: '',
      dataNascimento: '',
      cpf: '',
      telefone: '',
    });
    // Navega para a tela de Login
    navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.drop}>
        <Header />
      </View>
      <ScrollView>
        <View style={styles.container}>
          <View style={styles.profileContainer}>
            <Image
              source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3736/3736502.png' }}
              style={styles.profileImage}
            />
            <Text style={styles.profileName}>{user.nome}</Text>
            <Text style={styles.profileEmail}>{user.email}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📋 Informações Pessoais</Text>
            <Text style={styles.sectionItem}>Telefone: {user.telefone}</Text>
            <Text style={styles.sectionItem}>CPF/CNPJ: {user.cpf}</Text>
            <Text style={styles.sectionItem}>Email: {user.email}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>⚙️ Configurações da Conta</Text>
            <TouchableOpacity
              style={styles.linkButton}
              onPress={handleLogout}>
              <Text style={styles.linkButtonText}>Sair da Conta</Text>
            </TouchableOpacity>
          </View>
        </View>
        <Footer />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#000' },
  container: { marginHorizontal: '5%', marginTop: 50 },
  drop: { zIndex: 999 },
  profileContainer: {
    alignSelf: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 20,
    padding: 30,
    marginBottom: 30,
    shadowColor: 'purple',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
    borderColor: 'purple',
    borderWidth: 1,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: 'purple',
    marginBottom: 15,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  profileEmail: { fontSize: 16, color: 'lightgray', marginBottom: 20 },

  section: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    borderColor: 'purple',
    borderWidth: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
  sectionItem: { fontSize: 14, color: 'lightgray', marginBottom: 6 },
  linkButton: { marginTop: 10 },
  linkButtonText: { color: 'purple', fontWeight: '600' },
});
