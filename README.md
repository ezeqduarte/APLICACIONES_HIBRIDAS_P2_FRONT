# Blogui Gamer – Proyecto Final / Parcial Aplicaciones Híbridas I

Blogui Gamer es una aplicación web donde los usuarios pueden registrarse, iniciar sesión, crear posts sobre videojuegos, comentar publicaciones y ver perfiles públicos.  
Incluye un backend REST con Node.js + Express + MongoDB y un frontend con React + TypeScript + TailwindCSS.

---

## Tecnologías utilizadas

### Frontend
- React (Vite)
- TypeScript
- TailwindCSS
- React Router DOM
- Context API
- Heroicons

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT
- bcryptjs
- CORS
- Dotenv

---

## Instalación del proyecto

### 1. Clonar repositorio  
git clone https://github.com/tu-usuario/blogui-gamer.git  
cd blogui-gamer

---

# Backend

### 2. Instalar dependencias  
cd backend  
npm install

### 3. Crear archivo .env (en /backend)  
PORT=3000  
MONGO_URI=mongodb://localhost:27017/blogui-gamer  
JWT_SECRET=mi_super_secreto

### 4. Iniciar backend  
npm run dev

Backend disponible en:  
http://localhost:3000

---

# Frontend

### 1. Instalar dependencias  
cd frontend  
npm install

### 2. Iniciar frontend  
npm run dev

Frontend disponible en:  
http://localhost:5173

---

# Estructura de la base de datos

### User
- username: string  
- email: string  
- password: string (encriptada)

### Post
- title: string  
- content: string  
- createdBy: UserId  
- createdAt: date

### Comment
- content: string  
- postId: PostId  
- createdBy: UserId  
- createdAt: date

Relaciones:
- Un usuario puede tener varios posts  
- Un usuario puede tener varios comentarios  
- Un post puede tener muchos comentarios  

---

# Endpoints principales

## Autenticación  
POST /api/auth/register  
POST /api/auth/login  
GET /api/auth/profile  

## Posts  
GET /api/posts  
GET /api/posts/:id  
POST /api/posts  
PUT /api/posts/:id  
DELETE /api/posts/:id  

## Comentarios  
GET /api/comments/:postId  
POST /api/comments  
DELETE /api/comments/:id  

## Usuarios  
GET /api/user/:id  

---

# Documentación HTML

El backend sirve una página de documentación en:  
http://localhost:3000

Incluye:  
- Introducción  
- Modelo de datos  
- Endpoints  
- Ejemplos de JSON  
- Enlaces directos para probar rutas  

---

# Funcionalidades del frontend

- Registro e inicio de sesión  
- Persistencia de sesión (LocalStorage)  
- Listado de posts (público)  
- Crear/editar/eliminar posts propios  
- Ver detalle de un post  
- Comentar posts  
- Eliminar comentarios propios  
- Perfiles públicos con:  
  - Datos del usuario  
  - Cantidad de posts  
  - Últimos posts  
  - Comentarios realizados  
- Rutas protegidas por autenticación  

---

# Autor

**Ezequiel Duarte**  
Comisión A-1331  
Aplicaciones Híbridas I  
Profesor: Jonathan Cruz  

Contacto:  
ezequiel.duarte.work@gmail.com  
https://ezequiel-duarte.vercel.app  
https://linkedin.com/in/ezeqduarte  

---

# Blogui Gamer  
Proyecto académico desarrollado con fines educativos.
