import React from 'react';
import { useAuth } from '../context/AuthContext';
import TaskManager from '../components/TaskManager';
import Navbar from '../components/Navbar';

/**
 * Página de panel principal para usuarios autenticados.
 * Sigue el Principio de Responsabilidad Única - muestra la interfaz de gestión de tareas.
 */
const Dashboard: React.FC = () => {
  const { state } = useAuth();

  // Redirigir a autenticación si no está autenticado
  if (!state.isAuthenticated) {
    window.location.href = '/auth';
    return null;
  }

  return (
    <div>
      <Navbar />
      <TaskManager />
    </div>
  );
};

export default Dashboard;