import React from 'react';
import { useAuth } from '../context/AuthContext';
import {
  Header,
  Navigation,
  Logo,
  Button,
  Container,
  FlexRow
} from './StyledComponents';

/**
 * Componente de navegación siguiendo el Principio de Responsabilidad Única.
 * Solo maneja la navegación y visualización de la sesión del usuario.
 */
const Navbar: React.FC = () => {
  const { state, logout } = useAuth();

  const handleLogout = (): void => {
    logout();
  };

  return (
    <Header>
      <Container>
        <Navigation>
          <Logo>Gestor de Tareas</Logo>
          
          {state.isAuthenticated && state.user && (
            <FlexRow>
              <span>¡Bienvenido, {state.user.name}!</span>
              <Button onClick={handleLogout}>
                Cerrar Sesión
              </Button>
            </FlexRow>
          )}
        </Navigation>
      </Container>
    </Header>
  );
};

export default Navbar;