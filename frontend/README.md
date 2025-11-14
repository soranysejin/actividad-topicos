# Task Management Frontend

Aplicación React con TypeScript para gestión de tareas, construida con arquitectura limpia y componentes reutilizables.

## Características

- ✅ React 18 con TypeScript
- ✅ Arquitectura limpia y componentes reutilizables
- ✅ Context API para manejo de estado
- ✅ Styled Components para estilos
- ✅ React Router para navegación
- ✅ Autenticación JWT
- ✅ Responsive design

## Scripts Disponibles

- `npm start` - Ejecuta la aplicación en modo desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm test` - Ejecuta las pruebas
- `npm run eject` - Expone configuración de Webpack

## Estructura del Proyecto

```
src/
├── components/            # Componentes reutilizables
│   ├── StyledComponents.ts
│   ├── Login.tsx
│   ├── Register.tsx
│   ├── TaskManager.tsx
│   └── Navbar.tsx
├── pages/                # Páginas de la aplicación
│   ├── AuthPage.tsx
│   └── Dashboard.tsx
├── services/             # Servicios para API
│   ├── UserApiService.ts
│   └── TaskApiService.ts
├── context/              # Context para estado global
│   └── AuthContext.tsx
├── types/                # Definiciones de tipos
│   ├── User.ts
│   └── Task.ts
├── hooks/                # Custom hooks
├── utils/                # Utilidades
├── App.tsx              # Componente principal
└── index.tsx            # Punto de entrada
```

## Configuración de API

Por defecto, la aplicación se conecta a `http://localhost:3000/api`. 

Para cambiar la URL base de la API, modifica los servicios en `src/services/`.

## Instalación

```bash
npm install
npm start
```

La aplicación estará disponible en http://localhost:3000 (o puerto alternativo si 3000 está ocupado).

## Funcionalidades

### Autenticación
- Registro de usuarios
- Inicio de sesión
- Protección de rutas
- Logout

### Gestión de Tareas
- Crear nuevas tareas
- Visualizar lista de tareas
- Editar tareas existentes
- Marcar tareas como completadas
- Eliminar tareas
- Filtrado y organización

### UI/UX
- Diseño responsive
- Estados de carga
- Manejo de errores
- Validación de formularios
- Feedback visual
