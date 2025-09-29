# Vitest PostgreSQL Demo

Un proyecto de demostración que muestra cómo realizar tests de integración con PostgreSQL usando Vitest y TypeScript.

## 🚀 Características

- ✅ Tests de integración con PostgreSQL real
- ✅ TypeScript con configuración moderna (ES Modules)
- ✅ Vitest como framework de testing
- ✅ Docker Compose para base de datos de pruebas

## 📋 Requisitos previos

- Node.js (v16 o superior)
- Docker y Docker Compose
- npm o yarn

## 🛠️ Instalación

1. Clona el repositorio:
```bash
git clone <url-del-repositorio>
cd vitest-postgres-demo
```

2. Instala las dependencias:
```bash
npm install
```

3. Levanta la base de datos PostgreSQL con Docker:
```bash
docker-compose up -d
```

## 🧪 Ejecutar tests

```bash
npm test
```

O usando npx directamente:
```bash
npx vitest run
```

## 📁 Estructura del proyecto

```
├── src/
│   ├── products.ts      # Funciones de base de datos
│   └── products.spec.ts # Tests de integración
├── docker-compose.yml   # Configuración de PostgreSQL
├── package.json
├── tsconfig.json
└── README.md
```

## 🐳 Base de datos

El proyecto incluye un `docker-compose.yml` que configura:
- PostgreSQL 15
- Usuario: `testuser`
- Base de datos: `testdb`
- Puerto: `5432`

## 🔧 Tecnologías utilizadas

- **TypeScript**: Lenguaje principal
- **Vitest**: Framework de testing
- **PostgreSQL**: Base de datos
- **pg**: Driver de PostgreSQL para Node.js
- **Docker**: Containerización de la base de datos

## 📝 Notas

- Los tests crean automáticamente la tabla `products` si no existe
- Se limpian los datos antes de cada ejecución de tests
- El proyecto está configurado para usar ES Modules