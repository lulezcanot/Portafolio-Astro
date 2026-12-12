---
mark: lock
title: Autenticación en dos pasos
order: 4
year: 2025
role: Full Stack
context: Proyecto de práctica
summary: Registro e inicio de sesión con verificación en dos pasos. El usuario escanea un código QR y confirma con un código temporal (TOTP) de su app autenticadora.
stack: [React, Vite, Tailwind, Express, MongoDB, Passport, JWT]
contents:
  - Registro e inicio de sesión
  - Código QR y TOTP
  - Métricas de éxito y tiempos
links:
  repo: https://github.com/lulezcanot/React-2FA-Auth
---

Un sistema de autenticación completo con segundo factor, hecho entre junio y septiembre de 2025. El cliente usa React 19 con Vite, React Router y Tailwind; la API, Express 5 con MongoDB.

### Cómo funciona

1. Registro: la contraseña se guarda cifrada con bcrypt.
2. Inicio de sesión con Passport (estrategia local) y sesión guardada en una cookie.
3. La primera vez, el servidor genera un secreto con Speakeasy y lo devuelve como código QR para escanearlo con una app autenticadora.
4. En cada ingreso se pide el código temporal (TOTP). Si es válido, el servidor entrega un JWT que vence en una hora.
5. El usuario puede reiniciar su verificación en dos pasos y cerrar sesión, lo que destruye la sesión y borra la cookie.

En el cliente, las rutas privadas redirigen al login si no hay sesión.

### Métricas

Cada inicio de sesión y cada verificación quedan registrados. Con agregaciones de MongoDB, la API calcula la tasa de éxito, los falsos positivos, el tiempo entre el login y la verificación y la actividad por periodo. La página de inicio los muestra en una tabla.

### Lo que vino después

Reutilicé esta base en Vtex-Foulder, un gestor de componentes con el mismo login en dos pasos. Ahí el JWT viaja en cada petición, y cada componente guarda varios archivos, etiquetas, categoría y versión, con su CRUD completo.
