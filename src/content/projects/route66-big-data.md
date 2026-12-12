---
mark: chart
title: Route66 Big Data
order: 5
year: '2024'
role: Equipo universitario
context: Universidad César Vallejo
summary: Data Mart con ETL y cubo OLAP sobre más de un millón de registros de una empresa de lavado de autos. Visualización con Power BI y despliegue en Azure.
stack: [SQL Server, SSIS, SSAS, Data Mart, Cubo OLAP, Power BI, Azure]
contents:
  - Más de 1 millón de registros
  - ETL en SSIS y cubo OLAP en SSAS
  - Tableros en Power BI
links:
  repo: https://github.com/lulezcanot/Route66-BigData
---

Proyecto en equipo del curso Business Intelligence and Big Data. El objetivo era dar a un carwash, Route 66, información para tomar mejores decisiones en su área de reserva de citas. Seguimos la metodología de Ralph Kimball. Fue mi primer contacto serio con el análisis de datos.

### Qué tenía que responder

- Cuántos clientes se atienden por periodo.
- El historial de citas de cada cliente.
- Los ingresos y la cantidad de servicios por periodo.
- Cuántos pagos se hacen con Yape y Plin.

### Cómo lo construimos

- Base transaccional en SQL Server con 11 tablas (clientes, vehículos, servicios, trabajadores, reservas, pagos y más) y cerca de un millón de registros por tabla.
- Data Mart en estrella: una tabla de hechos de reservas (monto, fecha y estado) y cinco dimensiones: clientes, servicio, trabajador, forma de pago y tiempo.
- ETL en SSIS: un paso de limpieza y un flujo por cada dimensión y por la tabla de hechos.
- Cubo OLAP multidimensional en SSAS con dos medidas: monto y número de reservas.
- Tableros en Power BI conectados al cubo a través de Analysis Services.
- Despliegue de la solución en Microsoft Azure.
