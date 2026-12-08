# AIR CNR · Sistema de gestión de alquiler de vehículos

> Trabajo Práctico Integrador de **Programación II** · Tecnicatura Universitaria en Programación, UTN FRC (2025).
>
> **Proyecto grupal:** lo desarrollamos en equipo cuatro estudiantes; no es un trabajo individual.

Aplicación web full stack para una empresa ficticia de alquiler de autos con varias sucursales. Los empleados inician sesión y gestionan los vehículos, los clientes y los alquileres de su sucursal, y consultan dashboards con estadísticas.

## Funcionalidades

- Autenticación con JWT y acceso por empleado.
- ABM de vehículos, clientes y alquileres, con estados de alquiler.
- Cada empleado ve y opera solo los datos de su sucursal.
- Un servicio en segundo plano actualiza cada 30 minutos el estado de los alquileres y la disponibilidad de los vehículos.
- Dashboards con gráficos de Chart.js.

## Tecnologías

| Capa | Stack |
|---|---|
| Backend | C#, ASP.NET Core 8 Web API, Entity Framework Core 8, JWT, Swagger |
| Base de datos | SQL Server |
| Frontend | HTML, CSS y JavaScript (Fetch API), Chart.js, SweetAlert2 |

Arquitectura en capas (controllers, services y repositories) con inyección de dependencias.

## Estructura

```
WebApi_TPI_AIRCNR_PII/   API REST (ASP.NET Core)
Front/                   Frontend (HTML, CSS y JavaScript)
ScriptBD.sql             Script de creación de la base de datos
```

La documentación completa (endpoints, arquitectura, instalación y base de datos) está en [`DOCUMENTACION.md`](DOCUMENTACION.md).
