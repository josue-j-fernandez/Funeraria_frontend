
# Sistema web de gestión - Funeraria San Martín

## Información del proyecto

- **Autor:** Josué Omar Jiménez Fernández
- **Universidad:** Universidad Salesiana de Bolivia
- **Carrera:** Ingeniería de Sistemas
- **Modalidad:** Proyecto de Grado
- **Docente guía:** Ing. Freddy Cosme Garnica Carrasco
- **Caso de estudio:** Funeraria San Martín
- **Ubicación:** Miraflores, La Paz, Bolivia
- **Estado:** Prototipo preliminar en desarrollo

## Descripción

Aplicación web orientada a la gestión administrativa,
operativa y económica de los servicios de inhumación
y cremación de la empresa funeraria San Martín,
incorporando reportes e indicadores de apoyo a la
toma de decisiones gerenciales.

## Planteamiento del problema

Actualmente, la empresa utiliza contratos físicos,
hojas de cálculo y aplicaciones de mensajería para
administrar la información y coordinar sus servicios.

Esta situación dificulta la recuperación de contratos,
el seguimiento operativo y la consulta de información
administrativa y económica consolidada.

## Objetivo general

Implementar un sistema web para mejorar la gestión
administrativa, operativa y económica de los servicios
de inhumación y cremación, mediante la centralización
de información y la generación de reportes e indicadores
que apoyen a la toma de decisiones gerenciales en la
casa matriz de la empresa funeraria San Martín.

## Beneficiarios

### Directos

- Propietario.
- Administrador.
- Trabajadores operativos.

### Indirectos

- Familias que contratan los servicios funerarios.

## Idea preliminar de solución

Se propone desarrollar un sistema web que integre
la información administrativa, operativa y económica
de los servicios funerarios en una plataforma
centralizada, accesible mediante internet para
los usuarios autorizados.

## Componentes principales previstos

### 1. Gestión administrativa

Registro, organización y consulta de clientes,
contratos y servicios funerarios.

### 2. Seguimiento y control operativo

Registro y consulta del estado de los servicios:

- Pendiente.
- En proceso.
- Finalizado.

### 3. Gestión económica

Registro de precios de venta, costos operativos
y cálculo de márgenes económicos.

### 4. Reportes e indicadores gerenciales

Consulta de información consolidada, comparación
de períodos y análisis de resultados económicos.

### Componente transversal

Autenticación y control de acceso mediante roles
y permisos diferenciados.

## Arquitectura prevista

El sistema utiliza una arquitectura cliente-servidor
mediante una API REST.

    Usuario
       |
    Frontend: React + TypeScript
       |
    API REST: Node.js + Express
       |
    Base de datos: PostgreSQL

## Tecnologías

### Frontend

| Tecnología | Versión | Finalidad |
|---|---|---|
| React | 19.3.1 | Desarrollo de interfaces |
| React DOM | 19.3.1 | Renderizado de componentes |
| TypeScript | 5.9.3 | Desarrollo con tipado estático |
| Vite | 8.4.1 | Desarrollo y compilación |
| Vite React Plugin | 6.3.1 | Integración de React con Vite |
| Tailwind CSS | 4.3.5 | Estilos y diseño de interfaces |
| React Router DOM | 7.18.7 | Navegación y gestión de rutas |
| Axios | 1.22.0 | Comunicación con la API REST |
| Lucide React | 1.88.0 | Iconografía |
| ESLint | 10.16.0 | Análisis estático de código |
| TypeScript ESLint | 8.74.0 | Reglas de análisis para TypeScript |

### Backend

- Node.js 22.19.0.
- TypeScript 5.9.3.
- Express 5.3.0.
- Prisma ORM 7.10.1.
- PostgreSQL 18.6.
- JWT para autenticación.
- bcrypt para el procesamiento seguro de contraseñas.

### Entorno de desarrollo

- Node.js 22.19.0.
- npm 10.9.3.
- Git para el control de versiones.
- GitHub para el almacenamiento de los repositorios.

## Escenario de uso previsto

### Registro y seguimiento de un servicio funerario

**Actor:** Administrador.

**Entradas:**

- Datos ficticios del contratante.
- Datos ficticios del fallecido.
- Tipo de servicio funerario.
- Precio del servicio.
- Estado inicial.

**Funcionamiento previsto:**

