import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Login from '../components/Login';
import Register from '../components/Register';
import {
  Container,
  Card,
  Button,
  FlexRow,
  FlexColumn
} from '../components/StyledComponents';

/**
 * Página de autenticación que maneja tanto inicio de sesión como registro.
 * Sigue el Principio Abierto/Cerrado - puede ser extendida sin modificación.
 */
const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const { state } = useAuth();

  // Redirigir si ya está autenticado
  if (state.isAuthenticated) {
    window.location.href = '/';
    return null;
  }

  return (
    <Container>
      <FlexColumn style={{ maxWidth: '400px', margin: '50px auto' }}>
        <Card>
          <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>
            Gestor de Tareas
          </h1>
          
          <FlexRow style={{ justifyContent: 'center', marginBottom: '20px' }}>
            <Button
              variant={isLogin ? 'primary' : 'secondary'}
              onClick={() => setIsLogin(true)}
            >
              Iniciar Sesión
            </Button>
            <Button
              variant={!isLogin ? 'primary' : 'secondary'}
              onClick={() => setIsLogin(false)}
            >
              Registrarse
            </Button>
          </FlexRow>
        </Card>

        {isLogin ? <Login /> : <Register />}
        
        <Card style={{ textAlign: 'center' }}>
          <p>
            {isLogin ? "Don't have an account? " : 'Already have an account? '}
            <button
              style={{ 
                background: 'none', 
                border: 'none', 
                color: '#007bff', 
                cursor: 'pointer',
                textDecoration: 'underline'
              }}
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? 'Sign up here' : 'Login here'}
            </button>
          </p>
        </Card>
      </FlexColumn>
    </Container>
  );
};

export default AuthPage;