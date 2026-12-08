let TiposVehiculos = [];
let Marcas = [];
const url = 'https://localhost:7196/api';
const Empleado = JSON.parse(localStorage.getItem('empleado'))
let Vehiculos = [];

async function CargarCombos() {
    const cboxTipos = document.getElementById("cboxTipoVehiculo");
    const cboxMarcas = document.getElementById("cboxMarca");

    const responseTipos = await fetch(`${url}/TipoVehiculo`, {
        headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
    })
    const dataTipos = await responseTipos.json();
    TiposVehiculos = dataTipos.entity;

    const responseMarcas = await fetch(`${url}/Marca`, {
        headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
    })
    const dataMarcas = await responseMarcas.json();
    Marcas = dataMarcas.entity;

    TiposVehiculos.forEach(tipo => {
        let newOption = document.createElement('option');
        newOption.value = tipo.id_tipo_vehiculo;
        newOption.innerText = tipo.tipo;
        cboxTipos.appendChild(newOption);
    });

    Marcas.forEach(marca => {
        let newOption = document.createElement('option');
        newOption.value = marca.id_marca;
        newOption.innerText = marca.marca;
        cboxMarcas.appendChild(newOption);
    });

}

async function AlternarControles(bandera) {

    const btnAgregar = document.getElementById("btnAgregarVehiculo");
    const btnEditar = document.getElementById("btnEditarVehiculo");
    const btnEliminar = document.getElementById("btnEliminarVehiculo");
    const btnMantenimientoVehiculo = document.getElementById("btnMantenimientoVehiculo");
    const btnQuitarMantenimiento = document.getElementById("btnQuitarMantenimiento");

    const textPatente = document.getElementById("textPatente");
    const cboxTipoVehiculo = document.getElementById("cboxTipoVehiculo");
    const cboxMarca = document.getElementById("cboxMarca");
    const textModelo = document.getElementById("textModelo")
    const textValorTasado = document.getElementById("textValorTasado");
    const btnAceptar = document.getElementById("btnAceptarVehiculo");
    const btnCancelar = document.getElementById("btnCancelarVehiculo");
    const btnLimpiar = document.getElementById("btnLimpiarVehiculo");

    btnAgregar.disabled = !bandera;
    btnEditar.disabled = !bandera;
    btnEliminar.disabled = !bandera;
    btnMantenimientoVehiculo.disabled = !bandera;
    btnQuitarMantenimiento.disabled = !bandera;

    const radios = document.querySelectorAll('input[name="rbtVehiculo"]');

    radios.forEach(element => {
        element.disabled = !bandera;
    });

    textPatente.disabled = bandera;
    cboxTipoVehiculo.disabled = bandera;
    cboxMarca.disabled = bandera;
    textModelo.disabled = bandera;
    textValorTasado.disabled = bandera;
    btnAceptar.disabled = bandera;
    btnCancelar.disabled = bandera;
    btnLimpiar.disabled = bandera;
}


async function CargarVehiculos() {

    const titulo = document.getElementById("listaTitulo");

    const responseVehiculos = await fetch(`${url}/Vehiculo/Sucursal/${Empleado.id_sucursalNavigation.id_sucursal}`, {
        headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
    });
    const dataVehiculos = await responseVehiculos.json();


    if (!responseVehiculos.ok) {
        titulo.innerText = 'No se encontraron Vehiculos'
        return;
    }


    Vehiculos = dataVehiculos.entity;
    const Lista = document.getElementById("tablaVehiculos-content")
    let contador = 0;
    titulo.innerText = `Vehiculos Encontrados: ${Vehiculos.length}`;

    Vehiculos.forEach(vehiculo => {
        let row = document.createElement("tr");
        row.className = "Vehiculo"
        row.innerHTML = `<td><input id="${contador}" type="radio" name="rbtVehiculo"></td>
                                <td>${vehiculo.patente}</td>
                                <td>${vehiculo.modelo}</td>
                                <td>${vehiculo.valor_tasado}</td>
                                <td>${vehiculo.id_tipo_vehiculoNavigation.tipo}</td>
                                <td>${vehiculo.id_estado_vehiculoNavigation.estado_vehiculo}</td>
                                <td>${vehiculo.id_marcaNavigation.marca}</td>`

        contador++;
        Lista.appendChild(row);
    });
}

let accion = 0;

