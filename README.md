# Express Production Demo

Proyecto de prueba sencillo para pipeline de Jenkins.

## Estructura del Proyecto

```
.
├── src/
│   ├── index.js          # Aplicación Express principal
│   └── index.test.js     # Tests de la aplicación
├── package.json          # Dependencias y scripts
├── ecosystem.config.js   # Configuración PM2
└── README.md
```

## Instalación

```bash
npm install
```

## Uso

### Desarrollo

```bash
npm start
```

La aplicación estará disponible en `http://localhost:3000`

### Tests

```bash
npm test
```

## Endpoints

- `GET /` - Mensaje de bienvenida
- `GET /health` - Estado de salud de la aplicación
- `GET /api/info` - Información de la aplicación

## Pipeline Jenkins

Este proyecto está configurado para funcionar con el pipeline de Jenkins que:

1. Hace checkout del código
2. Instala dependencias (`npm ci || npm install`)
3. Ejecuta tests (`npm test`)
4. Crea un paquete tar.gz con `src`, `package.json` y `ecosystem.config.js`
5. Despliega usando SSH y PM2

## Requisitos

- Node.js >= 14.0.0
- PM2 (en el servidor de producción)
- Credenciales SSH configuradas en Jenkins (`local-ssh`)