1. El administrador accede al sistema.
2. Ingresa al módulo de servicios funerarios.
3. Registra la información del servicio.
4. Consulta el servicio registrado.
5. Actualiza su estado operativo.

**Resultado esperado:**

El servicio queda registrado y disponible para su
consulta y seguimiento por los usuarios autorizados.

## Resultados esperados

- Centralización de la información.
- Mayor facilidad para recuperar contratos.
- Disponibilidad de estados de servicios.
- Organización de precios y costos operativos.
- Generación de reportes e indicadores gerenciales.

## Criterios de evaluación futura

La evaluación del sistema considerará:

- Cumplimiento de requerimientos funcionales.
- Tiempo de recuperación de información.
- Integridad de los registros.
- Exactitud de los cálculos económicos.
- Disponibilidad de reportes.
- Facilidad de uso.
- Seguridad y control de acceso.

Se tomarán como referencia los criterios pertinentes
de calidad establecidos en ISO/IEC 25010:2023.

## Limitaciones

- El sistema estará destinado a la casa matriz.
- No contempla facturación electrónica.
- No automatiza trámites de instituciones externas.
- No contempla integración con sistemas externos.
- Su funcionamiento mediante internet dependerá
  de las condiciones de conectividad disponibles.

## Instalación y ejecución

### Requisitos

- Node.js 22.19.0.
- npm 10.9.3.
- Git.
- Backend del sistema configurado y en ejecución.
- PostgreSQL configurado desde el repositorio del backend.

### 1. Clonar el repositorio

```bash
git clone -b actualizacion https://github.com/josue-j-fernandez/Funeraria_frontend.git
cd Funeraria_frontend
```

La rama `actualizacion` contiene la versión modernizada del proyecto.

### 2. Instalar dependencias

```bash
npm ci
```

Este comando permite reproducir las versiones de las
dependencias registradas en `package-lock.json`.

### 3. Configurar las variables de entorno

En Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

En Linux o macOS:

```bash
cp .env.example .env
```

El archivo `.env` debe contener la dirección base
de la API REST del backend:

```dotenv
VITE_API_URL=http://localhost:5000
```

El archivo `.env` se encuentra excluido del control
de versiones mediante `.gitignore`.

Las variables con prefijo `VITE_` son accesibles
desde la aplicación cliente, por lo que no deben
contener contraseñas, secretos JWT ni credenciales
de bases de datos.

### 4. Ejecutar el backend

Configurar e iniciar el backend siguiendo las
instrucciones de su repositorio correspondiente.

Dirección local prevista:

http://localhost:5000

### 5. Ejecutar el frontend

```bash
npm run dev
```

Acceder a la dirección indicada por Vite:

http://localhost:5173

Para realizar pruebas de autenticación se deberán
utilizar las cuentas de demostración configuradas
localmente en el backend.

### 6. Comandos disponibles

| Comando | Descripción |
|---|---|
| `npm ci` | Instalación reproducible de dependencias |
| `npm run dev` | Iniciar el servidor de desarrollo |
| `npm run lint` | Ejecutar el análisis estático de código |
| `npm run build` | Validar TypeScript y compilar la aplicación |
| `npm run preview` | Visualizar localmente la aplicación compilada |
| `npm audit` | Auditar las dependencias instaladas |
| `npm audit --omit=dev` | Auditar las dependencias de producción |

### 7. Comprobar la versión compilada

```bash
npm run build
npm run preview -- --port 5173 --strictPort
```

La aplicación compilada estará disponible en:

http://localhost:5173

Se utiliza el puerto 5173 para conservar la
compatibilidad con la configuración CORS del backend.

### 8. Control de versiones

| Rama | Finalidad |
|---|---|
| `main` | Conservación del proyecto original |
| `actualizacion` | Versión modernizada y base de desarrollo |
| `modernizacion-frontend` | Historial de la modernización tecnológica |
## Repositorio complementario

Backend del sistema:

https://github.com/josue-j-fernandez/Funeraria_backend

## Consideraciones del prototipo


El presente repositorio corresponde a una etapa
preliminar del Proyecto de Grado. Las funcionalidades
descritas representan el alcance previsto y serán
desarrolladas y evaluadas progresivamente.

Para las demostraciones se utilizarán datos ficticios,
evitando publicar información personal, institucional
confidencial o credenciales de acceso.



```
