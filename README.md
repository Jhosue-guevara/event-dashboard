# Event Dashboard - Prueba Técnica

Video de explicación: https://youtu.be/zhyI80STHN8

---

## Qué hace el proyecto

Dashboard para gestionar eventos. Permite crear, editar, eliminar y listar eventos consumiendo una API REST. Incluye búsqueda, filtro por categorías, paginación y cambio de idioma (español / inglés).

## Stack

- React 18 + Vite
- React Router DOM v6
- Tailwind CSS v4
- Zod + React Hook Form
- Axios + MockAPI

## Estructura del proyecto

```
src/
├── components/     # Componentes de UI reutilizables
│   ├── events/     # Tarjeta, formulario, lista y skeletons de eventos
│   └── ui/         # Componentes genéricos (modal, navbar)
├── context/        # Estado global con Context API (idioma)
├── hooks/          # Lógica de negocio separada de los componentes
├── pages/          # Páginas enrutables (lista, detalle, formulario)
├── router/         # Configuración de rutas y layout principal
├── schemas/        # Validaciones con Zod
├── services/       # Llamadas a la API con Axios
└── App.jsx         # Punto de entrada, proveedores globales
```

## Cómo correrlo

1. Clona el repositorio
2. Copia `.env.example` como `.env` y pon la URL de tu MockAPI
3. Instala dependencias e inicia el servidor:

```bash
npm install
npm run dev
```

4. Abre `http://localhost:5173`
