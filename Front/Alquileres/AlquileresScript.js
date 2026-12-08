const url = 'https://localhost:7196/api';
const Empleado = JSON.parse(localStorage.getItem('empleado'))
let Alquileres = [];
let Cliente = {};
let Vehiculo = {};
let Alquiler = {};
let accion = 0;

async function CargarEstados() {
    const responseEstados = await fetch(`${url}/EstadoAlquiler`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
    })
    const dataEstados = await responseEstados.json();

    let Estados = dataEstados.entity;
    const cboxEstados = document.getElementById("cboxEstadoFiltro");

    Estados.forEach(estado => {
        let newOption = document.createElement("option");
        newOption.id = estado.id_estado_alquiler;
        newOption.textContent = estado.estado;
        cboxEstados.appendChild(newOption);
    });
}

async function CargarAlquileres() {


    try {
        const tabla = document.querySelector(".Alquileres-Tabla");
        tabla.innerHTML = `
    <tr class="Alquileres-Fila">
        <th>ID</th>
        <th>Monto</th>
        <th>Fec_Inicio</th>
        <th>Fec_Fin</th>
        <th>Cliente</th>
        <th>Estado</th>
        <th>Vehiculo</th>
        <th>Acciones</th>
    </tr>
    `;
        let docCliente = document.getElementById("textDocFiltro").value;
        let comboEstados = document.getElementById("cboxEstadoFiltro");
        let estado = comboEstados.options[comboEstados.selectedIndex].innerText;
        const responseAlquileres = await fetch(`${url}/Alquiler?docCliente=${docCliente}&estado=${estado}&idSucursal=${Empleado.id_sucursalNavigation.id_sucursal}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        })
        const dataAlquileres = await responseAlquileres.json();

        Swal.fire({
            title: 'AIR CNR',
            text: `${dataAlquileres.message}`,
            icon: 'info',
            showConfirmButton: true,
            background: '#f0f0ff',
            color: '#333'
        });

        if (!responseAlquileres.ok) {
            document.getElementById("tituloCantidadAlquileres").innerText = "Alquileres Totales: " + 0;
            return;
        }

        let contador = 0;

        Alquileres = dataAlquileres.entity;

        Alquileres.forEach(alquiler => {
            let fila = document.createElement("tr");
            fila.className = "Alquileres-Fila";

            fila.innerHTML = `
                            <td>${alquiler.id_alquiler}</td>
                            <td>${alquiler.monto}</td>
                            <td>${alquiler.fecha_inicio}</td>
                            <td>${alquiler.fecha_fin}</td>
                            <td>${alquiler.id_clienteNavigation.nombre}</td>
                            <td>${alquiler.id_estado_alquilerNavigation.estado}</td>
                            <td>${alquiler.id_vehiculoNavigation.id_tipo_vehiculoNavigation.tipo}</td>                         
                            <td>
                                <button class="botonListaAlquileres" title="Editar Alquiler" data-index="${contador}">✏️</button>
                                <button class="botonListaAlquileres" title="Confirmar Alquiler" data-index="${contador}">✅</button>
                                <button class="botonListaAlquileres" title="Cancelar Alquiler" data-index="${contador}">❌</button>
                            </td>
                        
                        `
            tabla.appendChild(fila);
            contador++;
        });

        document.getElementById("tituloCantidadAlquileres").innerText = "Alquileres Totales: " + Alquileres.length;
    }
    catch (error) {
        alert("Error inesperado: " + error);
    }



}

document.getElementById("btnBuscarAlquiler").addEventListener('click', async () => {
    const form = document.querySelector(".Alquileres-Botones")

    if (form.reportValidity()) {
        await CargarAlquileres();
    }
})


async function AlternarControles(bandera) {
    document.querySelectorAll(".botonListaAlquileres").forEach(boton => {
        boton.disabled = bandera;
    });
    document.getElementById("btnNuevoAlquiler").disabled = bandera;
    document.getElementById("btnBuscarAlquiler").disabled = bandera;
    document.getElementById("textDocFiltro").disabled = bandera;
    document.getElementById("cboxEstadoFiltro").disabled = bandera;
}


document.getElementById("btnNuevoAlquiler").addEventListener('click', async () => {
    await AlternarControles(true)
    accion = 1;
    document.getElementById("Nuevo-Alquiler-Title").innerText = "Nuevo Alquiler"
    document.querySelector(".Modificar-Alquiler").style.display = "flex";
    document.querySelector(".Modificar-Alquiler").scrollIntoView({ behavior: "smooth" });
    document.getElementById("btnConfirmarAlquiler").innerText = "Generar Alquiler";
    await CargarVehiculos();
})


let TiposDocumentos = [];
let TiposVehiculos = [];
let Marcas = [];

async function CargarCombos() {
    const cboxTiposDocumentos = document.getElementById("cboxTipoDocumento");
    const cboxTiposVehiculos = document.getElementById("cboxTipoVehiculo");
    const cboxMarcasVehiculos = document.getElementById("cboxMarcaVehiculo");

    const responseTiposDocumentos = await fetch(`${url}/TipoDoc`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
    })
    const dataTiposDocumentos = await responseTiposDocumentos.json();

    const responseTiposVehiculos = await fetch(`${url}/TipoVehiculo`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
    })
    const dataTiposVehiculos = await responseTiposVehiculos.json();

    const responseMarcasVehiculos = await fetch(`${url}/Marca`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
    })
    const dataMarcasVehiculos = await responseMarcasVehiculos.json();

    TiposDocumentos = dataTiposDocumentos.entity;
    TiposVehiculos = dataTiposVehiculos.entity;
    Marcas = dataMarcasVehiculos.entity;

    TiposDocumentos.forEach(tipodoc => {
        let newOption = document.createElement("option");
        newOption.value = tipodoc.id_tipo_documento
        newOption.innerText = tipodoc.tipo;
        cboxTiposDocumentos.appendChild(newOption);
    });

    TiposVehiculos.forEach(tipoVehiculo => {
        let newOption = document.createElement("option");
        newOption.value = tipoVehiculo.id_tipo_vehiculo;
        newOption.innerText = tipoVehiculo.tipo;
        cboxTiposVehiculos.appendChild(newOption);
    });

    Marcas.forEach(marca => {
        let newOption = document.createElement("option");
        newOption.value = marca.id_marca;
        newOption.innerText = marca.marca;
        cboxMarcasVehiculos.appendChild(newOption);
    });
}


async function CargarCliente() {
    try {
        const documento = document.getElementById("textCargarCliente").value;

        if (documento == "") {
            return;
        }

        const responseCliente = await fetch(`${url}/Cliente/Documento?documento=${documento}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        })
        const dataClientes = await responseCliente.json();

        if (!responseCliente.ok) {
            Swal.fire({
                title: 'AIR CNR',
                text: `${dataClientes.message}`,
                icon: 'error',
                showConfirmButton: true,
                background: '#f0f0ff',
                color: '#333'
            });
            return;
        }
        else {
            Cliente = dataClientes.entity;
        }

        const textNombreCliente = document.getElementById("textNombreCliente");
        const textDocumentoCliente = document.getElementById("textDocumentoCliente");
        const cboxTipoDocumentoCliente = document.getElementById("cboxTipoDocumento");
        const textCorreoCLiente = document.getElementById("textCorreoCliente");
        const textTelefonoCliente = document.getElementById("textTelefonoCliente");

        textNombreCliente.value = "";
        textDocumentoCliente.value = "";
        cboxTipoDocumentoCliente.selectedIndex = 0;
        textCorreoCLiente.value = "";
        textTelefonoCliente.value = "";

        textNombreCliente.value = Cliente.nombre;
        textDocumentoCliente.value = Cliente.documento;
        cboxTipoDocumentoCliente.value = Cliente.id_tipo_documentoNavigation.id_tipo_documento;

        Cliente.contactos.forEach(contacto => {
            if (contacto.id_tipo_contactoNavigation.id_tipo_contacto == 5) {
                textCorreoCLiente.value = contacto.contacto;
            }
            else if (contacto.id_tipo_contactoNavigation.id_tipo_contacto == 15) {
                textTelefonoCliente.value = contacto.contacto;
            }
        });
    }
    catch (error) {
        alert("Error inesperado: " + error);
    }
}

