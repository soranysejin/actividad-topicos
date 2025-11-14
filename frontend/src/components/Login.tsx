import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  Card,
  Input,
  Button,
  Label,
  ErrorMessage,
  SuccessMessage,
  LoadingSpinner,
  FlexColumn
} from './StyledComponents';

/**
 * Componente de inicio de sesión siguiendo el Principio de Responsabilidad Única.
 * Solo maneja el formulario y lógica de autenticación de usuario.
 */
const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  
  const { state, login } = useAuth();

  /**
   * Maneja el envío del formulario
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage('');
    
    const success = await login({ email, password });
    if (success) {
      setSuccessMessage('¡Inicio de sesión exitoso! Redirigiendo...');
    }
  };

  /**
   * Valida las entradas del formulario
   */
  const isFormValid = (): boolean => {
    return email.length > 0 && password.length > 0;
  };

  return (
    <Card>
      <h2>Iniciar Sesión en Gestor de Tareas</h2>
      
      {state.error && <ErrorMessage>{state.error}</ErrorMessage>}
      {successMessage && <SuccessMessage>{successMessage}</SuccessMessage>}
      
      <form onSubmit={handleSubmit}>
        <FlexColumn>
          <div>
            <Label htmlFor="email">Correo Electrónico</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Ingresa tu correo electrónico"
              required
              disabled={state.isLoading}
            />
          </div>
          
          <div>
            <Label htmlFor="password">Contraseña</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Ingresa tu contraseña"
              required
              disabled={state.isLoading}
            />
          </div>
          
          <Button
            type="submit"
            variant="primary"
            disabled={!isFormValid() || state.isLoading}
          >
            {state.isLoading ? <LoadingSpinner /> : 'Iniciar Sesión'}
          </Button>
        </FlexColumn>
      </form>
    </Card>
  );
};

export default Login;