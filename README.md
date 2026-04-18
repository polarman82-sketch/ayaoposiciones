# AYA Oposiciones

Aplicación móvil (PWA) para la academia de oposiciones **AYA Oposiciones**.

## Características

- **Autenticación**: Login con usuario y contraseña (preparado para backend real)
- **Temas**: Material de estudio completo organizado por categorías
- **Podcasts**: Episodios de audio para aprender escuchando
- **Resúmenes**: Ideas clave y esquemas de cada tema
- **Cuestionarios interactivos**: Tests con corrección inmediata, explicaciones y resultados
- **Diseño mobile-first**: Interfaz optimizada para dispositivos móviles
- **PWA**: Instalable como app nativa en el teléfono

## Stack Tecnológico

- **Next.js 14** (App Router)
- **TypeScript**
- **TailwindCSS**
- **Lucide React** (iconos)

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

La app estará disponible en `http://localhost:3000`.

## Producción

```bash
npm run build
npm run start
```

## Estructura del Proyecto

```
src/
├── app/
│   ├── page.tsx              # Login
│   ├── layout.tsx            # Layout principal
│   ├── globals.css           # Estilos globales
│   ├── dashboard/            # Página principal
│   ├── temas/                # Listado y detalle de temas
│   ├── podcasts/             # Listado de podcasts
│   ├── resumenes/            # Resúmenes expandibles
│   └── cuestionarios/        # Tests interactivos
├── components/
│   ├── AuthGuard.tsx         # Protección de rutas
│   ├── BottomNav.tsx         # Navegación inferior móvil
│   └── Header.tsx            # Cabecera
├── context/
│   └── AuthContext.tsx       # Contexto de autenticación
└── data/
    └── content.ts            # Datos de contenido (temas, tests, etc.)
```

## Añadir Contenido

Para añadir nuevos temas, podcasts, resúmenes o cuestionarios, edita el archivo `src/data/content.ts`.

## Próximos Pasos

- [ ] Backend real de autenticación
- [ ] Base de datos para contenido
- [ ] Subida de archivos de audio para podcasts
- [ ] Tracking de progreso del alumno
- [ ] Más cuestionarios y temas
