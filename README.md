# Event Dashboard - Senior UI/UX Technical Test 🚀

¡Hola! Bienvenido al código fuente de mi prueba técnica para el **Event Dashboard**. 

Este proyecto fue estructurado demostrando no solo que el código funciona, sino cómo está orquestado bajo el capó siguiendo estándares de la industria, arquitecturas limpias y UX/UI obsesiva.

##  Características Destacadas (Plus Logrados)

Además de cumplir con el CRUD básico de eventos (Leer, Crear, Editar, Eliminar) se ha aportado el siguiente valor técnico:

1.  **Arquitectura Limpia & JSDoc**: Tipado dinámico documentado para IntelliSense y separación modular de responsabilidades.
2.  **Sistema i18n Nativo (Internacionalización)**: Creado desde cero con Context API para cambiar de Español a Inglés sin bibliotecas pesadas de terceros.
3.  **Filtrado Híbrido Dinámico (`useMemo`)**: Algoritmos de búsqueda de texto + Categorías auto-generadas combinados mediante hooks matemáticos puros (sin recargas de API).
4.  **Paginación Client-Side**: Lógica matemática pura para seccionar cientos de resultados en bloques digeribles sin estresar el servidor.
5.  **Simulación de Carga Realista (Skeleton UI)**: Patrones de diseño de carga percibida en lugar de clásicos spinners genéricos.
6.  **Validación de Formulario Fuerte (Zod + Hook Form)**: Evita renders innecesarios durante la escritura en el formulario y lanza errores custom al detectar código malicioso.
7.  **Responsive Design Fluido (Tailwind v4)**: Implementado sin Media Queries personalizadas rígidas. Todo se adapta "mobile-first".

##  Stack Tecnológico

*   **Core**: React 18 + Vite.
*   **Enrutamiento**: React Router DOM (v6).
*   **Estilos**: Tailwind CSS v4 SDK (Utility First) + Variables Root Nativas (`@theme`).
*   **Validaciones**: Zod + React Hook Form.
*   **Notificaciones UI**: Sileo (Micro-librería ligera para Toasts nativos atractivos).

## Arquitectura del Proyecto

```text
src/
├── components/          # Componentes reusables de Interfaz
│   ├── events/          # Fichas, Formularios, Listados y Skeletons de Eventos
│   └── ui/              # Componentes genéricos mudos (Modales, Navbar)
├── context/             # Estados Globales (Ej. LanguageContext i18n)
├── pages/               # Contenedores de vistas ruteables (EventDetail, EventsPage)
├── router/              # Configuración de URLs públicas y el Layout Maestro
├── schemas/             # Esquemas de Veracidad para Zod (Anti XSS)
└── App.jsx              # Application Root (Wrapper de Proveedores Globales)
```

##  Cómo correr el proyecto en local

1. Asegúrate de tener **Node.js 18+** instalado.
2. Clona este repositorio o descárgalo localmente.
3. Abre una terminal y navega hasta la raíz del proyecto.
4. Ejecuta:
   ```bash
   npm install
   npm run dev
   ```
5. Abre `http://localhost:5173` en el navegador.

---
_Cualquier duda sobre las decisiones de arquitectura las he documentado directamente en el código usando el estándar JSDoc encima de los conectores más relevantes (hooks, context, endpoints, schemas, routers)._
