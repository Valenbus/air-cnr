const url = 'https://localhost:7196/api';
const Empleado = JSON.parse(localStorage.getItem('empleado'))
let Cliente = {};
let accion = 0;
let TiposDoc = [];

function AlternarControles(bandera) {
    document.getElementById("btnAgregarCliente").disabled = bandera;
    document.getElementById("btnEditarCliente").disabled = bandera;
    document.getElementById("textNombreCliente").disabled = !bandera;
    document.getElementById("textDocumentoCliente").disabled = !bandera;
    document.getElementById("cboxTipoDocumento").disabled = !bandera;
    document.getElementById("textTelefonoCliente").disabled = !bandera;
    document.getElementById("textCorreoCliente").disabled = !bandera;
    document.getElementById("btnGuardarCliente").disabled = !bandera;
    document.getElementById("btnCancelarCliente").disabled = !bandera;
}

document.getElementById("btnAgregarCliente").addEventListener("click", function () {
    AlternarControles(true);
    Cliente = {};
    accion = 1;
    document.querySelector(".Form-Cliente-Content").reset();
});

document.getElementById("btnCancelarCliente").addEventListener("click", function () {
    AlternarControles(false);
    Cliente = {};
    document.querySelector(".Form-Cliente-Content").reset();
});

async function CargarTiposDocumentos() {
    try {
        const responseTiposDocumentos = await fetch(`${url}/TipoDoc`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        })
        const dataTiposDocumentos = await responseTiposDocumentos.json();
        if (!responseTiposDocumentos.ok) {
            alert(dataTiposDocumentos.message);
            return;
        }
        TiposDoc = dataTiposDocumentos.entity;
        const cboxTipoDocumento = document.getElementById("cboxTipoDocumento");
        TiposDoc.forEach(tipo => {
            const newOption = document.createElement("option");
            newOption.value = tipo.id_tipo_documento;
            newOption.innerText = tipo.tipo;
            cboxTipoDocumento.appendChild(newOption);
        });
    } catch (error) {
        alert("Error inesperado: " + error);
    }
}

async function CargarClientePorDocumento() {
    const documentoFiltro = document.getElementById("textDocumentoFiltro").value;

    if (document.getElementById("textDocumentoFiltro").value === "") {
        Swal.fire({
            title: 'AIR CNR',
            text: `Ingrese un documento`,
            icon: 'info',
            showConfirmButton: true,
            background: '#f0f0ff',
            color: '#333'
        });
        document.getElementById('miDialogo').close()
        return;
    }

    try {
        const responseCliente = await fetch(`${url}/Cliente/Documento?documento=${documentoFiltro}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        })
        const dataCliente = await responseCliente.json();

        if (!responseCliente.ok) {
            document.getElementById('miDialogo').close()
            Swal.fire({
                title: 'AIR CNR',
                text: `${dataCliente.message}`,
                icon: 'error',
                showConfirmButton: true,
                background: '#f0f0ff',
                color: '#333'
            });
            return;
        }
        else {
            Swal.fire({
                title: 'AIR CNR',
                text: `${dataCliente.message}`,
                icon: 'success',
                showConfirmButton: true,
                background: '#f0f0ff',
                color: '#333'
            });
            AlternarControles(true);
            accion = 2;
            document.getElementById('miDialogo').close()
        }
        Cliente = dataCliente.entity;
        document.getElementById("textNombreCliente").value = Cliente.nombre;
        document.getElementById("textDocumentoCliente").value = Cliente.documento;
        document.getElementById("cboxTipoDocumento").value = Cliente.id_tipo_documentoNavigation.id_tipo_documento;
        Cliente.contactos.forEach(contacto => {
            if (contacto.id_tipo_contactoNavigation.id_tipo_contacto == 5) {
                document.getElementById("textCorreoCliente").value = contacto.contacto;
            }
            else if (contacto.id_tipo_contactoNavigation.id_tipo_contacto == 15) {
                document.getElementById("textTelefonoCliente").value = contacto.contacto;
            }
        });
        AlternarControles(true);
    }
    catch (error) {
        alert("Error inesperado: " + error);
    }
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


async function GuardarCliente() {

    try {
        if (!document.querySelector(".Form-Cliente-Content").reportValidity()) {
            return;
        }

        if (!confirm("¿Estás seguro de guardar los cambios?")) {
            return;
        }

        const NuevoCliente = {};
        const textNombreCliente = document.getElementById("textNombreCliente");
        const textDocumentoCliente = document.getElementById("textDocumentoCliente");
        const cboxTipoDocumentoCliente = document.getElementById("cboxTipoDocumento");
        const textCorreoCLiente = document.getElementById("textCorreoCliente");
        const textTelefonoCliente = document.getElementById("textTelefonoCliente");

        let ContactoMail = {};
        let ContactoTelefono = {};

        if (accion == 2) {
            NuevoCliente.id_cliente = Cliente.id_cliente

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
        else {
            NuevoCliente.id_cliente = 0;
            ContactoMail.id_contacto = 0;
            ContactoMail.id_tipo_contacto = 5
            ContactoMail.contacto = textCorreoCLiente.value;
            ContactoTelefono.id_contacto = 0;
            ContactoTelefono.id_tipo_contacto = 15
            ContactoTelefono.contacto = textTelefonoCliente.value;
        }
        NuevoCliente.nombre = textNombreCliente.value;
        NuevoCliente.documento = textDocumentoCliente.value;
        NuevoCliente.id_tipo_documento = cboxTipoDocumentoCliente.value;
        let Contactos = [];



        Contactos.push(ContactoMail);
        Contactos.push(ContactoTelefono);

        NuevoCliente.contactos = Contactos;

        if (accion == 1) {
            const responseCliente = await fetch(`${url}/Cliente`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify(NuevoCliente)
            });
            const dataCliente = await responseCliente.json();
            if (responseCliente.ok) {
                Swal.fire({
                    title: 'AIR CNR',
                    text: `${dataCliente.message}`,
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
                    text: `${dataCliente.message}`,
                    icon: 'error',
                    showConfirmButton: true,
                    background: '#f0f0ff',
                    color: '#333'
                });
            }
        }
        else if (accion == 2) {
            const responseCliente = await fetch(`${url}/Cliente`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify(NuevoCliente)
            });
            const dataCliente = await responseCliente.json();
            if (responseCliente.ok) {
                Swal.fire({
                    title: 'AIR CNR',
                    text: `${dataCliente.message}`,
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
                    text: `${dataCliente.message}`,
                    icon: 'error',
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

document.getElementById("btnGuardarCliente").addEventListener("click", async () => {
    await GuardarCliente();
});

document.getElementById("btnAceptarBusqueda").addEventListener("click", async () => {
    await CargarClientePorDocumento();
});