document.getElementById("btnAgregarVehiculo").addEventListener('click', async () => {
    await AlternarControles(false); accion = 1; document.getElementById("tituloForm").innerText = 'Nuevo Vehiculo';
})

async function CargarCampos() {
    const textPatente = document.getElementById("textPatente");
    const cboxTipoVehiculo = document.getElementById("cboxTipoVehiculo");
    const cboxMarca = document.getElementById("cboxMarca");
    const textModelo = document.getElementById("textModelo")
    const textValorTasado = document.getElementById("textValorTasado");

    const vehiculoSeleccionado = document.querySelector('input[name="rbtVehiculo"]:checked');

    let Vehiculo = Vehiculos[vehiculoSeleccionado.id];

    textPatente.value = Vehiculo.patente;
    cboxTipoVehiculo.value = Vehiculo.id_tipo_vehiculoNavigation.id_tipo_vehiculo;
    cboxMarca.value = Vehiculo.id_marcaNavigation.id_marca;
    textModelo.value = Vehiculo.modelo;
    textValorTasado.value = Vehiculo.valor_tasado;
}

document.getElementById("btnEditarVehiculo").addEventListener('click', async () => {
    const vehiculoSeleccionado = document.querySelector('input[name="rbtVehiculo"]:checked');
    if (vehiculoSeleccionado == null) {
        Swal.fire({
            title: 'AIR CNR',
            text: `Seleccione un Vehiculo para Editar`,
            icon: 'info',
            showConfirmButton: true,
            background: '#f0f0ff',
            color: '#333'
        });
        return;
    }
    else {
        let Vehiculo = Vehiculos[vehiculoSeleccionado.id];
        if (Vehiculo.id_estado_vehiculoNavigation.estado_vehiculo === 'Alquilado') {
            Swal.fire({
                title: 'AIR CNR',
                text: `No se puede editar un vehiculo que esta siendo alquilado`,
                icon: 'info',
                showConfirmButton: true,
                background: '#f0f0ff',
                color: '#333'
            });
            return;
        }
    }
    await AlternarControles(false); accion = 2; await CargarCampos(); document.getElementById("tituloForm").innerText = 'Editar Vehiculo';
})

