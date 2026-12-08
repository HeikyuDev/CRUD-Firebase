# Firebase CRUD - Gestión de Tareas

## 🎓 Alumnos

- Caruk, María
- Donda, Melisa
- Pedernera Theisen, Nahuel Thomas
- Pergher, Lucas Maurice

## ¿Qué es Firebase?

Firebase es una plataforma de desarrollo de aplicaciones de Google que ofrece servicios backend listos para usar, entre ellos:

- **Authentication**: autenticación de usuarios (email/contraseña, Google, etc.).
- **Firestore**: base de datos NoSQL en tiempo real.
- Hosting, Cloud Functions, Storage, etc.

En este proyecto se usan **Firebase Authentication** y **Cloud Firestore**.

## De qué trata el programa

Es una aplicación de lista de tareas (CRUD) construida con React, Vite y TypeScript. Permite a un usuario:

1. Registrarse e iniciar sesión con email y contraseña.
2. Crear tareas.
3. Ver sus tareas en tiempo real.
4. Editar el título de una tarea.
5. Marcar tareas como completadas.
6. Eliminar tareas.

Cada tarea pertenece al usuario autenticado (`/users/{uid}/tasks/{taskId}`), por lo que un usuario solo puede ver y editar sus propias tareas.

## Tecnologías

- React 19 + TypeScript
- Vite
- Firebase SDK (v13): Authentication + Firestore

## Paso a paso: cómo iniciarlo

### 1. Crear el proyecto en Firebase

1. Ve a [Firebase Console](https://console.firebase.google.com/).
2. Inicia sesión con tu cuenta de Google.
3. Clic en **Agregar proyecto** y sigue los pasos.
4. Entra al proyecto creado.

### 2. Registrar una aplicación web

1. En la consola de Firebase, clic en el ícono **</>** (web) para registrar una app.
2. Dale un nombre (por ejemplo `crud-firebase-web`) y registra la app.
3. Copia el objeto `firebaseConfig` que se muestra (contiene `apiKey`, `authDomain`, `projectId`, etc.).

### 3. Habilitar Authentication

1. En el menú izquierdo, ve a **Build > Authentication**.
2. Clic en **Comenzar**.
3. En la pestaña **Métodos de inicio de sesión**, habilita **Correo electrónico/contraseña**.
4. Guarda los cambios.

### 4. Crear la base de datos Firestore

1. Ve a **Build > Firestore Database**.
2. Clic en **Crear base de datos**.
3. Elige **Modo de prueba** (para desarrollo) o modo producción y luego aplica las reglas de este repo.
4. Selecciona una ubicación cercana a tu región y habilita.

### 5. Configurar las reglas de Firestore

En la consola de Firestore, ve a la pestaña **Reglas** y pega el contenido de `firestore.rules`:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/tasks/{taskId} {
      function isOwner() {
        return request.auth != null && request.auth.uid == userId;
      }
      function validTask() {
        let d = request.resource.data;
        return d.title is string && d.title.size() > 0 && d.title.size() <= 200
          && d.done is bool;
      }
      allow read, delete: if isOwner();
      allow create, update: if isOwner() && validTask();
    }
  }
}
```

Publica las reglas.

### 6. Instalar dependencias y configurar variables de entorno

Clona el repositorio:

```bash
git clone https://github.com/HeikyuDev/CRUD-Firebase.git
cd CRUD-Firebase
```

Instala dependencias:

```bash
npm install
```

Copia el archivo de ejemplo de variables de entorno:

```bash
copy .env.example .env
```

En Windows (PowerShell):

```powershell
Copy-Item .env.example .env
```

Edita `.env` y rellena con los valores de tu `firebaseConfig` de Firebase:

```
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=tu_proyecto_id
VITE_FIREBASE_STORAGE_BUCKET=tu_proyecto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=tu_remitente_id
VITE_FIREBASE_APP_ID=tu_app_id
```

> **Importante:** Nunca subas el archivo `.env` a GitHub. Está incluido en `.gitignore`.

### 7. Ejecutar la aplicación

Modo desarrollo:

```bash
npm run dev
```

Abre la URL que muestra Vite (por defecto `http://localhost:5173`).

Build de producción:

```bash
npm run build
```

Previsualizar el build:

```bash
npm run preview
```

## Estructura del proyecto

```
src/
  firebase.ts         # Inicialización de Firebase (app, auth, db)
  main.tsx            # Punto de entrada
  App.tsx             # Componente principal (ruta según autenticación)
  components/
    AuthForm.tsx      # Formulario de registro e inicio de sesión
    TaskList.tsx      # Lista de tareas (CRUD en tiempo real)
  hooks/
    useAuth.ts        # Hook que escucha el estado de autenticación
  services/
    auth.ts           # signUp, signIn, signOut
    tasks.ts          # createTask, subscribeToTasks, updateTask, deleteTask
```

## Scripts disponibles

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Inicia servidor de desarrollo con Vite |
| `npm run build` | Compila TypeScript y genera build de producción |
| `npm run preview` | Previsualiza el build de producción localmente |

## Solución al error al subir a GitHub

Al ejecutar:

```bash
git push -u origin master
```

apareció:

```
error: src refspec master does not match any
error: failed to push some refs to '...'
```

**Causa:** ejecutaste `git init` pero nunca hiciste un `git commit`, por lo que no existe ninguna rama (`master` ni `main`) en tu repositorio local.

**Solución:**

```bash
git add .
git commit -m "feat: initial commit - CRUD de Firebase"
git branch -M main
git remote add origin https://github.com/HeikyuDev/CRUD-Firebase.git
git push -u origin main
```

Notas:
- GitHub usa por defecto la rama `main` (no `master`), por eso se renombra la rama con `git branch -M main`.
- Si ya ejecutaste `git remote add origin` antes, no hace falta repetirlo.

## Licencia

Proyecto educativo.