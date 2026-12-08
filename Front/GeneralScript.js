async function CargarDatosEmpleado() {
    const empleadoString = localStorage.getItem('empleado');
    if (!empleadoString) return;

    const Empleado = JSON.parse(empleadoString);
    const nombre = Empleado?.nombre?.trim() || "Usuario";
    const primeraPalabra = nombre.split(/\s+/)[0];
    const inicial = nombre.charAt(0).toUpperCase();

    // Actualizar todos los elementos con clase TituloPestaña
    document.querySelectorAll(".TituloPestaña").forEach(el => {
        el.innerText = "Bienvenido/a " + primeraPalabra;
    });

    // Actualizar todos los elementos con clase Perfil
    document.querySelectorAll(".Perfil").forEach(el => {
        el.innerText = inicial;
    });
}

setTimeout(async () => {
    const token = localStorage.getItem('token');

    try {
        const response = await fetch(`${url}/ValidarToken`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            localStorage.removeItem('token');
            Swal.fire({
                title: 'AIR CNR',
                text: `Sesion Expirada`,
                icon: 'info',
                showConfirmButton: true,
                background: '#f0f0ff',
                color: '#333'
            }).then(() => {
                window.location.replace("../Login/Login.html");
            });
        }
    } catch (error) {
        console.error("Error al verificar token:", error);
        localStorage.removeItem('token');
        window.location.replace("../Login/Login.html");
    }
}, 6000);


function CerrarSesion() {
    try {
        if (confirm("¿Seguro que desea cerrar sesion?")) {
            localStorage.clear();

            Swal.fire({
                title: 'AIR CNR',
                text: `Sesion cerrada con exito`,
                icon: 'info',
                showConfirmButton: true,
                background: '#f0f0ff',
                color: '#333'
            }).then(() => {
                window.location.replace("../Login/Login.html");
            });
        }
    }
    catch (error) {
        alert("Error inesperado: " + error);
    }
}

async function CargarComboModal() {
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
        const TiposDoc = dataTiposDocumentos.entity;
        const cboxTipoDocumento = document.getElementById("cboxTipoDoc");
        cboxTipoDocumento.innerHTML = "";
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

async function CargarDatosEmpleadoModal() {
    const Empleado = JSON.parse(localStorage.getItem('empleado'))

    document.getElementById("textNombre").value = Empleado.nombre;
    document.getElementById("textLegajo").value = Empleado.legajo;
    document.getElementById("cboxTipoDoc").value = Empleado.id_tipo_documentoNavigation.id_tipo_documento;
    document.getElementById("textDocumento").value = Empleado.documento;
    document.getElementById("textUsuario").value = Empleado.id_usuarioNavigation.usuario;
    document.getElementById("textPassword").value = Empleado.id_usuarioNavigation.contraseña;
}

function ajustarValidacionDocumento(tipo) {
    const input = document.getElementById("textDocumento");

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

document.getElementById("cboxTipoDoc").addEventListener("change", function () {
    const tipoSeleccionado = this.options[this.selectedIndex].text;
    ajustarValidacionDocumento(tipoSeleccionado);
});

document.getElementById("dialogConfigCuenta").addEventListener("toggle", async () => {
    await CargarComboModal();
    await CargarDatosEmpleadoModal();
    const select = document.getElementById("cboxTipoDoc");
    const tipoSeleccionado = select.options[select.selectedIndex].text;
    ajustarValidacionDocumento(tipoSeleccionado);
})


async function ConfigurarCuenta() {
    try {
        const Empleado = JSON.parse(localStorage.getItem('empleado'))

        Empleado.nombre = document.getElementById("textNombre").value;
        Empleado.legajo = document.getElementById("textLegajo").value;
        Empleado.documento = document.getElementById("textDocumento").value;
        Empleado.id_tipo_documento = document.getElementById("cboxTipoDoc").value;
        Empleado.id_usuarioNavigation.usuario = document.getElementById("textUsuario").value;
        Empleado.id_usuarioNavigation.contraseña = document.getElementById("textPassword").value;

        const responseEmpleado = await fetch(`${url}/Auth/ConfigCuenta`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify(Empleado)
        })
        const dataEmpleado = await responseEmpleado.json();

        if (responseEmpleado.ok) {
            document.getElementById('dialogConfigCuenta').close()
            Swal.fire({
                title: 'AIR CNR',
                text: `${dataEmpleado.message}`,
                icon: 'success',
                showConfirmButton: true,
                background: '#f0f0ff',
                color: '#333'
            }).then(() => {
                Empleado.id_tipo_documentoNavigation.id_tipo_documento = Empleado.id_tipo_documento;
                localStorage.setItem('empleado', JSON.stringify(Empleado));
                window.location.reload();
            });
        }
        else {
            document.getElementById('dialogConfigCuenta').close()
            Swal.fire({
                title: 'AIR CNR',
                text: `${dataEmpleado.message}`,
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

document.getElementById("btnAceptarConfig").addEventListener('click', async () => {
    const form = document.getElementById("formConfigCuenta");
    if (form.reportValidity()) {
        if (confirm("¿Seguro que desea cambiar los datos de la cuenta?")) {
            await ConfigurarCuenta();
        }
    }
})

