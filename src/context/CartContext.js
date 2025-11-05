import React, { createContext, useState, useContext } from 'react';

// Cria o contexto
const CartContext = createContext();

// Hook personalizado para usar o contexto do carrinho
export const useCart = () => useContext(CartContext);

// Provedor do contexto
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Adiciona um produto ao carrinho ou aumenta a quantidade se já existir
  const addToCart = (product) => {
    setCartItems(prevItems => {
      // Verifica se o produto já existe no carrinho
      const itemExists = prevItems.find(item => item.id === product.id);

      if (itemExists) {
        // Se já existe, aumenta a quantidade
        return prevItems.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        // Se não existe, adiciona o novo produto com quantidade 1
        // Converte o preço para número corretamente
        let numericPrice = 0;
        if (typeof product.price === 'string') {
          numericPrice = parseFloat(
            product.price
              .replace('R$', '')   // remove símbolo
              .replace(/\./g, '')  // remove pontos de milhar
              .replace(',', '.')   // troca vírgula por ponto decimal
          );
        } else {
          // Se já for um número, usa diretamente
          numericPrice = product.price;
        }

        return [...prevItems, { ...product, quantity: 1, price: numericPrice }];
      }
    });
  };

  // Remove um produto do carrinho
  const removeItemFromCart = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  // Atualiza a quantidade de um produto
  const updateQuantity = (id, newQuantity) => {
    setCartItems(prevItems => prevItems.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  // Limpa o carrinho
  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeItemFromCart, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};