async function EliminarVehiculo() {

    try {
        const vehiculoSeleccionado = document.querySelector('input[name="rbtVehiculo"]:checked');
        let Vehiculo = Vehiculos[vehiculoSeleccionado.id];

        if (Vehiculo.id_estado_vehiculoNavigation.estado_vehiculo === 'Alquilado') {
            alert('No se puede dar de baja un vehiculo alquilado.');
            return;
        }

        if (confirm('¿Seguro que desea dar de baja este vehiculo?')) {

            const responseVehiculo = await fetch(`${url}/Vehiculo/${Vehiculo.id_vehiculo}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            })
            const dataVehiculo = await responseVehiculo.json();

            if (responseVehiculo.ok) {
                Swal.fire({
                    title: 'AIR CNR',
                    text: `${dataVehiculo.message}`,
                    icon: 'success',
                    timer: 3000,
                    showConfirmButton: true,
                    background: '#f0f0ff',
                    color: '#333'
                }).then(() => {
                    window.location.reload();
                });
            }
            else if (!responseVehiculo.ok) {
                Swal.fire({
                    title: 'AIR CNR',
                    text: `${dataVehiculo.message}`,
                    icon: 'error',
                    footer: 'Intente Nuevamente',
                    showConfirmButton: true,
                    background: '#f0f0ff',
                    color: '#333'
                });
            }
        }
    }
    catch (error) {
        alert("Error inesperado: " + error);
    }


}

document.getElementById("btnEliminarVehiculo").addEventListener('click', async () => {
    const vehiculoSeleccionado = document.querySelector('input[name="rbtVehiculo"]:checked');
    if (vehiculoSeleccionado == null) {
        Swal.fire({
            title: 'AIR CNR',
            text: `Seleccione un Vehiculo para Eliminar`,
            icon: 'info',
            showConfirmButton: true,
            background: '#f0f0ff',
            color: '#333'
        });
        return;
    };
    await EliminarVehiculo()
})

async function AgregarVehiculo() {
    let Vehiculo = {};

    const textPatente = document.getElementById("textPatente");
    const cboxTipoVehiculo = document.getElementById("cboxTipoVehiculo");
    const cboxMarca = document.getElementById("cboxMarca");
    const textModelo = document.getElementById("textModelo")
    const textValorTasado = document.getElementById("textValorTasado");

    Vehiculo.id_vehiculo = 0;
    Vehiculo.patente = textPatente.value;
    Vehiculo.id_tipo_vehiculo = cboxTipoVehiculo.value;
    Vehiculo.id_marca = cboxMarca.value;
    Vehiculo.modelo = textModelo.value;
    Vehiculo.valor_tasado = textValorTasado.value;
    Vehiculo.id_sucursal = Empleado.id_sucursalNavigation.id_sucursal;

    const responseVehiculo = await fetch(`${url}/Vehiculo`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(Vehiculo)
    })
    const dataVehiculo = await responseVehiculo.json();

    if (responseVehiculo.ok) {
        Swal.fire({
            title: 'AIR CNR',
            text: `${dataVehiculo.message}`,
            icon: 'success',
            showConfirmButton: true,
            background: '#f0f0ff',
            color: '#333'
        }).then(() => {
            window.location.reload();
        });
    }
    else {
        Swal.fire({
            title: 'AIR CNR',
            text: `${dataVehiculo.message}`,
            icon: 'error',
            showConfirmButton: true,
            background: '#f0f0ff',
            color: '#333'
        });
    }
}

async function EditarVehiculo() {

    const vehiculoSeleccionado = document.querySelector('input[name="rbtVehiculo"]:checked');
    let Vehiculo = Vehiculos[vehiculoSeleccionado.id];

    const textPatente = document.getElementById("textPatente");
    const cboxTipoVehiculo = document.getElementById("cboxTipoVehiculo");
    const cboxMarca = document.getElementById("cboxMarca");
    const textModelo = document.getElementById("textModelo")
    const textValorTasado = document.getElementById("textValorTasado");

    Vehiculo.patente = textPatente.value;
    Vehiculo.id_tipo_vehiculo = cboxTipoVehiculo.value;
    Vehiculo.id_marca = cboxMarca.value;
    Vehiculo.modelo = textModelo.value;
    Vehiculo.valor_tasado = textValorTasado.value;
    Vehiculo.id_sucursal = Empleado.id_sucursalNavigation.id_sucursal;

    const responseVehiculo = await fetch(`${url}/Vehiculo`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(Vehiculo)
    })
    const dataVehiculo = await responseVehiculo.json();

    if (responseVehiculo.ok) {
        Swal.fire({
            title: 'AIR CNR',
            text: `${dataVehiculo.message}`,
            icon: 'success',
            showConfirmButton: true,
            background: '#f0f0ff',
            color: '#333'
        }).then(() => {
            window.location.reload();
        });
    }
    else {
        Swal.fire({
            title: 'AIR CNR',
            text: `${dataVehiculo.message}`,
            icon: 'error',
            showConfirmButton: true,
            background: '#f0f0ff',
            color: '#333'
        });
    }
}

document.getElementById("btnAceptarVehiculo").addEventListener('click', async () => {
    const form = document.querySelector(".FormVehiculo")

    if (form.reportValidity()) {
        if (accion == 1) {
            if (confirm('¿Seguro que desea agregar el vehiculo?')) {
                AgregarVehiculo();
            }
        }
        else if (accion == 2) {
            if (confirm('¿Seguro que desea editar el vehiculo?')) {
                EditarVehiculo();
            }
        }
    }
})



async function LimpiarCampos() {
    const textPatente = document.getElementById("textPatente");
    const cboxTipoVehiculo = document.getElementById("cboxTipoVehiculo");
    const cboxMarca = document.getElementById("cboxMarca");
    const textModelo = document.getElementById("textModelo")
    const textValorTasado = document.getElementById("textValorTasado");

    textPatente.value = "";
    cboxTipoVehiculo.selectedIndex = 0;
    cboxMarca.selectedIndex = 0;
    textModelo.value = "";
    textValorTasado.value = "";
}

document.getElementById("btnCancelarVehiculo").addEventListener('click', async () => {
    await AlternarControles(true); await LimpiarCampos(); window.location.reload();
})

document.getElementById("btnLimpiarVehiculo").addEventListener('click', async () => {
    await LimpiarCampos();
})

async function PonerEnMantenimiento() {
    try {
        const vehiculoSeleccionado = document.querySelector('input[name="rbtVehiculo"]:checked');
        let Vehiculo = Vehiculos[vehiculoSeleccionado.id];

        if (Vehiculo.id_estado_vehiculoNavigation.estado_vehiculo === 'En mantenimiento') {
            Swal.fire({
                title: 'AIR CNR',
                text: `El vehiculo ya se encuentra en mantenimiento`,
                icon: 'info',
                showConfirmButton: true,
                background: '#f0f0ff',
                color: '#333'
            })
            return;
        }
        else if (Vehiculo.id_estado_vehiculoNavigation.estado_vehiculo === 'Alquilado') {
            Swal.fire({
                title: 'AIR CNR',
                text: `No se puede poner en mantenimiento un vehiculo alquilado`,
                icon: 'info',
                showConfirmButton: true,
                background: '#f0f0ff',
                color: '#333'
            })
            return;
        }

        if (confirm('¿Seguro que desea poner este vehiculo en mantenimiento?')) {
            const responseVehiculo = await fetch(`${url}/Vehiculo/${Vehiculo.id_vehiculo}?nvoEstado=En mantenimiento`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            const dataVehiculo = await responseVehiculo.json();

            if (responseVehiculo.ok) {
                Swal.fire({
                    title: 'AIR CNR',
                    text: `${dataVehiculo.message}`,
                    icon: 'success',
                    showConfirmButton: true,
                    background: '#f0f0ff',
                    color: '#333'
                }).then(() => {
                    window.location.reload();
                });
            }
            else {
                Swal.fire({
                    title: 'AIR CNR',
                    text: `${dataVehiculo.message}`,
                    icon: 'error',
                    showConfirmButton: true,
                    background: '#f0f0ff',
                    color: '#333'
                });
            }
        }

    } catch (error) {
        console.error('Error Inesperado: ' + error);
    }
}

async function QuitarDeMantenimiento() {
    try {
        const vehiculoSeleccionado = document.querySelector('input[name="rbtVehiculo"]:checked');
        let Vehiculo = Vehiculos[vehiculoSeleccionado.id];

        if (Vehiculo.id_estado_vehiculoNavigation.estado_vehiculo != 'En mantenimiento') {
            Swal.fire({
                title: 'AIR CNR',
                text: `EL vehiculo no se encuentra en mantenimiento`,
                icon: 'info',
                showConfirmButton: true,
                background: '#f0f0ff',
                color: '#333'
            });
            return;
        }

        if (confirm('¿Seguro que desea quitar este vehiculo de mantenimiento?')) {
            const responseVehiculo = await fetch(`${url}/Vehiculo/${Vehiculo.id_vehiculo}?nvoEstado=Disponible`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            const dataVehiculo = await responseVehiculo.json();

            if (responseVehiculo.ok) {
                Swal.fire({
                    title: 'AIR CNR',
                    text: `${dataVehiculo.message}`,
                    icon: 'success',
                    showConfirmButton: true,
                    background: '#f0f0ff',
                    color: '#333'
                }).then(() => {
                    window.location.reload();
                });
            }
            else {
                Swal.fire({
                    title: 'AIR CNR',
                    text: `${dataVehiculo.message}`,
                    icon: 'error',
                    showConfirmButton: true,
                    background: '#f0f0ff',
                    color: '#333'
                });
            }
        }

    } catch (error) {
        console.error('Error Inesperado: ' + error);
    }
}

document.getElementById("btnMantenimientoVehiculo").addEventListener('click', async () => {
    const vehiculoSeleccionado = document.querySelector('input[name="rbtVehiculo"]:checked');
    if (vehiculoSeleccionado == null) {
        Swal.fire({
            title: 'AIR CNR',
            text: `Seleccione un Vehiculo para poner en Mantenimiento`,
            icon: 'info',
            timer: 3000,
            showConfirmButton: true,
            background: '#f0f0ff',
            color: '#333'
        });
        return;
    };
    await PonerEnMantenimiento();
});

document.getElementById("btnQuitarMantenimiento").addEventListener('click', async () => {
    const vehiculoSeleccionado = document.querySelector('input[name="rbtVehiculo"]:checked');
    if (vehiculoSeleccionado == null) {
        Swal.fire({
            title: 'AIR CNR',
            text: `Seleccione un Vehiculo para quitar de Mantenimiento`,
            icon: 'info',
            timer: 3000,
            showConfirmButton: true,
            background: '#f0f0ff',
            color: '#333'
        });
        return;
    };
    await QuitarDeMantenimiento();
});
