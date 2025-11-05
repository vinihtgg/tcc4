import React from 'react';
import { AppRoutes } from './src/routes/index';
import { UserProvider } from './src/context/UserContext'; // importando o contexto

export default function App() {
  return (
    <UserProvider>
      <AppRoutes />
    </UserProvider>
  );
}
