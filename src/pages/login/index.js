import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Image,
  View,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import logo from '../../assets/logotcc.webp';

import { useNavigation } from '@react-navigation/native';
import { Footer } from '../footer/index';

export function Login() {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (email.length > 0 && password.length > 0) {
      navigation.navigate('Home');
    } else {
      alert('Por favor, preencha o e-mail e a senha.');
    }
  };

  return (
    <>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.content}>
          <Image source={logo} style={styles.logo} />
          <Text style={styles.title}>Login</Text>

          <Text style={styles.txt}>Endereço de email</Text>
          <TextInput
            placeholder="email@exemplo.com"
            style={styles.inputControl}
            placeholderTextColor="white"
            value={email}
            onChangeText={setEmail}
          />
          <Text style={styles.txt}>Senha</Text>
          <TextInput
            placeholder="***********"
            style={styles.inputControl}
            placeholderTextColor="white"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity onPress={handleLogin} accessibilityLabel="Botão de login">
            <View style={styles.button}>
              <Text style={styles.button_txt}>Entrar</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text style={styles.forget}>Esqueceu a senha?</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('CreateAccount')}>
            <Text style={styles.create}>Não possui conta?</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('Home')}>
            <Text style={styles.forget}>Permanecer desconectado</Text>
          </TouchableOpacity>
        </View>


      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'space-between',
    backgroundColor: 'black',
  },
  content: {
    paddingBottom: 20,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  inputControl: {
    height: 50,
    width: 280,
    color: 'white',
    backgroundColor: 'purple',
    borderRadius: 12,
    borderColor: 'white',
    borderStyle: 'solid',
    fontSize: 14,
    marginHorizontal: 0,
    paddingHorizontal: 16,
    margin: 10,
  },
  button: {
    alignItems: 'center',
    backgroundColor: 'purple',
    borderRadius: 30,
    paddingHorizontal: 85,
    paddingVertical: 12,
    margin: 10,
  },
  button_txt: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  forget: {
    fontSize: 14,
    fontWeight: '600',
    color: 'white',
    textAlign: 'center',
    marginVertical: 16,
  },
  create: {
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
    color: '#c081ff',
    marginVertical: 16,
  },
  txt: {
    color: 'white',
    fontSize: 17,
    fontWeight: 'bold',
    width: 210,
  },
  logo: {
    width: 300,
    height: 300,
    marginTop: '1%',
    alignSelf: 'center',
  },
  title: {
    textAlign: 'center',
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
    lineHeight: 36,
    paddingBottom: 30,
  },
});
