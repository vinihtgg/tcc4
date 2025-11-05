import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Image,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import logo from '../../assets/logotcc.webp';
import { useNavigation } from '@react-navigation/native';
import { Footer } from '../footer/index';
import { useUser } from '../../context/UserContext';

export function CreateAccountlegal() {
  const navigation = useNavigation();
  const { setUser } = useUser();

  // Estados do formulário
  const [razaoSocial, setRazaoSocial] = useState('');
  const [nomeFantasia, setNomeFantasia] = useState('');
  const [cnpj, setCnpj] = useState('');
  const [inscricaoEstadual, setInscricaoEstadual] = useState('');
  const [inscricaoMunicipal, setInscricaoMunicipal] = useState('');
  const [segmento, setSegmento] = useState('');
  const [endereco, setEndereco] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');

  // --- Máscaras e filtros ---
  const onlyLetters = (text) => text.replace(/[^A-Za-zÀ-ÿ\s]/g, '');
  const onlyNumbers = (text) => text.replace(/\D/g, '');

  const handleCnpjChange = (text) => {
    const numbers = onlyNumbers(text);
    let formatted = numbers;

    if (formatted.length > 2 && formatted.length <= 5)
      formatted = `${formatted.slice(0, 2)}.${formatted.slice(2)}`;
    else if (formatted.length > 5 && formatted.length <= 8)
      formatted = `${formatted.slice(0, 2)}.${formatted.slice(2, 5)}.${formatted.slice(5)}`;
    else if (formatted.length > 8 && formatted.length <= 12)
      formatted = `${formatted.slice(0, 2)}.${formatted.slice(2, 5)}.${formatted.slice(5, 8)}/${formatted.slice(8)}`;
    else if (formatted.length > 12)
      formatted = `${formatted.slice(0, 2)}.${formatted.slice(2, 5)}.${formatted.slice(5, 8)}/${formatted.slice(8, 12)}-${formatted.slice(12, 14)}`;

    setCnpj(formatted.slice(0, 18));
  };

  const handleTelefoneChange = (text) => {
    const numbers = onlyNumbers(text);
    let formatted = numbers;

    if (formatted.length > 2 && formatted.length <= 6)
      formatted = `(${formatted.slice(0, 2)}) ${formatted.slice(2)}`;
    else if (formatted.length > 6)
      formatted = `(${formatted.slice(0, 2)}) ${formatted.slice(2, 7)}-${formatted.slice(7, 11)}`;

    setTelefone(formatted.slice(0, 15));
  };

  const handleCreateAccountLegal = () => {
    if (
      !razaoSocial.trim() ||
      !nomeFantasia.trim() ||
      !cnpj.trim() ||
      !inscricaoEstadual.trim() ||
      !inscricaoMunicipal.trim() ||
      !segmento.trim() ||
      !endereco.trim() ||
      !email.trim() ||
      !telefone.trim() ||
      !senha.trim() ||
      !confirmarSenha.trim()
    ) {
      Alert.alert('Atenção', 'Por favor, preencha todos os campos.');
      return;
    }

    // Validação de e-mail
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Erro', 'Por favor, insira um e-mail válido.');
      return;
    }

    if (senha !== confirmarSenha) {
      Alert.alert('Erro', 'As senhas não coincidem!');
      return;
    }

    setUser({
      nome: nomeFantasia,
      email,
      telefone,
      cpf: cnpj,
      dataNascimento: '',
      razaoSocial,
      inscricaoEstadual,
      inscricaoMunicipal,
      segmento,
      endereco,
      tipo: 'juridica',
    });

    Alert.alert('Sucesso', 'Conta jurídica criada com sucesso!');
    navigation.navigate('Perfil');
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.content}>
        <Image source={logo} style={styles.logo} />
        <Text style={styles.title}>Cadastro de Pessoa Jurídica</Text>

        <Text style={styles.txtz}>Quero me cadastrar como pessoa?</Text>

        <View style={styles.box}>
          <TouchableOpacity
            style={styles.buttonz}
            onPress={() => navigation.navigate('CreateAccount')}>
            <Text style={styles.buttonTextz}>Física</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.buttonz}>
            <Text style={styles.buttonTextz}>Jurídica</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.txt}>Razão Social</Text>
        <TextInput
          placeholder="Razão Social"
          style={styles.inputControl}
          placeholderTextColor="white"
          value={razaoSocial}
          onChangeText={(text) => setRazaoSocial(onlyLetters(text))}
        />

        <Text style={styles.txt}>Nome Fantasia</Text>
        <TextInput
          placeholder="Nome Fantasia"
          style={styles.inputControl}
          placeholderTextColor="white"
          value={nomeFantasia}
          onChangeText={(text) => setNomeFantasia(onlyLetters(text))}
        />

        <Text style={styles.txt}>CNPJ</Text>
        <TextInput
          placeholder="00.000.000/0000-00"
          style={styles.inputControl}
          placeholderTextColor="white"
          value={cnpj}
          onChangeText={handleCnpjChange}
          keyboardType="numeric"
          maxLength={18}
        />

        <Text style={styles.txt}>Inscrição Estadual</Text>
        <TextInput
          placeholder="Inscrição Estadual"
          style={styles.inputControl}
          placeholderTextColor="white"
          value={inscricaoEstadual}
          onChangeText={(text) => setInscricaoEstadual(onlyNumbers(text))}
          keyboardType="numeric"
        />

        <Text style={styles.txt}>Inscrição Municipal</Text>
        <TextInput
          placeholder="Inscrição Municipal"
          style={styles.inputControl}
          placeholderTextColor="white"
          value={inscricaoMunicipal}
          onChangeText={(text) => setInscricaoMunicipal(onlyNumbers(text))}
          keyboardType="numeric"
        />

        <Text style={styles.txt}>Segmento / Atividade</Text>
        <TextInput
          placeholder="Comércio, Indústria, Serviços, etc."
          style={styles.inputControl}
          placeholderTextColor="white"
          value={segmento}
          onChangeText={(text) => setSegmento(onlyLetters(text))}
        />

        <Text style={styles.txt}>Endereço Completo</Text>
        <TextInput
          placeholder="Rua, Número, Bairro, Cidade, Estado, CEP"
          style={styles.inputControl}
          placeholderTextColor="white"
          value={endereco}
          onChangeText={setEndereco}
        />

        <Text style={styles.txt}>Email</Text>
        <TextInput
          placeholder="email@empresa.com"
          style={styles.inputControl}
          placeholderTextColor="white"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.txt}>Telefone</Text>
        <TextInput
          placeholder="(XX) XXXX-XXXX"
          style={styles.inputControl}
          placeholderTextColor="white"
          keyboardType="phone-pad"
          value={telefone}
          onChangeText={handleTelefoneChange}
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

        <Text style={styles.txt}>Confirmar Senha</Text>
        <TextInput
          placeholder="**********"
          style={styles.inputControl}
          placeholderTextColor="white"
          secureTextEntry
          value={confirmarSenha}
          onChangeText={setConfirmarSenha}
        />

        <TouchableOpacity onPress={handleCreateAccountLegal}>
          <View style={styles.button}>
            <Text style={styles.button_txt}>Criar Conta</Text>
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
    marginHorizontal: 0,
    paddingHorizontal: 16,
    margin: 10,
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
  box: { flexDirection: 'row', paddingBottom: 20 },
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
