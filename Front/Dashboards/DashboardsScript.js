const url = 'https://localhost:7196/api';

async function DashboardSucursales() {
    const ctx = document.getElementById('graficoSucursal').getContext('2d');

    try {
        const responseSucursales = await fetch(`${url}/Dashboards/Sucursales`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        })

        const dataSucursales = await responseSucursales.json();

        const h3Error = document.getElementById("graficoSucursalMensajeError")

        if (!responseSucursales.ok) {
            document.getElementById("graficoSucursalMensajeError").textContent = dataSucursales.message;
            return;
        }

        const labels = dataSucursales.entity.map(item => item.sucursal);
        const valores = dataSucursales.entity.map(item => item.cantAlquileres);

        new Chart(ctx, {
            type: 'bar', // También podés usar 'pie', 'line', 'doughnut', etc.
            data: {
                labels: labels,
                datasets: [{
                    label: 'Alquileres por Sucursal',
                    data: valores,
                    backgroundColor: [
                        '#3A3F92', '#C5B4E3', '#A8C5D1', '#D8B4DD'
                    ],
                    borderRadius: 5
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true
                    },
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
    catch (error) {
        alert("Error inesperado: " + error);
    }
}

async function DashboardTiposVehiculos() {
    const ctx = document.getElementById('graficoTiposVehiculos').getContext('2d');

    try {
        const responseTiposVehiculos = await fetch(`${url}/Dashboards/TiposVehiculo`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        })

        const dataTiposVehiculos = await responseTiposVehiculos.json();

        if (!responseTiposVehiculos.ok) {
            document.getElementById("graficoTiposVehiculosMensajeError").textContent = dataTiposVehiculos.message;
            return;
        }

        const labels = dataTiposVehiculos.entity.map(item => item.tipoVehiculo);
        const valores = dataTiposVehiculos.entity.map(item => item.cantAlquileres);

        new Chart(ctx, {
            type: 'polarArea',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Tipos de Vehiculos mas Alquilados',
                    data: valores,
                    backgroundColor: [
                        '#4A6CF7', '#7C3AED', '#60A5FA', '#D946EF'
                    ],
                    borderRadius: 5
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true
                    },
                    legend: {
                        display: false
                    },
                    datalabels: {
                        color: '#000', // Color del texto
                        formatter: function (value, context) {
                            return context.chart.data.labels[context.dataIndex];
                        },
                        font: {
                            weight: 'bold',
                            size: 14
                        }
                    }
                }
            },
            plugins: [ChartDataLabels]
        });

    }
    catch (error) {
        alert("Error inesperado: " + error);
    }
}



async function DashboardClientesAnual() {
    const ctx = document.getElementById('graficoClientes').getContext('2d');

    try {
        const responseClientes = await fetch(`${url}/Dashboards/Clientes`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        })

        const dataClientes = await responseClientes.json();

        if (!responseClientes.ok) {
            document.getElementById("graficoClientesMensajeError").textContent = dataClientes.message;
            return;
        }

        const labels = dataClientes.entity.map(item => item.año);
        const valores = dataClientes.entity.map(item => item.cantAlquileres);
        const clientes = dataClientes.entity.map(item => item.cliente);

        new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Alquileres del Cliente Top',
                    data: valores,
                    backgroundColor: '#00a6ffff',
                    borderColor: '#00c2ff',
                    borderWidth: 2,
                    fill: false
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true
                    },
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: function (context) {
                                const index = context.dataIndex;
                                return `${clientes[index]}: ${context.raw} alquileres`;
                            }
                        }
                    },
                    datalabels: {
                        align: 'top',
                        anchor: 'end',
                        formatter: function (value, context) {
                            return clientes[context.dataIndex]; // muestra el nombre del cliente
                        },
                        font: {
                            weight: 'bold',
                            size: 12
                        },
                        color: '#333'
                    }
                },
                scales: {
                    x: {
                        title: {
                            display: true,
                            text: 'Año'
                        }
                    },
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Cantidad de Alquileres'
                        }
                    }
                }
            },
            plugins: [ChartDataLabels]
        });

    }
    catch (error) {
        alert("Error inesperado: " + error);
    }
}
