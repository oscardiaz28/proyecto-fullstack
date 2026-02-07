# Proyecto Fullstack - Angular + Node.js + Prisma

- **Frontend**: Angular
- **Backend**: Node.js + TypeScript
- **ORM**: Prisma
- **Base de datos**: MySQL


## Requisitos previos

- Node.js >= 18
- npm o pnpm
- Angular CLI (`npm install -g @angular/cli`)


## Backend (Node.js + Prisma)

### Ubicacion

- /backend

## ⚙️ Instalación y configuración

#### 1. Instalar dependencias

``` 
cd backend
npm install
```

#### 2. Configura tus variables de entorno en un archivo .env

- DATABASE_URL=mysql://user:password@localhost:3306/polizas
- PORT=3000
- DATABASE_HOST=localhost
- DATABASE_USER=
- DATABASE_PASSWORD=
- DATABASE_NAME=polizas


#### 3. Aplicar las migraciones en la base de datos (creacion de tablas en la bd)
``` 
npx prisma migrate deploy
```

#### 4. Generar el Prisma Client

``` 
npx prisma generate
``` 


#### 5. Levantar el servidor

``` 
npm run dev
``` 

#### 6. El backend se ejecuta en 

``` 
http://localhost:3000
``` 


## Frontend (Angular)

### Ubicacion

- /frontend


## ⚙️ Instalación y configuración

#### 1. Instalar dependencias

``` 
cd frontend
npm install
```

#### 2. Ejecutar frontend

``` 
ng serve
```


#### 3. La aplicación estará disponible en:
``` 
http://localhost:4200
```


