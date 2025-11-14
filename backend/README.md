# Task Management Backend

API REST para la gestión de tareas construida con Express.js y TypeScript siguiendo Arquitectura Hexagonal.

## Características

- ✅ Arquitectura Hexagonal (Ports & Adapters)
- ✅ Principios SOLID
- ✅ Código Limpio
- ✅ Autenticación JWT
- ✅ Validación de datos
- ✅ TypeScript
- ✅ ESLint y Prettier

## Scripts Disponibles

- `npm run dev` - Ejecuta el servidor en modo desarrollo
- `npm run build` - Construye la aplicación
- `npm start` - Ejecuta la aplicación construida
- `npm run lint` - Ejecuta ESLint
- `npm run format` - Formatea el código con Prettier
- `npm test` - Ejecuta las pruebas

## API Endpoints

### Usuarios
- `POST /api/users/register` - Registrar usuario
- `POST /api/users/login` - Iniciar sesión

### Tareas (requieren autenticación)
- `GET /api/tasks` - Obtener tareas del usuario
- `POST /api/tasks` - Crear nueva tarea
- `PUT /api/tasks/:id` - Actualizar tarea
- `DELETE /api/tasks/:id` - Eliminar tarea

### Health Check
- `GET /api/health` - Estado del servidor

## Variables de Entorno

Crear archivo `.env` con:

```
PORT=3000
JWT_SECRET=your-super-secret-jwt-key
NODE_ENV=development
```

## Estructura del Proyecto

```
src/
├── domain/                 # Lógica de negocio
│   ├── entities/          # Entidades del dominio
│   ├── repositories/      # Interfaces de repositorios
│   └── services/          # Servicios del dominio
├── application/           # Casos de uso
│   ├── use-cases/         # Casos de uso específicos
│   └── services/          # Servicios de aplicación
├── infrastructure/        # Adaptadores
│   ├── repositories/      # Implementaciones concretas
│   ├── web/              # Controladores y middleware
│   └── config/           # Configuraciones
└── index.ts               # Punto de entrada
```

## Instalación

```bash
npm install
npm run dev
```

El servidor estará disponible en http://localhost:3000