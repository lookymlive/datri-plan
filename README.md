# DATRI Rugby Plan

## 🏉 Descripción

DATRI Rugby Plan es una aplicación web moderna desarrollada para gestionar y visualizar el plan estratégico de DATRI, una marca premium de indumentaria de rugby en Rosario, Argentina. Esta aplicación está construida con las últimas tecnologías web y ofrece una interfaz intuitiva y profesional.

## ✨ Características

- Visualización del plan estratégico
- Interfaz responsiva y moderna
- Diseño optimizado para impresión
- Soporte para múltiples dispositivos
- Componentes UI personalizados
- Integración con Lucide Icons

## 🛠️ Tecnologías Utilizadas

- React 19
- TypeScript
- Vite
- ESLint
- TailwindCSS
- Lucide React

## 📋 Requisitos Previos

- Node.js (versión 18 o superior)
- npm o yarn

## 🚀 Instalación

1. Clonar el repositorio:

```bash
git clone [url-del-repositorio]
cd datri-plan
```

1. Instalar dependencias:

```bash
npm install
# o
yarn
```

1. Iniciar el servidor de desarrollo:

```bash
npm run dev
# o
yarn dev
```

## 🔧 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run lint` - Ejecuta el linter para verificar el código
- `npm run preview` - Previsualiza la versión de producción

## 📁 Estructura del Proyecto

```plaintext
datri-plan/
├── src/
│   ├── assets/      # Recursos estáticos
│   ├── components/  # Componentes React
│   ├── App.tsx      # Componente principal
│   └── main.tsx     # Punto de entrada
├── public/          # Archivos públicos
└── ...             # Archivos de configuración
```

## 🤝 Contribución

Las contribuciones son bienvenidas. Por favor, asegúrate de actualizar las pruebas según corresponda.

## 📝 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo LICENSE.md para más detalles.

## 👥 Equipo

- DATRI Team
- Desarrolladores y Colaboradores

## 📞 Contacto

- Website: [sitio-web-datri]
- Email: [contacto@datri.com]
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
\n<!-- incremental commit 2 -->
\n<!-- incremental commit 3 -->
\n<!-- incremental commit 4 -->
\n<!-- incremental commit 5 -->
\n<!-- incremental commit 6 -->
\n<!-- incremental commit 7 -->
\n<!-- incremental commit 8 -->
\n<!-- incremental commit 9 -->
\n<!-- incremental commit 10 -->
\n<!-- incremental commit 11 -->
\n<!-- incremental commit 12 -->
\n<!-- incremental commit 13 -->
\n<!-- incremental commit 14 -->
\n<!-- incremental commit 15 -->
\n<!-- incremental commit 16 -->
\n<!-- incremental commit 17 -->
\n<!-- incremental commit 18 -->
\n<!-- incremental commit 19 -->
\n<!-- incremental commit 20 -->
\n<!-- incremental commit 21 -->
\n<!-- incremental commit 22 -->
\n<!-- incremental commit 23 -->
\n<!-- incremental commit 24 -->
\n<!-- incremental commit 25 -->
