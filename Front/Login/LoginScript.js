const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

registerBtn.addEventListener('click', () => {
    container.classList.add("active");
});

loginBtn.addEventListener('click', () => {
    container.classList.remove("active");
});

const url = 'https://localhost:7196/api';
let TiposDoc = [];
let Sucursales = [];

async function CargarCombos() {
    const cboxTipoDoc = document.getElementById("cboxTipoDoc");
    const cboxSucursal = document.getElementById("cboxSucursal");

    const responseDocs = await fetch("https://localhost:7196/api/TipoDoc");
    const dataDocs = await responseDocs.json();
    TiposDoc = dataDocs.entity;

    TiposDoc.forEach(doc => {
        let newOption = document.createElement("option");
        newOption.value = doc.id_tipo_documento;
        newOption.innerText = doc.tipo;
        cboxTipoDoc.appendChild(newOption);
    });

    const responseSucursales = await fetch("https://localhost:7196/api/Sucursal");
    const dataSucursales = await responseSucursales.json();
    Sucursales = dataSucursales.entity;

    Sucursales.forEach(sucursal => {
        let newOption = document.createElement("option");
        newOption.value = sucursal.id_sucursal;
        newOption.innerText = sucursal.descripcion;
        cboxSucursal.appendChild(newOption);
    });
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




async function RegistrarEmpleado() {

    if (document.getElementById("textPassword").value !=
        document.getElementById("textPasswordConfirm").value) {
        Swal.fire({
            title: 'AIR CNR',
            text: `Las contraseñas deben coincidir`,
            icon: 'error',
            footer: `¡Intente Nuevamente!`,
            showConfirmButton: true,
            background: '#f0f0ff',
            color: '#333'
        });
        return;
    }

    let Empleado = {};

    Empleado.id_empleado = 0;
    Empleado.legajo = parseInt(document.getElementById("textLegajo").value);
    Empleado.nombre = document.getElementById("textNombre").value;
    Empleado.documento = document.getElementById("textDocumento").value;
    const comboSucursales = document.getElementById("cboxSucursal");
    const comboTiposDoc = document.getElementById("cboxTipoDoc");
    Empleado.id_sucursal = parseInt(comboSucursales.options[comboSucursales.selectedIndex].value);
    Empleado.id_tipo_documento = parseInt(comboTiposDoc.options[comboTiposDoc.selectedIndex].value);
    Empleado.id_usuarioNavigation = {
        id_usuario: 0,
        usuario: document.getElementById("textUsuario").value,
        contraseña: document.getElementById("textPassword").value
    }


    try {
        const responseEmpleado = await fetch(`${url}/Auth/Register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(Empleado)
        });
        const dataEmpleado = await responseEmpleado.json();


        if (responseEmpleado.ok) {
            Swal.fire({
                title: 'AIR CNR',
                text: `${dataEmpleado.message}`,
                icon: 'success',
                footer: `¡Bienvenido ${Empleado.nombre}!`,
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
                text: `${dataEmpleado.message}`,
                icon: 'error',
                footer: `¡Intente Nuevamente!`,
                showConfirmButton: true,
                background: '#f0f0ff',
                color: '#333'
            });
        }
    }
    catch (error) {
        alert("Error Inesperado: " + error);
    }

}

document.querySelector(".form-registro").addEventListener("submit", function (e) {
    e.preventDefault();

    if (this.reportValidity()) {
        RegistrarEmpleado();
    }
});



async function Loguearse() {
    const textUsuario = document.getElementById("textUsuarioLogin");
    const textContraseña = document.getElementById("textContraseñaLogin");

    let Usuario = {};

    Usuario.id_usuario = 0;
    Usuario.usuario = textUsuario.value;
    Usuario.contraseña = textContraseña.value;

    try {
        const responseLogin = await fetch(`${url}/Auth/Login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(Usuario)
        })
        const dataLogin = await responseLogin.json();

        if (responseLogin.ok) {

            Swal.fire({
                title: 'AIR CNR',
                text: `${dataLogin.message}`,
                icon: 'success',
                footer: `¡Bienvenido de Nuevo ${dataLogin.entity.empleado.nombre}!`,
                showConfirmButton: true,
                background: '#f0f0ff',
                color: '#333'
            }).then(() => {
                const token = dataLogin.entity.token;
                const empleado = dataLogin.entity.empleado;

                localStorage.setItem('token', token);
                localStorage.setItem('empleado', JSON.stringify(empleado));

                window.location.replace("../Principal/PaginaPrincipal.html");
            });
        }
        else {
            Swal.fire({
                title: 'AIR CNR',
                text: `${dataLogin.message}`,
                icon: 'error',
                footer: 'Intente Nuevamente',
                showConfirmButton: true,
                background: '#f0f0ff',
                color: '#333'
            });
        }
    }
    catch (error) {
        alert('Error Inesperado: ' + error);
    }
}

document.getElementById("signIn").addEventListener('click', () => {
    Loguearse();
})