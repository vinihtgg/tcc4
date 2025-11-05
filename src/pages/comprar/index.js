import React, { useState } from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  SafeAreaView,
  Dimensions,
  ScrollView,
  TextInput,
  StyleSheet,
  Alert,
} from 'react-native';
import { Footer } from '../footer/index';
import { Header } from '../header/index';
import { useNavigation } from '@react-navigation/native';
import { useCart } from '../../context/CartContext';

const screenWidth = Dimensions.get('window').width;

export function Comprar() {
  const { cartItems, clearCart } = useCart();
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [cepInput, setCepInput] = useState('');
  const [street, setStreet] = useState('');
  const [number, setNumber] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [complement, setComplement] = useState('');
  const navigation = useNavigation();

  const calculateTotal = () => {
    const subtotal = cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
    const discount = subtotal >= 10000 ? 1500 : 0;
    return subtotal - discount;
  };

  const total = calculateTotal();

  const handleFinishPurchase = () => {
    if (!selectedPayment) {
      Alert.alert('Erro', 'Selecione uma forma de pagamento.');
      return;
    }

    if (!cepInput || !street || !number || !neighborhood || !city || !state) {
      Alert.alert('Erro', 'Preencha todos os campos do endereço.');
      return;
    }

    if (cartItems.length === 0) {
      Alert.alert('Carrinho vazio', 'Adicione produtos antes de finalizar.');
      return;
    }

    const fullAddress = `${street}, ${number}${
      complement ? `, ${complement}` : ''
    }, ${neighborhood}, ${city} - ${state}`;

    Alert.alert(
      'Compra Finalizada 🎉',
      `Forma de pagamento: ${selectedPayment.replace('_', ' ')}\n` +
        `Endereço: ${fullAddress}\n` +
        `CEP: ${cepInput}\n` +
        `Total: ${total.toLocaleString('pt-BR', {
          style: 'currency',
          currency: 'BRL',
        })}\n\nObrigado pela sua compra!`
    );

    clearCart();
    navigation.navigate('Home');
  };

  const paymentMethods = [
    { id: 'credit_card', label: 'Cartão de Crédito' },
    { id: 'debit_card', label: 'Cartão de Débito' },
    { id: 'boleto', label: 'Boleto Bancário' },
    { id: 'pix', label: 'PIX' },
  ];

  const RadioButton = ({ label, selected, onPress }) => (
    <TouchableOpacity style={styles.radioButtonContainer} onPress={onPress}>
      <View
        style={[styles.radioButton, selected && styles.radioButtonSelected]}>
        {selected && <View style={styles.radioButtonInner} />}
      </View>
      <Text style={styles.radioButtonLabel}>{label}</Text>
    </TouchableOpacity>
  );

  const formatText = (text) => {
    let formatted = text.replace(/[^a-zA-Z0-9\s]/g, '');
    if (formatted.length > 30) formatted = formatted.slice(0, 30);
    formatted = formatted.replace(/\b\w/g, (l) => l.toUpperCase());
    return formatted;
  };

  // Função para aplicar máscara no CEP
  const formatCEP = (text) => {
    let numbers = text.replace(/[^0-9]/g, '').slice(0, 8);
    if (numbers.length > 5) {
      numbers = numbers.slice(0, 5) + '-' + numbers.slice(5);
    }
    return numbers;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.drop}>
        <Header />
      </View>
      <ScrollView>
        <View style={styles.container}>
          <Text style={styles.title}>Área de pagamento</Text>

          <View style={styles.selectionContainer}>
            <Text style={styles.selectionTitle}>Forma de Pagamento</Text>
            {paymentMethods.map((method) => (
              <RadioButton
                key={method.id}
                label={method.label}
                selected={selectedPayment === method.id}
                onPress={() => setSelectedPayment(method.id)}
              />
            ))}
          </View>

          {/* CEP com máscara */}
          <View style={styles.selectionContainer}>
            <Text style={styles.selectionTitle}>CEP</Text>
            <TextInput
              style={styles.addressInput}
              placeholder="Digite seu CEP"
              placeholderTextColor="#aaa"
              value={cepInput}
              onChangeText={(text) => setCepInput(formatCEP(text))}
              keyboardType="numeric"
              maxLength={9} // 8 dígitos + 1 hífen
            />
          </View>

          {/* Endereço dividido */}
          <View style={styles.selectionContainer}>
            <Text style={styles.selectionTitle}>Endereço de Entrega</Text>

            <TextInput
              style={styles.addressInput}
              placeholder="Rua"
              placeholderTextColor="#aaa"
              value={street}
              onChangeText={(text) => setStreet(formatText(text))}
            />
            <TextInput
              style={styles.addressInput}
              placeholder="Nº do endereço"
              placeholderTextColor="#aaa"
              value={number}
              onChangeText={(text) => setNumber(text.replace(/[^0-9]/g, ''))}
              keyboardType="numeric"
            />
            <TextInput
              style={styles.addressInput}
              placeholder="Bairro"
              placeholderTextColor="#aaa"
              value={neighborhood}
              onChangeText={(text) => setNeighborhood(formatText(text))}
            />
            <TextInput
              style={styles.addressInput}
              placeholder="Cidade"
              placeholderTextColor="#aaa"
              value={city}
              onChangeText={(text) => setCity(formatText(text))}
            />
            <TextInput
              style={styles.addressInput}
              placeholder="Estado"
              placeholderTextColor="#aaa"
              value={state}
              onChangeText={(text) => setState(formatText(text))}
            />
            <TextInput
              style={styles.addressInput}
              placeholder="Complemento (opcional)"
              placeholderTextColor="#aaa"
              value={complement}
              onChangeText={(text) => setComplement(formatText(text))}
            />
          </View>

          <TouchableOpacity
            style={styles.checkoutButton}
            onPress={handleFinishPurchase}>
            <Text style={styles.checkoutButtonText}>Finalizar Compra</Text>
          </TouchableOpacity>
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
  container: { padding: 16, marginHorizontal: '5%' },
  drop: { zIndex: 999 },
  fundo: { paddingTop: 50 },
  title: {
    fontSize: 35,
    color: '#a626a6',
    marginBottom: 16,
    fontWeight: 'bold',
    marginLeft: '3%',
  },
  selectionContainer: {
    marginTop: 20,
    backgroundColor: '#3C0061',
    borderRadius: 8,
    padding: 10,
    marginHorizontal: 10,
  },
  selectionTitle: {
    color: '#a626a6',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  radioButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  radioButton: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#a626a6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  radioButtonSelected: { borderColor: '#6b21a8' },
  radioButtonInner: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: '#6b21a8',
  },
  radioButtonLabel: { color: 'white', fontSize: 16 },
  addressInput: {
    height: 40,
    borderColor: '#6b21a8',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    color: 'white',
    backgroundColor: '#4b2c6f',
    fontSize: 16,
    marginBottom: 8,
  },
  checkoutButton: {
    backgroundColor: 'purple',
    padding: 15,
    borderRadius: 5,
    marginTop: 20,
    alignItems: 'center',
  },
  checkoutButtonText: { color: 'white', fontSize: 18 },
});
