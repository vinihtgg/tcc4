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
import { useUser } from '../../context/UserContext';

export function CreateAccount() {
  const navigation = useNavigation();
  const { setUser } = useUser();

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const [cpf, setCpf] = useState('');
  const [telefone, setTelefone] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');

  const handleCreateAccount = () => {
    if (
      !nome ||
      !email ||
      !dataNascimento ||
      !cpf ||
      !telefone ||
      !senha ||
      !confirmarSenha
    ) {
      alert('Por favor, preencha todos os campos.');
      return;
    }

    // 🔹 Validação de e-mail (deve conter "@" e ".")
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Por favor, insira um e-mail válido.');
      return;
    }

    if (senha !== confirmarSenha) {
      alert('As senhas não coincidem!');
      return;
    }

    setUser({ nome, email, dataNascimento, cpf, telefone });
    navigation.navigate('Perfil');
  };

  // --- Máscaras de entrada ---
  const handleNomeChange = (text) => {
    const onlyLetters = text.replace(/[^A-Za-zÀ-ÿ\s]/g, '');
    setNome(onlyLetters);
  };

  const handleDataChange = (text) => {
    const numbersOnly = text.replace(/[^0-9]/g, '');
    let formatted = numbersOnly;

    if (formatted.length > 2 && formatted.length <= 4)
      formatted = `${formatted.slice(0, 2)}/${formatted.slice(2)}`;
    else if (formatted.length > 4)
      formatted = `${formatted.slice(0, 2)}/${formatted.slice(2, 4)}/${formatted.slice(4, 8)}`;

    setDataNascimento(formatted.slice(0, 10));
  };

  const handleCpfChange = (text) => {
    const numbers = text.replace(/\D/g, '');
    let formatted = numbers;

    if (formatted.length > 3 && formatted.length <= 6)
      formatted = `${formatted.slice(0, 3)}.${formatted.slice(3)}`;
    else if (formatted.length > 6 && formatted.length <= 9)
      formatted = `${formatted.slice(0, 3)}.${formatted.slice(3, 6)}.${formatted.slice(6)}`;
    else if (formatted.length > 9)
      formatted = `${formatted.slice(0, 3)}.${formatted.slice(3, 6)}.${formatted.slice(6, 9)}-${formatted.slice(9, 11)}`;

    setCpf(formatted.slice(0, 14));
  };

  const handleTelefoneChange = (text) => {
    const numbers = text.replace(/\D/g, '');
    let formatted = numbers;

    if (formatted.length > 2 && formatted.length <= 7)
      formatted = `(${formatted.slice(0, 2)}) ${formatted.slice(2)}`;
    else if (formatted.length > 7)
      formatted = `(${formatted.slice(0, 2)}) ${formatted.slice(2, 7)}-${formatted.slice(7, 11)}`;

    setTelefone(formatted.slice(0, 15));
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.content}>
        <Image source={logo} style={styles.logo} />
        <Text style={styles.title}>Cadastro</Text>

        <Text style={styles.txtz}>Quero me cadastrar como pessoa?</Text>

        <View style={styles.box}>
          <TouchableOpacity
            style={styles.buttonz}
            onPress={() => navigation.navigate('CreateAccount')}
          >
            <Text style={styles.buttonTextz}>Física</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonz}
            onPress={() => navigation.navigate('CreateAccountlegal')}
          >
            <Text style={styles.buttonTextz}>Jurídica</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.txt}>Nome</Text>
        <TextInput
          placeholder="Nome exemplo"
          style={styles.inputControl}
          placeholderTextColor="white"
          value={nome}
          onChangeText={handleNomeChange}
        />

        <Text style={styles.txt}>Email</Text>
        <TextInput
          placeholder="email@exemplo.com"
          style={styles.inputControl}
          placeholderTextColor="white"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.txt}>Data de nascimento</Text>
        <TextInput
          placeholder="11/22/3333"
          style={styles.inputControl}
          placeholderTextColor="white"
          keyboardType="numeric"
          value={dataNascimento}
          onChangeText={handleDataChange}
          maxLength={10}
        />

        <Text style={styles.txt}>CPF</Text>
        <TextInput
          placeholder="123.456.789-00"
          style={styles.inputControl}
          placeholderTextColor="white"
          keyboardType="numeric"
          value={cpf}
          onChangeText={handleCpfChange}
          maxLength={14}
        />

        <Text style={styles.txt}>Telefone</Text>
        <TextInput
          placeholder="(44) 96324-5348"
          style={styles.inputControl}
          placeholderTextColor="white"
          keyboardType="phone-pad"
          value={telefone}
          onChangeText={handleTelefoneChange}
          maxLength={15}
        />

        <Text style={styles.txt}>Senha</Text>
        <TextInput
          placeholder="**********"
          style={styles.inputControl}
          placeholderTextColor="white"
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
        />

        <Text style={styles.txt}>Confirmar senha</Text>
        <TextInput
          placeholder="**********"
          style={styles.inputControl}
          placeholderTextColor="white"
          secureTextEntry
          value={confirmarSenha}
          onChangeText={setConfirmarSenha}
        />

        <TouchableOpacity onPress={handleCreateAccount}>
          <View style={styles.button}>
            <Text style={styles.button_txt}>Criar conta</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.create}>⬅ Voltar</Text>
        </TouchableOpacity>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'space-between',
    backgroundColor: 'black',
  },
  content: { paddingBottom: 20, paddingHorizontal: 10, alignItems: 'center' },
  inputControl: {
    height: 50,
    width: 280,
    color: 'white',
    backgroundColor: 'purple',
    borderRadius: 12,
    borderColor: 'white',
    borderStyle: 'solid',
    fontSize: 14,
    paddingHorizontal: 16,
    marginVertical: 10,
  },
  button: {
    alignItems: 'center',
    backgroundColor: 'purple',
    borderRadius: 30,
    paddingHorizontal: 67,
    paddingVertical: 12,
    margin: 10,
  },
  button_txt: {
    color: 'white',
    fontSize: 17,
    fontWeight: 'bold',
  },
  create: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    color: 'white',
    marginVertical: 16,
    backgroundColor: '#4b0149',
    borderRadius: 12,
    padding: 10,
  },
  txt: {
    color: 'white',
    fontSize: 17,
    fontWeight: 'bold',
    width: 210,
  },
  logo: { width: 300, height: 300, alignSelf: 'center' },
  title: {
    textAlign: 'center',
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
    lineHeight: 36,
    paddingBottom: 10,
  },
  box: { flexDirection: 'row', paddingBottom: 20, gap: 12 },
  txtz: { color: 'white', paddingBottom: 12 },
  buttonz: {
    backgroundColor: 'purple',
    paddingVertical: 9,
    paddingHorizontal: 15,
    borderRadius: 15,
    elevation: 5,
    borderColor: 'black',
    borderWidth: 1,
    width: 80,
    alignItems: 'center',
  },
  buttonTextz: { color: '#fff', fontSize: 12, fontWeight: '600' },
});
