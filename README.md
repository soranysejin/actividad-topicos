# Task Management Application

## Descripción

Este proyecto es una aplicación completa de gestión de tareas que demuestra la implementación de **Arquitectura Hexagonal**, **Código Limpio**, **Principios SOLID** y **Refactoring** utilizando **Express.js** para el backend y **React** para el frontend.

## Arquitectura

### Arquitectura Hexagonal (Ports & Adapters)

La aplicación sigue el patrón de Arquitectura Hexagonal, separando claramente:

#### Backend Structure:
```
backend/src/
├── domain/                 # Núcleo del dominio (Business Logic)
│   ├── entities/          # Entidades del negocio
│   │   ├── Task.ts        # Entidad Task con reglas de negocio
│   │   └── User.ts        # Entidad User con reglas de negocio
│   ├── repositories/      # Puertos (Interfaces)
│   │   ├── ITaskRepository.ts
│   │   └── IUserRepository.ts
│   └── services/          # Servicios del dominio
├── application/           # Casos de uso y servicios de aplicación
│   ├── use-cases/         # Casos de uso específicos
│   │   ├── CreateTaskUseCase.ts
│   │   ├── GetTasksUseCase.ts
│   │   ├── UpdateTaskUseCase.ts
│   │   ├── DeleteTaskUseCase.ts
│   │   ├── CreateUserUseCase.ts
│   │   └── AuthenticateUserUseCase.ts
│   └── services/          # Servicios de aplicación
│       ├── TaskService.ts
│       └── UserService.ts
└── infrastructure/        # Adaptadores externos
    ├── repositories/      # Implementaciones de repositorios
    │   ├── InMemoryTaskRepository.ts
    │   └── InMemoryUserRepository.ts
    ├── web/              # Adaptadores web (Controllers, Middleware)
    │   ├── TaskController.ts
    │   ├── UserController.ts
    │   └── middleware/
    └── config/           # Configuraciones
        └── AppConfiguration.ts
```

#### Frontend Structure:
```
frontend/src/
├── components/           # Componentes reutilizables
├── pages/               # Páginas de la aplicación
├── services/            # Servicios para comunicación con API
├── context/             # Context para manejo de estado
├── types/               # Definiciones de tipos TypeScript
├── hooks/               # Custom hooks
└── utils/               # Utilidades
```

## Principios SOLID Aplicados

### 1. Single Responsibility Principle (SRP)
- **Entidades**: Cada entidad (`Task`, `User`) tiene una sola responsabilidad
- **Controladores**: Cada controlador maneja solo operaciones de su dominio
- **Casos de Uso**: Cada caso de uso realiza una sola operación

### 2. Open/Closed Principle (OCP)
- **Repositorios**: Nuevas implementaciones pueden agregarse sin modificar código existente
- **Middleware**: Nuevo middleware puede agregarse sin cambiar controladores

### 3. Liskov Substitution Principle (LSP)
- **Implementaciones de repositorio**: `InMemoryTaskRepository` puede sustituirse por implementaciones de base de datos

### 4. Interface Segregation Principle (ISP)
- **Interfaces específicas**: `ITaskRepository`, `IUserRepository` contienen solo métodos relevantes
- **Casos de uso**: Interfaces focalizadas en operaciones específicas

### 5. Dependency Inversion Principle (DIP)
- **Inyección de dependencias**: Controladores dependen de abstracciones, no de implementaciones concretas
- **Inversión de control**: Configuración centralizada de dependencias

## Código Limpio

### Principios Aplicados:

1. **Nombres significativos**:
   ```typescript
   // ✅ Bueno
   const authenticateUserUseCase = new AuthenticateUserUseCase(userService);
   
   // ❌ Malo
   const auth = new Auth(service);
   ```

2. **Funciones pequeñas y enfocadas**:
   ```typescript
   // Cada método tiene una responsabilidad específica
   public async createTask(task: Task): Promise<Task>
   public async updateTask(task: Task): Promise<Task>
   public async deleteTask(id: string, userId: string): Promise<boolean>
   ```

3. **Comentarios explicativos**:
   ```typescript
   /**
    * Creates a new task with updated title and description.
    * Follows immutability principle - returns new instance instead of modifying current one.
    */
   public updateContent(title: string, description: string): Task
   ```

