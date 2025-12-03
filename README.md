# Capitulo 3 – Contador en Next.js

En este capitulo pase el contador de React a Next.js. La idea era ver como funciona la carpeta app/, el enrutamiento automatico y usar 'use client' para usar estado.

## Que hice

- Cree un proyecto Next.js con npx create-next-app@latest .
- Reemplace app/page.tsx con el contador React usando 'use client'.
- Cree otra ruta de ejemplo app/about/page.js para probar el enrutamiento y renderizado.

## Que aprendi

- Cada carpeta en app/ con page.tsx es una ruta nueva.
- 'use client' es necesario para usar estado y hooks.
- Next.js renderiza automaticamente cada ruta y mantiene la logica del contador.

