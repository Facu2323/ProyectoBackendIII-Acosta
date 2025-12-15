# Proyecto Backend III - Entrega Final

API desarrollada en Node.js con Express y MongoDB para la entrega final.  
El proyecto incluye mocks, tests funcionales, documentación con Swagger y preparación para Docker.

---

## 🚀 Tecnologías utilizadas

- Node.js
- Express
- MongoDB + Mongoose
- Jest + Supertest
- Faker (@faker-js/faker)
- Swagger (OpenAPI)
- Docker

---

## 📦 Instalación y ejecución local

### 1️⃣ Clonar el repositorio

git clone <URL_DEL_REPOSITORIO>
cd backend-iii-proyecto-final


Instalar dependencias
npm install

Ejecutar el servidor
npm start

Servidor disponible en:
http://localhost:8080


🧪 Tests funcionales
El proyecto cuenta con tests funcionales completos para el router de adopciones (adoption.router.js).

Para ejecutarlos:
npm test

Los tests cubren:
Obtener todas las adopciones
Crear una adopción correctamente
Validación de errores (datos incompletos)

📚 Documentación con Swagger
La documentación del módulo Users está disponible en:
http://localhost:8080/api/docs

Incluye los siguientes endpoints:
GET /api/users

GET /api/users/{uid}

POST /api/users

🐳 Docker
El proyecto cuenta con un Dockerfile para generar la imagen del proyecto.

Construcción de la imagen
docker build -t backend-iii-proyecto-final .

Ejecución del contenedor
docker run -p 8080:8080 backend-iii-proyecto-final

🔗 DockerHub
👉 Link a la imagen en DockerHub
(se añadirá una vez subida la imagen)
https://hub.docker.com/r/<USUARIO>/backend-iii-proyecto-final