4. **Manejo consistente de errores**:
   ```typescript
   try {
     const result = await this.taskService.createTask(task);
     return { success: true, task: result.toPlainObject() };
   } catch (error) {
     return { success: false, error: error.message };
   }
   ```

## Refactoring Implementado

### Técnicas de Refactoring:

1. **Extract Method**: Separación de lógica compleja en métodos específicos
2. **Extract Class**: Creación de clases especializadas (AuthMiddleware, ValidationMiddleware)
3. **Move Method**: Movimiento de métodos a clases más apropiadas
4. **Rename Method/Variable**: Nombres más descriptivos y claros

### Ejemplos de Refactoring:

**Antes (código monolítico):**
```typescript
// Todo en un solo archivo/método
app.post('/api/tasks', (req, res) => {
  // Validación, autenticación, lógica de negocio, persistencia
});
```

**Después (separación de responsabilidades):**
```typescript
// Middleware de autenticación
this.authMiddleware.authenticate.bind(this.authMiddleware)

// Middleware de validación
this.validationMiddleware.validateCreateTask.bind(this.validationMiddleware)

// Controlador enfocado
this.createTask.bind(this)

// Caso de uso específico
this.createTaskUseCase.execute(request)
```

## Características Implementadas

### Backend:
- ✅ Autenticación JWT
- ✅ Validación de datos con Joi
- ✅ Operaciones CRUD para tareas
- ✅ Gestión de usuarios
- ✅ Middleware de autenticación y validación
- ✅ Manejo consistente de errores
- ✅ Configuración centralizada

### Frontend:
- ✅ React con TypeScript
- ✅ Context API para manejo de estado
- ✅ Routing protegido
- ✅ Componentes reutilizables
- ✅ Styled Components para styling
- ✅ Formularios con validación
- ✅ Manejo de estados de carga y error

## Instalación y Uso

### Prerrequisitos:
- Node.js 16+
- npm o yarn

### Backend:
```bash
cd backend
npm install
npm run dev    # Desarrollo
npm run build  # Producción
npm start      # Ejecutar versión construida
```

### Frontend:
```bash
cd frontend
npm install
npm start      # Desarrollo
npm run build  # Producción
```

### URLs:
- Backend: http://localhost:3000
- Frontend: http://localhost:3000 (React dev server puerto 3001 si hay conflicto)

## API Endpoints

### Autenticación:
- `POST /api/users/register` - Registro de usuario
- `POST /api/users/login` - Inicio de sesión

### Tareas:
- `GET /api/tasks` - Obtener todas las tareas del usuario
- `POST /api/tasks` - Crear nueva tarea
- `PUT /api/tasks/:id` - Actualizar tarea
- `DELETE /api/tasks/:id` - Eliminar tarea

### Health Check:
- `GET /api/health` - Estado del servidor

## Testing

```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test
```

## Tecnologías Utilizadas

### Backend:
- **Express.js** - Framework web
- **TypeScript** - Tipado estático
- **bcrypt** - Hash de contraseñas
- **jsonwebtoken** - Autenticación JWT
- **Joi** - Validación de datos
- **ESLint** + **Prettier** - Calidad de código

### Frontend:
- **React 18** - Biblioteca UI
- **TypeScript** - Tipado estático
- **React Router** - Routing
- **Styled Components** - CSS-in-JS
- **Axios** - Cliente HTTP
- **Context API** - Manejo de estado

## Principios de Clean Architecture

1. **Independencia de frameworks**: La lógica de negocio no depende de Express o React
2. **Testeable**: Cada capa puede probarse independientemente
3. **Independencia de UI**: La lógica no depende de la interfaz
4. **Independencia de base de datos**: Uso de repositorios abstractos
5. **Independencia de agentes externos**: APIs externas son abstraídas

## Estructura de Commits

El proyecto sigue convenciones de commits semánticos:
- `feat:` - Nueva característica
- `fix:` - Corrección de error
- `refactor:` - Refactorización sin cambios funcionales
- `docs:` - Documentación
- `test:` - Pruebas

## Contribución

1. Fork del repositorio
2. Crear rama feature: `git checkout -b feature/nueva-funcionalidad`
3. Commit con mensaje descriptivo: `git commit -m 'feat: agregar nueva funcionalidad'`
4. Push a la rama: `git push origin feature/nueva-funcionalidad`
5. Crear Pull Request

## Licencia

MIT License - ver archivo LICENSE para detalles.