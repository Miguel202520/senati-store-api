# SENATI Store API
 
API REST para gestión de tienda online (productos, categorías y usuarios).
 
## Tecnologías
 
- Node.js + Express
- MongoDB + Mongoose
- JWT + Bcryptjs
- REST API
- Docker + Docker Compose
## Instalación
 
```bash
npm install
npm run dev
```
 
## Variables de entorno (.env)
 
```text
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/senati_store
JWT_SECRET=tu_clave_secreta_aqui
```
 
## Endpoints
 
### Productos (`/api/products`)
 
| Método | Endpoint          | Descripción         | Acceso  |
|--------|-------------------|---------------------|---------|
| GET    | /api/products     | Listar productos    | Público |
| GET    | /api/products/:id | Obtener producto    | Público |
| POST   | /api/products     | Crear producto      | Admin   |
| PUT    | /api/products/:id | Actualizar producto | Admin   |
| DELETE | /api/products/:id | Eliminar producto   | Admin   |
 
### Categorías (`/api/categories`)
 
| Método | Endpoint        | Descripción       | Acceso  |
|--------|-----------------|-------------------|---------|
| GET    | /api/categories | Listar categorías | Público |
 
### Usuarios (`/api/users`)
 
| Método | Endpoint            | Descripción       | Acceso  |
|--------|---------------------|-------------------|---------|
| GET    | /api/users          | Listar usuarios   | Público |
| POST   | /api/users/register | Registrar usuario | Público |
| POST   | /api/users/login    | Iniciar sesión    | Público |

## CÓMO EJECUTAR EL PROYECTO
 
```bash
# 1. Entrar a la carpeta del proyecto
cd senati-store-api
 
# 2. Instalar dependencias
npm install
 
# 3. Crear archivo .env (copiar el ejemplo de arriba)
 
# 4. Asegurar que MongoDB está corriendo
# Windows: net start MongoDB
# Linux: sudo systemctl start mongod
 
# 5. Ejecutar en modo desarrollo
npm run dev
 
# 6. Ver servidor corriendo
# Deberías ver:
# ✅ Conectado a MongoDB
# 🚀 Servidor corriendo en http://localhost:3000
```