import React, { useState, useEffect } from 'react';
import { ITask, ICreateTaskRequest, IUpdateTaskRequest } from '../types/Task';
import { TaskApiService } from '../services/TaskApiService';
import Modal from './Modal';
import CreateTaskForm from './CreateTaskForm';
import {
  Container,
  Card,
  Input,
  TextArea,
  Button,
  ErrorMessage,
  LoadingSpinner,
  FlexRow,
  FlexColumn,
  TaskItem,
  TaskTitle,
  TaskDescription,
  TaskMeta
} from './StyledComponents';

/**
 * Componente de gestión de tareas siguiendo el Principio de Responsabilidad Única.
 * Maneja todas las operaciones relacionadas con tareas: CRUD, visualización y gestión de estado.
 */
const TaskManager: React.FC = () => {
  const [tasks, setTasks] = useState<ITask[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');

  const taskApiService = new TaskApiService();

  /**
   * Cargar tareas cuando el componente se monta
   */
  useEffect(() => {
    loadTasks();
  }, []);

  /**
   * Cargar todas las tareas desde la API
   */
  const loadTasks = async (): Promise<void> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await taskApiService.getTasks();
      
      if (response.success && Array.isArray(response.data)) {
        setTasks(response.data as ITask[]);
      } else {
        setError(response.error || 'Error al cargar las tareas');
      }
    } catch (err) {
      setError('Error de red');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Crear una nueva tarea desde el modal
   */
  const handleCreateTask = async (taskData: ICreateTaskRequest): Promise<boolean> => {
    setLoading(true);
    setError(null);

    try {
      const response = await taskApiService.createTask(taskData);
      
      if (response.success && response.data) {
        setTasks(prev => [response.data as ITask, ...prev]);
        setIsCreateModalOpen(false); // Cerrar el modal
        return true;
      } else {
        setError(response.error || 'Error al crear la tarea');
        return false;
      }
    } catch (err) {
      setError('Error al crear la tarea');
      return false;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Abrir el modal para crear tarea
   */
  const openCreateModal = (): void => {
    setIsCreateModalOpen(true);
    setError(null);
  };

  /**
   * Cerrar el modal para crear tarea
   */
  const closeCreateModal = (): void => {
    setIsCreateModalOpen(false);
    setError(null);
  };

  /**
   * Iniciar edición de una tarea
   */
  const startEditTask = (task: ITask): void => {
    setEditingTaskId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description);
  };

  /**
   * Cancelar edición
   */
  const cancelEdit = (): void => {
    setEditingTaskId(null);
    setEditTitle('');
    setEditDescription('');
  };

  /**
   * Guardar ediciones de la tarea
   */
  const saveTaskEdit = async (taskId: string): Promise<void> => {
    setLoading(true);
    setError(null);

    try {
      const updateData: IUpdateTaskRequest = {
        title: editTitle.trim(),
        description: editDescription.trim(),
      };

      const response = await taskApiService.updateTask(taskId, updateData);
      
      if (response.success && response.data) {
        setTasks(prev => 
          prev.map(task => 
            task.id === taskId ? response.data as ITask : task
          )
        );
        cancelEdit();
      } else {
        setError(response.error || 'Failed to update task');
      }
    } catch (err) {
      setError('Failed to update task');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Toggle task completion
   */
  const toggleTaskCompletion = async (taskId: string): Promise<void> => {
    setLoading(true);
    setError(null);

    try {
      const response = await taskApiService.toggleTaskCompletion(taskId);
      
      if (response.success && response.data) {
        setTasks(prev => 
          prev.map(task => 
            task.id === taskId ? response.data as ITask : task
          )
        );
      } else {
        setError(response.error || 'Failed to update task');
      }
    } catch (err) {
      setError('Failed to update task');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Delete a task
   */
  const deleteTask = async (taskId: string): Promise<void> => {
    if (!window.confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await taskApiService.deleteTask(taskId);
      
      if (response.success) {
        setTasks(prev => prev.filter(task => task.id !== taskId));
      } else {
        setError(response.error || 'Error al eliminar la tarea');
      }
    } catch (err) {
      setError('Error al eliminar la tarea');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Formatear fecha para mostrar
   */
  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <Container>
      <FlexRow style={{ justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 style={{ margin: 0 }}>Gestor de Tareas</h2>
        <Button 
          variant="primary" 
          onClick={openCreateModal}
          disabled={loading}
        >
          + Nueva Tarea
        </Button>
      </FlexRow>
      
      {error && <ErrorMessage>{error}</ErrorMessage>}
      
      {/* Modal para Crear Tarea */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={closeCreateModal}
        title="Crear Nueva Tarea"
      >
        <CreateTaskForm
          onSubmit={handleCreateTask}
          onCancel={closeCreateModal}
          isLoading={loading}
          error={error}
        />
      </Modal>

      {/* Lista de Tareas */}
      <div>
        <h3>Tus Tareas ({tasks.length})</h3>
        
        {loading && tasks.length === 0 && <LoadingSpinner />}
        
        {tasks.length === 0 && !loading ? (
          <Card>
            <p>¡Aún no tienes tareas. Crea tu primera tarea arriba!</p>
          </Card>
        ) : (
          tasks.map((task) => (
            <TaskItem key={task.id} completed={task.isCompleted}>
              {editingTaskId === task.id ? (
                /* Modo Edición */
                <FlexColumn>
                  <Input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    placeholder="Título de la tarea"
                    maxLength={100}
                  />
                  <TextArea
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    placeholder="Descripción de la tarea"
                    maxLength={500}
                  />
                  <FlexRow>
                    <Button
                      onClick={() => saveTaskEdit(task.id)}
                      variant="primary"
                      disabled={loading || !editTitle.trim()}
                    >
                      Guardar
                    </Button>
                    <Button onClick={cancelEdit} disabled={loading}>
                      Cancelar
                    </Button>
                  </FlexRow>
                </FlexColumn>
              ) : (
                /* Modo Visualización */
                <>
                  <TaskTitle completed={task.isCompleted}>
                    {task.title}
                  </TaskTitle>
                  
                  {task.description && (
                    <TaskDescription>{task.description}</TaskDescription>
                  )}
                  
                  <TaskMeta>
                    Creada: {formatDate(task.createdAt)}
                    {task.updatedAt !== task.createdAt && (
                      <> • Actualizada: {formatDate(task.updatedAt)}</>
                    )}
                  </TaskMeta>
                  
                  <FlexRow style={{ marginTop: '12px' }}>
                    <Button
                      onClick={() => toggleTaskCompletion(task.id)}
                      variant={task.isCompleted ? 'secondary' : 'primary'}
                      disabled={loading}
                    >
                      {task.isCompleted ? 'Marcar Incompleta' : 'Marcar Completa'}
                    </Button>
                    
                    <Button
                      onClick={() => startEditTask(task)}
                      disabled={loading}
                    >
                      Editar
                    </Button>
                    
                    <Button
                      onClick={() => deleteTask(task.id)}
                      variant="danger"
                      disabled={loading}
                    >
                      Eliminar
                    </Button>
                  </FlexRow>
                </>
              )}
            </TaskItem>
          ))
        )}
      </div>
    </Container>
  );
};

export default TaskManager;