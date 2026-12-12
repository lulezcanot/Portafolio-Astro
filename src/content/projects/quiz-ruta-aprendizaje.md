---
mark: quiz
title: Quiz y ruta de aprendizaje
order: 3
year: 2025
role: Desarrollo completo
context: Proyecto de práctica
summary: Plataforma en Next.js para aprender VTEX IO, con quizzes por nivel y dificultad, estadísticas con gráficos y una ruta de aprendizaje que guarda tu progreso.
stack: [Next.js, TypeScript, Clerk, Prisma, MongoDB, Recharts, Tailwind]
contents:
  - Quizzes por nivel y dificultad
  - Estadísticas por categoría con gráficos
  - Ruta de aprendizaje con progreso
links:
  repo: https://github.com/lulezcanot/VtexBootcamp-Nextjs
---

Una plataforma para aprender VTEX IO practicando. La construí entre mayo y julio de 2025 con Next.js 15 (App Router), React 19 y TypeScript.

### Quiz

Las preguntas se organizan en tres niveles (básico, intermedio y avanzado) y en quizzes por tema, como la CLI de VTEX. Antes de empezar eliges cuántas preguntas quieres y la dificultad. La app las filtra y mezcla tanto el orden de las preguntas como el de las opciones. Al terminar ves tu porcentaje con un mensaje según el resultado, y el intento queda guardado.

### Estadísticas

Cada usuario tiene sus estadísticas por categoría: intentos, quizzes completados, puntaje promedio y último intento. Un gráfico de barras hecho con Recharts compara intentos y completados.

### Ruta de aprendizaje

Tres rutas (principiante, intermedio y avanzado) divididas en módulos y lecciones con contenido, ejemplos de código y video. Al marcar una lección como completada se recalcula el progreso del módulo y de la ruta. El siguiente módulo se desbloquea al terminar el anterior, y los niveles intermedio y avanzado se abren al llegar al 70% del nivel previo.

### Cómo está hecho

- Inicio de sesión con Clerk; al entrar, la app crea el usuario en su propia base de datos.
- 15 modelos en Prisma sobre MongoDB: quizzes, preguntas, estadísticas, rutas, módulos, lecciones, progreso y documentación.
- 16 rutas de API en Next.js, cada una validando la sesión del usuario.
- Interfaz con Tailwind y componentes de shadcn/ui, más una sección de documentación con guías y ejemplos de código.
