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
 * Componente de registro siguiendo el Principio de Responsabilidad Única.
 * Solo maneja el formulario y lógica de registro de usuario.
 */
const Register: React.FC = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  
  const { state, register } = useAuth();

  /**
   * Maneja el envío del formulario
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage('');
    
    if (password !== confirmPassword) {
      return; // El error se mostrará en la validación
    }
    
    const success = await register({ email, name, password });
    if (success) {
      setSuccessMessage('¡Registro exitoso! Ahora puedes iniciar sesión.');
      // Reinicia el formulario
      setEmail('');
      setName('');
      setPassword('');
      setConfirmPassword('');
    }
  };

  /**
   * Valida las entradas del formulario
   */
  const isFormValid = (): boolean => {
    return (
      email.length > 0 &&
      name.length > 0 &&
      password.length >= 8 &&
      password === confirmPassword
    );
  };

  /**
   * Verifica si las contraseñas coinciden
   */
  const passwordsMatch = (): boolean => {
    return password === confirmPassword;
  };

  /**
   * Valida la fortaleza de la contraseña
   */
  const isPasswordStrong = (): boolean => {
    const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/;
    return strongPasswordRegex.test(password);
  };

  return (
    <Card>
      <h2>Registrarse en Gestor de Tareas</h2>
      
      {state.error && <ErrorMessage>{state.error}</ErrorMessage>}
      {successMessage && <SuccessMessage>{successMessage}</SuccessMessage>}
      {confirmPassword.length > 0 && !passwordsMatch() && (
        <ErrorMessage>Las contraseñas no coinciden</ErrorMessage>
      )}
      {password.length > 0 && password.length < 8 && (
        <ErrorMessage>La contraseña debe tener al menos 8 caracteres</ErrorMessage>
      )}
      {password.length >= 8 && !isPasswordStrong() && (
        <ErrorMessage>
          La contraseña debe contener mayúsculas, minúsculas, números y caracteres especiales
        </ErrorMessage>
      )}
      
      <form onSubmit={handleSubmit}>
        <FlexColumn>
          <div>
            <Label htmlFor="name">Nombre Completo</Label>
            <Input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ingresa tu nombre completo"
              required
              disabled={state.isLoading}
            />
          </div>
          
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
          
          <div>
            <Label htmlFor="confirmPassword">Confirmar Contraseña</Label>
            <Input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirma tu contraseña"
              required
              disabled={state.isLoading}
            />
          </div>
          
          <Button
            type="submit"
            variant="primary"
            disabled={!isFormValid() || state.isLoading}
          >
            {state.isLoading ? <LoadingSpinner /> : 'Registrarse'}
          </Button>
        </FlexColumn>
      </form>
    </Card>
  );
};

export default Register;