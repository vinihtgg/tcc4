import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

// Importe os provedores
import { FavoritesProvider } from '../context/FavoritesContext'; 
import { CartProvider } from '../context/CartContext'; 

// Importe todas as suas telas
import { Login } from '../pages/login/index';
import { CreateAccount } from '../pages/createaccount/index';
import { Home } from '../pages/home/index';
import { Terms } from '../pages/terms/index';
import { Privacy } from '../pages/privacy/index';
import { Support } from '../pages/support/index';
import { Faq } from '../pages/faq/index';
import { CreateAccountlegal } from '../pages/creaateaccountlegal/index';
import { Perifericos } from '../pages/products/index';
import { Cart } from '../pages/cart/index';
import { Itens } from '../pages/itens/index';
import { Anuncio } from '../pages/anuncio/index';
import { Comprar } from '../pages/comprar/index';
import { Like } from '../pages/like/index';
import { Perfil } from '../pages/account/index';
import { Compra } from '../pages/compra/index';
import { Computadores } from '../pages/computadores/index';
import { Componentes } from '../pages/componentes/index';


const Stack = createNativeStackNavigator();

export function AppRoutes() {
  return (
    // Envolva o NavigationContainer com ambos os provedores
    <FavoritesProvider>
      <CartProvider>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="Login"
            screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="CreateAccount" component={CreateAccount} />
            <Stack.Screen name="Home" component={Home} />
            <Stack.Screen name="Terms" component={Terms} />
            <Stack.Screen name="Privacy" component={Privacy} />
            <Stack.Screen name="Support" component={Support} />
            <Stack.Screen name="Faq" component={Faq} />
            <Stack.Screen name="CreateAccountlegal" component={CreateAccountlegal} />
            <Stack.Screen name="Perifericos" component={Perifericos} />
            <Stack.Screen name="Cart" component={Cart} />
            <Stack.Screen name="Compra" component={Compra} />
            <Stack.Screen name="Itens" component={Itens} />
            <Stack.Screen name="Anuncio" component={Anuncio} />
            <Stack.Screen name="Comprar" component={Comprar} />
            <Stack.Screen name="Like" component={Like} />
            <Stack.Screen name="Perfil" component={Perfil} />
            <Stack.Screen name="Computadores" component={Computadores} />
            <Stack.Screen name="Componentes" component={Componentes} />
          </Stack.Navigator>
        </NavigationContainer>
      </CartProvider>
    </FavoritesProvider>
  );
}