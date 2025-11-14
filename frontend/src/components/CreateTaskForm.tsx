import React, { useState } from 'react';
import { ICreateTaskRequest } from '../types/Task';
import {
  Input,
  TextArea,
  Button,
  ErrorMessage,
  LoadingSpinner,
  FlexColumn,
  FlexRow
} from './StyledComponents';

/**
 * Componente del formulario para crear tareas siguiendo el Principio de Responsabilidad Única.
 * Solo maneja la lógica del formulario de creación de tareas.
 */

interface ICreateTaskFormProps {
  onSubmit: (taskData: ICreateTaskRequest) => Promise<boolean>;
  onCancel: () => void;
  isLoading?: boolean;
  error?: string | null;
}

const CreateTaskForm: React.FC<ICreateTaskFormProps> = ({
  onSubmit,
  onCancel,
  isLoading = false,
  error = null
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  /**
   * Maneja el envío del formulario
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    
    if (!title.trim()) {
      setFormError('El título de la tarea es obligatorio');
      return;
    }

    const taskData: ICreateTaskRequest = {
      title: title.trim(),
      description: description.trim(),
    };

    const success = await onSubmit(taskData);
    
    if (success) {
      // Limpiar formulario después del éxito
      setTitle('');
      setDescription('');
    }
  };

  /**
   * Valida si el formulario es válido
   */
  const isFormValid = (): boolean => {
    return title.trim().length > 0;
  };

  /**
   * Maneja la cancelación del formulario
   */
  const handleCancel = () => {
    setTitle('');
    setDescription('');
    setFormError(null);
    onCancel();
  };

  return (
    <form onSubmit={handleSubmit}>
      <FlexColumn>
        {(error || formError) && (
          <ErrorMessage>{error || formError}</ErrorMessage>
        )}
        
        <div>
          <Input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Título de la tarea *"
            maxLength={100}
            required
            disabled={isLoading}
            autoFocus
          />
        </div>
        
        <div>
          <TextArea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Descripción de la tarea (opcional)"
            maxLength={500}
            disabled={isLoading}
            rows={4}
          />
        </div>
        
        <FlexRow style={{ justifyContent: 'flex-end', gap: '12px', marginTop: '20px' }}>
          <Button
            type="button"
            onClick={handleCancel}
            disabled={isLoading}
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            variant="primary"
            disabled={!isFormValid() || isLoading}
          >
            {isLoading ? <LoadingSpinner /> : 'Crear Tarea'}
          </Button>
        </FlexRow>
      </FlexColumn>
    </form>
  );
};

export default CreateTaskForm;