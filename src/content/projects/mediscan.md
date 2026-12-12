---
mark: neural
title: MediScan
order: 6
year: '2023'
role: Equipo universitario
context: Universidad César Vallejo
summary: Aplicación móvil para nutricionistas que registra pacientes y, con una red neuronal, clasifica su estado de peso. Hecha en equipo con Flutter, Firebase y un modelo entrenado en Python.
stack: [Flutter, Python, TensorFlow, Firebase, Google Cloud]
contents:
  - App móvil en Flutter
  - Red neuronal con TensorFlow Lite
  - Pacientes y fotos en Firebase
note: Proyecto en equipo. No hay repositorio público.
---

Proyecto en equipo de la universidad: una app móvil para que un nutricionista registre a sus pacientes y obtenga una predicción de su estado de peso.

### Qué hace

- Inicio de sesión con correo y contraseña (Firebase Authentication).
- Listado de pacientes en tiempo real desde Cloud Firestore, con edición y eliminación.
- Formulario de nuevo paciente: edad, género, talla, peso, horas de sueño y actividad física.
- Con esos datos, la red neuronal clasifica al paciente en falta de peso, peso normal, sobrepeso u obesidad, y el resultado aparece en un diálogo.
- Subida de fotos desde la galería a Firebase Storage.

### El modelo

Lo entrenamos en Google Colab con Python y TensorFlow. La app lo descarga con Firebase ML y lo ejecuta en el mismo teléfono con TensorFlow Lite, así que cada predicción no depende de un servidor.
