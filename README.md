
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

- React
- TypeScript
- Vite
- Tailwind CSS
- Axios
- React Router

### Backend

- Node.js
- TypeScript
- Express
- Prisma ORM
- PostgreSQL
- JWT
- bcrypt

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

- Node.js y npm.
- Git.
- Backend configurado, si se utilizan funciones
  que requieren comunicación con el servidor.

### Clonar el repositorio

```bash
git clone https://github.com/josue-j-fernandez/Funeraria_frontend.git
cd Funeraria_frontend
```

### Instalar dependencias

```bash
npm install
```

### Ejecutar el frontend

```bash
npm run dev
```

Acceder a la dirección indicada por Vite, normalmente:

http://localhost:5173
Para probar inicio usar--- Usuario:admin -----Contraseña:1234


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