document.getElementById("btnCargarCliente").addEventListener('click', async () => {
    if (document.getElementById("textCargarCliente").value == "") {
        Swal.fire({
            title: 'AIR CNR',
            text: `Ingrese el numero de documento del cliente`,
            icon: 'error',
            showConfirmButton: true,
            background: '#f0f0ff',
            color: '#333'
        });
    }
    await CargarCliente();
})

async function CargarVehiculos() {

    try {
        const titulo = document.getElementById("listaTitulo");

        const responseVehiculos = await fetch(`${url}/Vehiculo/Sucursal/${Empleado.id_sucursalNavigation.id_sucursal}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        const dataVehiculos = await responseVehiculos.json();

        if (!responseVehiculos.ok) {
            titulo.innerText = 'No se encontraron Vehiculos'
            return;
        }


        Vehiculos = dataVehiculos.entity;
        const Lista = document.getElementById("tablaVehiculos")
        let contadorDisponibles = 0;
        let contador = 0;

        Vehiculos.forEach(vehiculo => {
            if (vehiculo.id_estado_vehiculoNavigation.id_estado_vehiculo == 5) {
                let row = document.createElement("tr");
                row.className = "Vehiculo"
                row.innerHTML = `<td><input id="${contador}" type="radio" name="rbtVehiculo"></td>
                                <td>${vehiculo.patente}</td>
                                <td>${vehiculo.modelo}</td>
                                <td>${vehiculo.valor_tasado}</td>
                                <td>${vehiculo.id_tipo_vehiculoNavigation.tipo}</td>
                                <td>${vehiculo.id_estado_vehiculoNavigation.estado_vehiculo}</td>
                                <td>${vehiculo.id_marcaNavigation.marca}</td>`

                contadorDisponibles++;
                Lista.appendChild(row);
            }
            contador++;
        });
        titulo.innerText = `Vehiculos Disponibles: ${contadorDisponibles}`;
        Lista.addEventListener("click", async function (e) {
            if (e.target && e.target.matches("input[type='radio'][name='rbtVehiculo']")) {            
                await CargarDatosVehiculo();
            }
        });

    }
    catch (error) {
        alert("Error inesperado: " + error);
    }
}

async function CargarDatosVehiculo() {

    const textPatenteVehiculo = document.getElementById("textPatenteVehiculo");
    const cboxTipoVehiculo = document.getElementById("cboxTipoVehiculo");
    const cboxMarcaVehiculo = document.getElementById("cboxMarcaVehiculo");
    const textModeloVehiculo = document.getElementById("textModeloVehiculo");
    const textValorTasadoVehiculo = document.getElementById("textValorTasadoVehiculo");

    const vehiculoSeleccionado = document.querySelector('input[name="rbtVehiculo"]:checked');

    Vehiculo = Vehiculos[vehiculoSeleccionado.id];

    textPatenteVehiculo.value = Vehiculo.patente;
    cboxTipoVehiculo.value = Vehiculo.id_tipo_vehiculoNavigation.id_tipo_vehiculo
    cboxMarcaVehiculo.value = Vehiculo.id_marcaNavigation.id_marca
    textModeloVehiculo.value = Vehiculo.modelo;
    textValorTasadoVehiculo.value = Vehiculo.valor_tasado
}

function ajustarValidacionDocumento(tipo) {
    const input = document.getElementById("textDocumentoCliente");

    switch (tipo) {
        case "Dni":
            input.maxLength = 8;
            input.pattern = "\\d{7,8}";
            input.title = "Ingresá un DNI válido de 7 a 8 dígitos";
            break;
        case "Cedula":
            input.maxLength = 8;
            input.pattern = "\\d{6,8}";
            input.title = "Ingresá una cédula válida de 6 a 8 dígitos";
            break;
        case "Pasaporte":
            input.maxLength = 9;
            input.pattern = "[A-Za-z0-9]{2,9}";
            input.title = "Ingresá un pasaporte válido de 2 a 9 caracteres alfanuméricos";
            break;
        case "Cuil":
        case "Cuit":
            input.maxLength = 13;
            input.pattern = "(20|23|24|27|30|33|34)-?\\d{8}-?\\d";
            input.title = "Ingresá un CUIL/CUIT válido: XX-XXXXXXXX-X";
            break;
    } // opcional: muestra el mensaje de ayuda al instante
}

document.getElementById("cboxTipoDocumento").addEventListener("change", function () {
    const tipoSeleccionado = this.options[this.selectedIndex].text;
    ajustarValidacionDocumento(tipoSeleccionado);
});



async function GuardarAlquiler(accion) {
    try {
        let ClienteAlquiler = {};


        const textNombreCliente = document.getElementById("textNombreCliente");
        const textDocumentoCliente = document.getElementById("textDocumentoCliente");
        const cboxTipoDocumentoCliente = document.getElementById("cboxTipoDocumento");
        const textCorreoCLiente = document.getElementById("textCorreoCliente");
        const textTelefonoCliente = document.getElementById("textTelefonoCliente");

        let ContactoMail = {};
        let ContactoTelefono = {};

        if (Cliente.id_cliente > 0) {
            ClienteAlquiler.id_cliente = Cliente.id_cliente


            Cliente.contactos.forEach(contacto => {
                if (contacto.id_tipo_contactoNavigation.id_tipo_contacto == 5) {
                    ContactoMail.id_contacto = contacto.id_contacto;
                    ContactoMail.id_tipo_contacto = 5
                    ContactoMail.contacto = textCorreoCLiente.value;
                }
                else if (contacto.id_tipo_contactoNavigation.id_tipo_contacto == 15) {
                    ContactoTelefono.id_contacto = contacto.id_contacto;
                    ContactoTelefono.id_tipo_contacto = 15
                    ContactoTelefono.contacto = textTelefonoCliente.value;
                }
            });
        }
        else if (Alquiler.id_clienteNavigation && Alquiler.id_clienteNavigation.id_cliente > 0) {
            ClienteAlquiler.id_cliente = Alquiler.id_clienteNavigation.id_cliente

            Alquiler.id_clienteNavigation.contactos.forEach(contacto => {
                if (contacto.id_tipo_contactoNavigation.id_tipo_contacto == 5) {
                    ContactoMail.id_contacto = contacto.id_contacto;
                    ContactoMail.id_tipo_contacto = 5
                    ContactoMail.contacto = textCorreoCLiente.value;
                }
                else if (contacto.id_tipo_contactoNavigation.id_tipo_contacto == 15) {
                    ContactoTelefono.id_contacto = contacto.id_contacto;
                    ContactoTelefono.id_tipo_contacto = 15
                    ContactoTelefono.contacto = textTelefonoCliente.value;
                }
            });
        }
        else {
            ClienteAlquiler.id_cliente = 0;

            ContactoMail.id_contacto = 0;
            ContactoMail.id_tipo_contacto = 5
            ContactoMail.contacto = textCorreoCLiente.value;
            ContactoTelefono.id_contacto = 0;
            ContactoTelefono.id_tipo_contacto = 15
            ContactoTelefono.contacto = textTelefonoCliente.value;
        }
        ClienteAlquiler.nombre = textNombreCliente.value;
        ClienteAlquiler.documento = textDocumentoCliente.value;
        ClienteAlquiler.id_tipo_documento = cboxTipoDocumentoCliente.value;
        let Contactos = [];


        Contactos.push(ContactoMail);
        Contactos.push(ContactoTelefono);

        const dateTimeInicioAlquiler = document.getElementById("dateTimeInicioAlquiler");
        const dateTimeFinAlquiler = document.getElementById("dateTimeFinAlquiler");


        ClienteAlquiler.contactos = Contactos;

        if (accion == 1) {
            Alquiler.id_alquiler = 0;
        }
        Alquiler.id_clienteNavigation = ClienteAlquiler;
        Alquiler.fecha_inicio = dateTimeInicioAlquiler.value;
        Alquiler.fecha_fin = dateTimeFinAlquiler.value;
        Alquiler.id_vehiculo = Vehiculo.id_vehiculo;
        Alquiler.id_sucursal = Empleado.id_sucursalNavigation.id_sucursal

        let MontoBase = 0;

        switch (Vehiculo.id_tipo_vehiculoNavigation.id_tipo_vehiculo) {
            case 5:
                MontoBase = 16000;
                break;
            case 15:
                MontoBase = 22000;
                break;
            case 25:
                MontoBase = 28000;
                break;
            case 35:
                MontoBase = 35000;
                break;
        }

        const msPorHora = 1000 * 60 * 60;
        const horas = Math.ceil((new Date(Alquiler.fecha_fin) - new Date(Alquiler.fecha_inicio)) / msPorHora);

        const tarifaPorHora = MontoBase / 24;

        Alquiler.monto = tarifaPorHora * horas;


        let responseAlquiler = null;
        let dataAlquiler = null;

        if (accion == 1) {
            responseAlquiler = await fetch(`${url}/Alquiler`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify(Alquiler)
            })

            dataAlquiler = await responseAlquiler.json();

        }
        else if (accion == 2) {
            responseAlquiler = await fetch(`${url}/Alquiler`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify(Alquiler)
            })

            dataAlquiler = await responseAlquiler.json();
        }

        if (responseAlquiler.ok) {
            Swal.fire({
                title: 'AIR CNR',
                text: `${dataAlquiler.message}`,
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
                text: `${dataAlquiler.message}`,
                icon: 'error',
                showConfirmButton: true,
                background: '#f0f0ff',
                color: '#333'
            });
        }
    }
    catch (error) {
        alert("Error inesperado: " + error);
    }
}

document.getElementById("btnConfirmarAlquiler").addEventListener('click', async () => {
    const form = document.querySelector(".Formulario-Alquiler")


    if (accion == 0) {
        document.querySelector(".Alquileres").scrollIntoView({ behavior: "smooth" });
        Swal.fire({
            title: 'AIR CNR',
            text: `Seleccione una Accion para Generar Nuevo Alquiler o Editar uno Existente`,
            icon: 'info',
            showConfirmButton: true,
            background: '#f0f0ff',
            color: '#333'
        });
        return;
    }
    if (form.reportValidity()) {
        if (Vehiculo.id_vehiculo == 0 || document.getElementById("textPatenteVehiculo").value == "") {
            Swal.fire({
                title: 'AIR CNR',
                text: `Seleccione un Vehiculo para el Alquiler`,
                icon: 'info',
                showConfirmButton: true,
                background: '#f0f0ff',
                color: '#333'
            });
            return;
        }
        if (accion == 1) {
            if (confirm("¿Generar Nuevo Alquiler?")) {
                GuardarAlquiler(1);
            }
        }
        else if (accion == 2) {
            if (confirm("¿Editar Alquiler?")) {
                GuardarAlquiler(2);
            }
        }
    }
})

document.getElementById("btnCancelarAlquiler").addEventListener('click', async () => {
    if (accion == 1) {
        if (confirm("¿Cancelar Generacion de Alquiler?")) {
            window.location.reload();
        }
    }
    else if (accion == 2) {
        if (confirm("¿Cancelar Edicion de Alquiler?")) {
            window.location.reload();
        }
    }
})


document.addEventListener('click', async function (e) {
    const boton = e.target.closest("button[data-index]");
    if (!boton) { return; }

    const index = parseInt(boton.dataset.index);
    Alquiler = Alquileres[index];
    if (boton.title === "Editar Alquiler") {
        if (Alquiler.id_estado_alquilerNavigation.id_estado_alquiler == 15 || Alquiler.id_estado_alquilerNavigation.id_estado_alquiler == 35
            || Alquiler.id_estado_alquilerNavigation.id_estado_alquiler == 5 || Alquiler.id_estado_alquilerNavigation.id_estado_alquiler == 45 ||
            Alquiler.id_estado_alquilerNavigation.id_estado_alquiler == 55) {
            Swal.fire({
                title: 'AIR CNR',
                text: `Un alquiler confirmado, cancelado, en curso, vencido o finalizado no puede ser editado`,
                icon: 'info',
                showConfirmButton: true,
                background: '#f0f0ff',
                color: '#333'
            });
            return;
        }
        else {
            AlternarControles(true)
            accion = 2;
            document.getElementById("Nuevo-Alquiler-Title").innerText = "Editar Alquiler ID: " + Alquiler.id_alquiler;
            document.querySelector(".Modificar-Alquiler").style.display = "flex";
            document.querySelector(".Modificar-Alquiler").scrollIntoView({ behavior: "smooth" });
            document.getElementById("btnConfirmarAlquiler").innerText = "Editar Alquiler";
            await CargarVehiculos();
            await CargarDatosAlquiler();
        }
    } else if (boton.title === "Confirmar Alquiler") {
        if (confirm("¿Confirmar Alquiler?")) {
            await ConfirmarAlquiler();
        }
    } else if (boton.title === "Cancelar Alquiler") {
        if (confirm("¿Cancelar Alquiler?")) {
            await CancelarAlquiler();
        }
    }

})

async function CargarDatosAlquiler() {

    const textNombreCliente = document.getElementById("textNombreCliente");
    const textDocumentoCliente = document.getElementById("textDocumentoCliente");
    const cboxTipoDocumentoCliente = document.getElementById("cboxTipoDocumento");
    const textCorreoCLiente = document.getElementById("textCorreoCliente");
    const textTelefonoCliente = document.getElementById("textTelefonoCliente");

    textNombreCliente.value = Alquiler.id_clienteNavigation.nombre;
    textDocumentoCliente.value = Alquiler.id_clienteNavigation.documento;
    cboxTipoDocumentoCliente.value = Alquiler.id_clienteNavigation.id_tipo_documentoNavigation.id_tipo_documento;

    Alquiler.id_clienteNavigation.contactos.forEach(contacto => {
        if (contacto.id_tipo_contactoNavigation.id_tipo_contacto == 5) {
            textCorreoCLiente.value = contacto.contacto;
        }
        else if (contacto.id_tipo_contactoNavigation.id_tipo_contacto == 15) {
            textTelefonoCliente.value = contacto.contacto;
        }
    });

    const dateTimeInicioAlquiler = document.getElementById("dateTimeInicioAlquiler");
    const dateTimeFinAlquiler = document.getElementById("dateTimeFinAlquiler");

    dateTimeInicioAlquiler.value = formatearParaDatetimeLocal(Alquiler.fecha_inicio);
    dateTimeFinAlquiler.value = formatearParaDatetimeLocal(Alquiler.fecha_fin);

    const textPatenteVehiculo = document.getElementById("textPatenteVehiculo");
    const cboxTipoVehiculo = document.getElementById("cboxTipoVehiculo");
    const cboxMarcaVehiculo = document.getElementById("cboxMarcaVehiculo");
    const textModeloVehiculo = document.getElementById("textModeloVehiculo");
    const textValorTasadoVehiculo = document.getElementById("textValorTasadoVehiculo");

    Vehiculo = Alquiler.id_vehiculoNavigation;
    textPatenteVehiculo.value = Alquiler.id_vehiculoNavigation.patente;
    cboxTipoVehiculo.value = Alquiler.id_vehiculoNavigation.id_tipo_vehiculoNavigation.id_tipo_vehiculo
    cboxMarcaVehiculo.value = Alquiler.id_vehiculoNavigation.id_marcaNavigation.id_marca
    textModeloVehiculo.value = Alquiler.id_vehiculoNavigation.modelo;
    textValorTasadoVehiculo.value = Alquiler.id_vehiculoNavigation.valor_tasado;

}


async function ConfirmarAlquiler() {
    try {
        responseAlquiler = await fetch(`${url}/Alquiler/${Alquiler.id_alquiler}?estado=Confirmado`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        })

        dataAlquiler = await responseAlquiler.json();

        if (responseAlquiler.ok) {
            Swal.fire({
                title: 'AIR CNR',
                text: `${dataAlquiler.message}`,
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
                text: `${dataAlquiler.message}`,
                icon: 'error',
                showConfirmButton: true,
                background: '#f0f0ff',
                color: '#333'
            });
        }
    }
    catch (error) {
        alert("Error inesperado: " + error);
    }
}

async function CancelarAlquiler() {
    try {
        responseAlquiler = await fetch(`${url}/Alquiler/${Alquiler.id_alquiler}?estado=Cancelado`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        })

        dataAlquiler = await responseAlquiler.json();

        if (responseAlquiler.ok) {
            Swal.fire({
                title: 'AIR CNR',
                text: `${dataAlquiler.message}`,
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
                text: `${dataAlquiler.message}`,
                icon: 'error',
                showConfirmButton: true,
                background: '#f0f0ff',
                color: '#333'
            });
        }
    }
    catch (error) {
        alert("Error inesperado: " + error);
    }
}


function formatearParaDatetimeLocal(fechaISO) {
    const fecha = new Date(fechaISO);
    const yyyy = fecha.getFullYear();
    const mm = String(fecha.getMonth() + 1).padStart(2, '0');
    const dd = String(fecha.getDate()).padStart(2, '0');
    const hh = String(fecha.getHours()).padStart(2, '0');
    const min = String(fecha.getMinutes()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
}
