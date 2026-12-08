const url = 'https://localhost:7196/api';
const Empleado = JSON.parse(localStorage.getItem('empleado'));
let AlquileresRecientes = [];

async function CargarSucursal() {
    const sucursal = document.getElementById("TituloSucursal");
    sucursal.textContent = Empleado.id_sucursalNavigation.descripcion;
}

async function CargarAlquileresRecientes() {
    try {

        const responseAlquileres = await fetch(`${url}/DatosInicio/Alquileres?idSucursal=${Empleado.id_sucursalNavigation.id_sucursal}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        const dataAlquileres = await responseAlquileres.json();
        AlquileresRecientes = dataAlquileres.entity;

        const tabla = document.querySelector(".Operaciones-Tabla");
        const cuerpoTabla = tabla.querySelector(".body-tabla");
        const cabezaTabla = tabla.querySelector(".head-tabla");
        cabezaTabla.innerHTML = "";
        cuerpoTabla.innerHTML = "";
        if (AlquileresRecientes == null) {
            cabezaTabla.innerHTML = `<h3>No hay alquileres recientes.</h3>`;
        }
        else {

            let fila = document.createElement("tr");
            fila.innerHTML = `
            <th>ID Alquiler</th>
                                <th>Cliente</th>
                                <th>Vehiculo</th>
                                <th>Monto</th>
                                <th>Fecha Inicio</th>
                                <th>Fecha Fin</th>
        `;
            fila.className = "Operacion-Fila";
            cabezaTabla.appendChild(fila);

            AlquileresRecientes.forEach(alquiler => {
                let fila = document.createElement("tr");
                fila.innerHTML = `
            <td>${alquiler.id_alquiler}</td>
            <td>${alquiler.id_clienteNavigation.nombre}</td>
            <td>${alquiler.id_vehiculoNavigation.id_marcaNavigation.marca}</td>
            <td>${alquiler.monto}</td>
            <td>${alquiler.fecha_inicio}</td>
            <td>${alquiler.fecha_fin}</td>
        `;
                fila.className = "Operacion-Fila";
                cuerpoTabla.appendChild(fila);
            });
        }
    }
    catch (error) {
        alert("Error inesperado: " + error);
    }
}

async function CargarDatosInicio() {
    try {

        const idSucursal = Empleado.id_sucursalNavigation.id_sucursal;

        const responseRecaudado = await fetch(`${url}/DatosInicio/Recaudado?idSucursal=${idSucursal}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        })
        const dataRecaudado = await responseRecaudado.json();
        document.getElementById("totalRecaudado").innerText = "$" + dataRecaudado;

        const responseVehiculos = await fetch(`${url}/DatosInicio/Vehiculos?idSucursal=${idSucursal}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        })
        const dataVehiculos = await responseVehiculos.json();
        document.getElementById("totalVehiculos").innerText = dataVehiculos;

        const responseClientes = await fetch(`${url}/DatosInicio/Clientes?idSucursal=${idSucursal}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        })
        const dataClientes = await responseClientes.json();
        document.getElementById("totalClientes").innerText = dataClientes;

    }
    catch (error) {
        alert("Error Inesperado: " + error);
    }

}

document.addEventListener('DOMContentLoaded', async () => {
            await CargarDatosEmpleado(); await CargarSucursal();
            await CargarDatosInicio(); await CargarAlquileresRecientes();
        })