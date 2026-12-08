<div align="center">

# 🚗 AIR CNR — Sistema de Gestión de Alquiler de Vehículos

### TPI Programación II — Grupo 04 | UTN FRC

[![ASP.NET](https://img.shields.io/badge/ASP.NET-8.0-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)](https://dotnet.microsoft.com/)
[![C#](https://img.shields.io/badge/C%23-12.0-239120?style=for-the-badge&logo=csharp&logoColor=white)](https://docs.microsoft.com/es-es/dotnet/csharp/)
[![SQL Server](https://img.shields.io/badge/SQL%20Server-CC2927?style=for-the-badge&logo=microsoftsqlserver&logoColor=white)](https://www.microsoft.com/es-es/sql-server)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/es/docs/Web/JavaScript)
[![JWT](https://img.shields.io/badge/JWT-Auth-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![Swagger](https://img.shields.io/badge/Swagger-85EA2D?style=for-the-badge&logo=swagger&logoColor=black)](https://swagger.io/)
[![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://www.netlify.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

---

**EN** | [ES](#descripción-en-español)

**AIR CNR** is a full-stack web application for managing vehicle rentals. Built as a final project for the **Programming II** course at **UTN FRC** (Universidad Tecnológica Nacional — Facultad Regional Córdoba), it features a RESTful API backend with JWT authentication, a vanilla JavaScript frontend, and a SQL Server database.

🔗 **[Live Demo](https://tpi-programacion-ii-grupo-04.netlify.app)**

---

## Description

AIR CNR is a comprehensive vehicle rental management system designed for a fictional car rental company. The application allows employees to manage vehicles, clients, and rental transactions across multiple branches, with real-time dashboards and automated background processes.

### Key Highlights

- **JWT Authentication** with strict token expiration and employee-level access control
- **Full CRUD** operations for Vehicles, Rentals, and Clients
- **Branch isolation** — each employee only sees and operates on data from their assigned branch
- **Automated background service** that updates rental states and vehicle availability every 30 minutes
- **Interactive dashboards** with Chart.js (bar, polar, and line charts)
- **Layered architecture** following the Repository + Service + Controller pattern with Dependency Injection

---

<a name="descripción-en-español"></a>

## Descripción en Español

**AIR CNR** es una aplicación web full-stack para la gestión de alquiler de vehículos. Desarrollada como Trabajo Práctico Integrador de la materia **Programación II** en la **UTN FRC** (Universidad Tecnológica Nacional — Facultad Regional Córdoba), cuenta con una API RESTful en el backend con autenticación JWT, un frontend en JavaScript vanilla y una base de datos SQL Server.

### Características Principales

- **Autenticación JWT** con expiración estricta y control de acceso a nivel empleado
- **CRUD completo** de Vehículos, Alquileres y Clientes
- **Aislamiento por sucursal** — cada empleado solo visualiza y opera datos de su sucursal asignada
- **Servicio automatizado en segundo plano** que actualiza estados de alquiler y disponibilidad de vehículos cada 30 minutos
- **Dashboards interactivos** con Chart.js (gráficos de barras, polares y líneas)
- **Arquitectura en capas** siguiendo el patrón Repository + Service + Controller con Inyección de Dependencias

---

## Screenshots

> 📸 *Próximamente se agregarán capturas de pantalla del sistema.*

<!-- 
Agregar screenshots con el siguiente formato:
![Dashboard](screenshots/dashboard.png)
![Vehículos](screenshots/vehiculos.png)
![Alquileres](screenshots/alquileres.png)
-->

---

## Tech Stack

### Backend

| Technology | Purpose |
|---|---|
| **ASP.NET Core 8.0** | Web API framework |
| **C# 12** | Programming language |
| **Entity Framework Core 8.0** | ORM for database access |
| **SQL Server Express** | Relational database |
| **JWT Bearer Authentication** | Stateless token-based auth |
| **Swashbuckle / Swagger** | API documentation |
| **BackgroundService** | Automated scheduled tasks |

### Frontend

| Technology | Purpose |
|---|---|
| **HTML5** | Semantic markup (8 pages) |
| **CSS3** | Custom styles (no CSS framework) |
| **JavaScript (Vanilla)** | Client-side logic with Fetch API |
| **Chart.js** + datalabels plugin | Interactive dashboard charts |
| **SweetAlert2** | Modal dialogs and alerts |
| **Font Awesome** | Icon library |

### Infrastructure

| Technology | Purpose |
|---|---|
| **Netlify** | Frontend hosting and deployment |
| **Swagger UI** | Backend API documentation |
| **Git** | Version control |
| **MIT License** | Open source license |

---

## Architecture

The project follows a **layered architecture (N-Layer)** with clear separation of concerns:

```
┌─────────────────────────────────────────┐
│           Frontend (HTML/CSS/JS)        │  ← Presentation Layer
├─────────────────────────────────────────┤
│         Controllers (API Endpoints)     │  ← API Layer
├─────────────────────────────────────────┤
│         Services (Business Logic)       │  ← Business Layer
├─────────────────────────────────────────┤
│       Repositories (Data Access)        │  ← Data Access Layer
├─────────────────────────────────────────┤
│     Entity Framework Core + SQL Server  │  ← Database
└─────────────────────────────────────────┘
```

### Design Patterns Applied

| Pattern | Implementation |
|---|---|
| **Repository Pattern** | Interfaces + implementations for each entity (`IAlquilerRepository`, `IVehiculoRepository`, etc.) with a generic `IAuxiliarRepository<T>` for lookup tables |
| **Service Layer** | Business logic isolated in service classes (`IAlquilerService`, `IVehiculoService`, etc.) with a generic `IAuxiliarService<T>` |
| **DTO Pattern** | Data Transfer Objects separate API models from database entities (`AlquilerDTO`, `VehiculoDTO`, etc.) |
| **Dependency Injection** | All services and repositories registered via DI in `Program.cs` (`AddScoped`, `AddSingleton`, `AddHostedService`) |
| **Soft Delete** | Vehicles are marked as "Fuera de servicio" instead of being physically deleted |
| **Background Service** | `ServicioGeneralAutomatizado` runs every 30 minutes to auto-update rental states |

---

## Features

### 🔐 Authentication & Authorization

- Employee registration with validation (unique legajo, document, and username)
- JWT-based login with strict expiration (60 min, `ClockSkew = Zero`)
- Password hashing with SHA-256
- Token validation endpoint polled every ~6 seconds by the frontend
- Protected API endpoints with `[Authorize]` attribute

### 🚗 Vehicle Management (CRUD)

- Register, edit, and soft-delete vehicles by branch
- Search by plate number, branch, or ID
- Toggle maintenance status
- Validations: appraised value between $2.5M-$100M, unique plate, cannot edit rented vehicles

### 📋 Rental Management (CRUD + State Machine)

- Create rentals with existing or new clients
- Edit rentals (only in "Pendiente" state)
- Filter by client document, state, or branch
- State transitions: Confirm / Cancel
- **Automatic price calculation** based on vehicle type and rental hours
- Business rules: minimum 8-hour duration, start ≥ 30 min from now, cancellation only with 48h notice

### 👤 Client Management

- Register and edit clients with contact info (email + phone)
- Search by document number
- Unique document and contact validation

### 📊 Dashboards

- **Home KPIs**: total available vehicles, total clients, total revenue per branch
- **Recent Rentals**: last 10 rentals list
- **Branch Analytics**: bar chart of rentals per branch
- **Vehicle Type Analytics**: polar chart of most rented vehicle types
- **Top Client Analytics**: line chart of top client per year

### ⚙️ Automated Background Service

Runs every **30 minutes** to automatically:
- Transition "Pendiente" rentals → "En Curso" when start time arrives
- Transition "En Curso" → "Finalizado" when end time passes (vehicle → "Disponible")
- Transition "Pendiente" → "Vencido" if not started (vehicle → "Disponible")

---

## API Documentation

The backend API is fully documented via **Swagger UI** at `https://localhost:7196/swagger`.

### Authentication

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/Auth/Login` | Public | Employee login — returns JWT + employee data |
| `POST` | `/api/Auth/Register` | Public | Register new employee |
| `PUT` | `/api/Auth/ConfigCuenta` | 🔒 | Update own account data |
| `GET` | `/api/ValidarToken` | 🔒 | Verify token validity |

### Rentals (Alquileres)

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/Alquiler?docCliente=&estado=&idSucursal=` | 🔒 | List rentals with filters |
| `GET` | `/api/Alquiler/{id}` | 🔒 | Get rental by ID |
| `POST` | `/api/Alquiler` | 🔒 | Create new rental |
| `PUT` | `/api/Alquiler` | 🔒 | Edit rental |
| `PUT` | `/api/Alquiler/{id}?estado=Confirmado\|Cancelado` | 🔒 | Change rental state |

### Vehicles (Vehículos)

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/Vehiculo` | 🔒 | List all vehicles |
| `GET` | `/api/Vehiculo/{id}` | 🔒 | Get vehicle by ID |
| `GET` | `/api/Vehiculo/Vehiculo/patente/{patente}` | 🔒 | Get vehicle by plate |
| `GET` | `/api/Vehiculo/Sucursal/{idSucursal}` | 🔒 | Get vehicles by branch |
| `POST` | `/api/Vehiculo` | 🔒 | Create new vehicle |
| `PUT` | `/api/Vehiculo` | 🔒 | Edit vehicle |
| `PUT` | `/api/Vehiculo/{id}?nvoEstado=` | 🔒 | Change vehicle state |
| `DELETE` | `/api/Vehiculo/{id}` | 🔒 | Soft-delete vehicle |

### Clients (Clientes)

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/Cliente/Documento?documento=` | 🔒 | Search client by document |
| `POST` | `/api/Cliente` | 🔒 | Create new client |
| `PUT` | `/api/Cliente` | 🔒 | Edit client |

### Dashboards

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/Dashboards/Clientes` | 🔒 | Top client per year |
| `GET` | `/api/Dashboards/Sucursales` | 🔒 | Rentals per branch |
| `GET` | `/api/Dashboards/TiposVehiculo` | 🔒 | Rentals per vehicle type |

### Home Data (Datos de Inicio)

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/DatosInicio/Clientes?idSucursal=` | 🔒 | Total clients count |
| `GET` | `/api/DatosInicio/Recaudado?idSucursal=` | 🔒 | Total revenue |
| `GET` | `/api/DatosInicio/Vehiculos?idSucursal=` | 🔒 | Total vehicles count |
| `GET` | `/api/DatosInicio/Alquileres?idSucursal=` | 🔒 | Last 10 rentals |

### Catalogs (Catálogos) — Public

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/TipoDoc` | Document types (DNI, Cédula, Pasaporte, CUIL, CUIT) |
| `GET` | `/api/TipoVehiculo` | Vehicle types (Sedan, Descapotable, SUV, Deportivo) |
| `GET` | `/api/Marca` | Vehicle brands (Toyota, BMW, Ford, Ferrari) |
| `GET` | `/api/Sucursal` | Branches list |
| `GET` | `/api/EstadoVehiculo` | Vehicle states (Disponible, Alquilado, En mantenimiento, Fuera de servicio) |
| `GET` | `/api/EstadoAlquiler` | Rental states (Confirmado, Cancelado, Pendiente, Finalizado, En Curso, Vencido) |

> 🔒 = Requires `Authorization: Bearer <JWT>` header

---

## Project Structure

```
TPI-Programaci-n-II-Grupo-04/
├── LICENSE                                    # MIT License
├── README.md                                  # This file
├── ScriptBD.sql                               # Database DDL + DML script
│
├── Front/                                     # 🖥️ FRONTEND (HTML/CSS/JS)
│   ├── GeneralScript.js                       # Shared JS (session, token, account config)
│   ├── GeneralStyles.css                      # Shared styles
│   ├── Imagenes/                              # Logos, backgrounds, video
│   ├── Content/                               # WebP images
│   ├── Inicio/                                # Landing page (index.html)
│   ├── Login/                                 # Login page
│   ├── Principal/                             # Home dashboard
│   ├── Alquileres/                            # Rentals management
│   ├── Vehiculos/                             # Vehicles management
│   ├── Clientes/                              # Clients management
│   ├── Dashboards/                            # Analytics dashboards
│   └── quienes somos/                         # About us page
│
└── WebApi_TPI_AIRCNR_PII/                     # ⚙️ BACKEND (.NET 8)
    ├── WebApi_TPI_AIRCNR_PII.sln              # Visual Studio solution
    └── WebApi_TPI_AIRCNR_PII/
        ├── Program.cs                         # App config: DI, JWT, Swagger, CORS
        ├── appsettings.json                   # Connection string + JWT settings
        ├── JwtSettings.cs                     # JWT configuration class
        ├── Helper/
        │   └── ResponseApi.cs                 # Unified API response record
        ├── Models/                            # EF Core entities (auto-generated)
        │   ├── AlquileresContext.cs           # DbContext
        │   ├── Alquiler.cs, Vehiculo.cs, Cliente.cs, Empleado.cs
        │   ├── Sucursal.cs, Contacto.cs, Usuarios_Empleado.cs
        │   └── Marca.cs, Tipos_Vehiculo.cs, Estados_*.cs, etc.
        ├── Controllers/                       # 13 API controllers
        │   ├── AuthController.cs
        │   ├── AlquilerController.cs
        │   ├── VehiculoController.cs
        │   ├── ClienteController.cs
        │   ├── DashboardsController.cs
        │   ├── DatosInicioController.cs
        │   ├── ValidarTokenController.cs
        │   └── *Controller.cs (catálogos)
        ├── DTOs/                              # Data Transfer Objects
        │   ├── AlquilerDTO.cs, VehiculoDTO.cs, ClienteDTO.cs, etc.
        │   └── DashboardsDTOs/               # Dashboard-specific DTOs
        ├── Repositories/
        │   ├── Interfaces/                    # Repository contracts
        │   └── Implementations/              # Repository implementations
        └── Services/
            ├── Interfaces/                    # Service contracts
            └── Implementations/              # Service implementations
                └── ServicioGeneralAutomatizado.cs  # BackgroundService
```

---

## Getting Started

### Prerequisites

- [.NET 8.0 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [SQL Server Express](https://www.microsoft.com/es-es/sql-server/sql-server-downloads) (or SQL Server instance)
- A modern web browser (Chrome, Firefox, Edge)
- [Git](https://git-scm.com/)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/TPI-Programacion-II-Grupo-04.git
   cd TPI-Programacion-II-Grupo-04
   ```

2. **Set up the database**
   - Open SQL Server Management Studio (or your preferred tool)
   - Run the `ScriptBD.sql` file to create the database `AIR_CNR_PII` with all tables and sample data

3. **Configure the connection string**
   - Open `WebApi_TPI_AIRCNR_PII/WebApi_TPI_AIRCNR_PII/appsettings.json`
   - Update the `DefaultConnection` string to match your SQL Server instance:
     ```json
     "ConnectionStrings": {
       "DefaultConnection": "Server=YOUR_SERVER;Database=AIR_CNR_PII;Trusted_Connection=True;TrustServerCertificate=True;"
     }
     ```

4. **Run the backend**
   ```bash
   cd WebApi_TPI_AIRCNR_PII/WebApi_TPI_AIRCNR_PII
   dotnet run
   ```
   The API will start at `https://localhost:7196` (Swagger available at `/swagger`)

5. **Open the frontend**
   - Navigate to the `Front/` folder
   - Open `Inicio/index.html` in your browser
   - Or use a local server (e.g., Live Server in VS Code)

6. **Log in**
   - Use any employee account created via the Register endpoint or pre-loaded in the database

---

## Security

- **JWT Bearer Authentication** with HMAC-SHA256 signing
- **Password hashing** using SHA-256
- **Token expiration** strictly enforced (60 minutes, `ClockSkew = Zero`)
- **Frontend token validation** polled every ~6 seconds
- **Input validation** on both frontend (form validation) and backend (model state)
- **HTTPS** enforced via Netlify deployment
- **CORS** configured for cross-origin requests

---

## Database

The system uses **SQL Server** with the following main entities:

| Entity | Description |
|---|---|
| `Alquileres` | Rental records with state machine |
| `Vehiculos` | Vehicle inventory per branch |
| `Clientes` | Client registry |
| `Empleados` | Employee records |
| `Usuarios_Empleados` | Employee login credentials |
| `Sucursales` | Branch locations (4 pre-loaded) |
| `Contactos` | Client contact info (email + phone) |
| `Marcas` | Vehicle brands |
| `Tipos_Vehiculo` | Vehicle categories |
| `Estados_Vehiculo` | Vehicle states |
| `Estados_Alquiler` | Rental states |
| `Tipos_Documento` | Document types |

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**Developed with ❤️ at UTN FRC — 2025**

</div>
