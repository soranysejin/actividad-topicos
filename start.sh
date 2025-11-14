#!/bin/bash

# Script para ejecutar tanto el backend como el frontend en desarrollo

echo "🚀 Iniciando Task Management Application..."
echo "📝 Backend: Express.js + TypeScript"
echo "🎨 Frontend: React + TypeScript"
echo ""

# Verificar que Node.js esté instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js no está instalado. Por favor instala Node.js v16 o superior."
    exit 1
fi

# Verificar que npm esté instalado
if ! command -v npm &> /dev/null; then
    echo "❌ npm no está instalado."
    exit 1
fi

echo "✅ Node.js $(node --version) encontrado"
echo "✅ npm $(npm --version) encontrado"
echo ""

# Función para verificar si las dependencias están instaladas
check_dependencies() {
    local dir=$1
    local name=$2
    
    if [ ! -d "$dir/node_modules" ]; then
        echo "📦 Instalando dependencias para $name..."
        cd "$dir" && npm install
        if [ $? -ne 0 ]; then
            echo "❌ Error instalando dependencias para $name"
            exit 1
        fi
        cd ..
    else
        echo "✅ Dependencias de $name ya instaladas"
    fi
}

# Verificar dependencias del backend
check_dependencies "backend" "Backend"

# Verificar dependencias del frontend
check_dependencies "frontend" "Frontend"

echo ""
echo "🔧 Configurando variables de entorno..."

# Crear archivo .env para el backend si no existe
if [ ! -f "backend/.env" ]; then
    cp "backend/.env.example" "backend/.env"
    echo "✅ Archivo .env creado para el backend"
else
    echo "✅ Archivo .env del backend ya existe"
fi

echo ""
echo "🚀 Iniciando servidores..."

# Función para manejar la interrupción
cleanup() {
    echo ""
    echo "🛑 Deteniendo servidores..."
    kill $(jobs -p) 2>/dev/null
    exit 0
}

# Capturar señales de interrupción
trap cleanup SIGINT SIGTERM

# Iniciar backend en segundo plano
echo "🟢 Iniciando Backend en puerto 3000..."
cd backend && npm run dev &
BACKEND_PID=$!

# Esperar un poco para que el backend inicie
sleep 3

# Iniciar frontend en segundo plano
echo "🔵 Iniciando Frontend en puerto 3001..."
cd ../frontend && PORT=3001 npm start &
FRONTEND_PID=$!

echo ""
echo "✅ Aplicaciones iniciadas:"
echo "   📡 Backend API: http://localhost:3000"
echo "   🌐 Frontend:    http://localhost:3001"
echo ""
echo "📋 Endpoints disponibles:"
echo "   GET  /api/health                - Health check"
echo "   POST /api/users/register        - Registro de usuario"
echo "   POST /api/users/login          - Inicio de sesión"
echo "   GET  /api/tasks                - Obtener tareas"
echo "   POST /api/tasks                - Crear tarea"
echo "   PUT  /api/tasks/:id            - Actualizar tarea"
echo "   DELETE /api/tasks/:id          - Eliminar tarea"
echo ""
echo "🔧 Para probar la API manualmente:"
echo "   curl http://localhost:3000/api/health"
echo ""
echo "Presiona Ctrl+C para detener ambos servidores"

# Esperar a que ambos procesos terminen
wait