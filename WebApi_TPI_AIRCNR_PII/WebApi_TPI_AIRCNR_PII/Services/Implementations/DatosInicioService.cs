using WebApi_TPI_AIRCNR_PII.DTOs;
using WebApi_TPI_AIRCNR_PII.Helper;
using WebApi_TPI_AIRCNR_PII.Models;
using WebApi_TPI_AIRCNR_PII.Repositories.Interfaces;
using WebApi_TPI_AIRCNR_PII.Services.Interfaces;

namespace WebApi_TPI_AIRCNR_PII.Services.Implementations
{
    public class DatosInicioService : IDatosInicioService
    {

        private readonly IDatosInicioRepository _repo;

        public DatosInicioService(IDatosInicioRepository repo)
        {
            _repo = repo;
        }

        private AlquilerDTO MapToDTO(Alquiler a)
        {
            return new AlquilerDTO
            {
                id_alquiler = a.id_alquiler,
                fecha_fin = a.fecha_fin,
                fecha_inicio = a.fecha_inicio,
                id_clienteNavigation = new ClienteDTO
                {
                    id_cliente = a.id_clienteNavigation.id_cliente,
                    documento = a.id_clienteNavigation.documento,
                    nombre = a.id_clienteNavigation.nombre,
                    id_tipo_documentoNavigation = new TipoDocDTO
                    {
                        id_tipo_documento = a.id_clienteNavigation.id_tipo_documentoNavigation.id_tipo_documento,
                        tipo = a.id_clienteNavigation.id_tipo_documentoNavigation.tipo
                    },
                    Contactos = a.id_clienteNavigation.Contactos.Select(c => new ContactoDTO
                    {
                        contacto = c.contacto,
                        id_tipo_contactoNavigation = new TipoContactoDTO
                        {
                            id_tipo_contacto = c.id_tipo_contactoNavigation.id_tipo_contacto,
                            tipo = c.id_tipo_contactoNavigation.tipo
                        },
                        id_contacto = c.id_contacto
                    }).ToList()
                },
                monto = a.monto,
                id_sucursalNavigation = new SucursalDTO
                {
                    id_sucursal = a.id_sucursalNavigation.id_sucursal,
                    descripcion = a.id_sucursalNavigation.descripcion
                },
                id_vehiculoNavigation = new VehiculoDTO
                {
                    id_vehiculo = a.id_vehiculoNavigation.id_vehiculo,
                    modelo = a.id_vehiculoNavigation.modelo,
                    patente = a.id_vehiculoNavigation.patente,
                    valor_tasado = a.id_vehiculoNavigation.valor_tasado,
                    id_sucursalNavigation = new SucursalDTO
                    {
                        id_sucursal = a.id_vehiculoNavigation.id_sucursalNavigation.id_sucursal,
                        descripcion = a.id_vehiculoNavigation.id_sucursalNavigation.descripcion
                    },
                    id_estado_vehiculoNavigation = new EstadoVehiculoDTO
                    {
                        id_estado_vehiculo = a.id_vehiculoNavigation.id_estado_vehiculoNavigation.id_estado_vehiculo,
                        estado_vehiculo = a.id_vehiculoNavigation.id_estado_vehiculoNavigation.estado_vehiculo
                    },
                    id_marcaNavigation = new MarcaDTO
                    {
                        id_marca = a.id_vehiculoNavigation.id_marcaNavigation.id_marca,
                        marca = a.id_vehiculoNavigation.id_marcaNavigation.marca
                    },
                    id_tipo_vehiculoNavigation = new TipoVehiculoDTO
                    {
                        id_tipo_vehiculo = a.id_vehiculoNavigation.id_tipo_vehiculoNavigation.id_tipo_vehiculo,
                        tipo = a.id_vehiculoNavigation.id_tipo_vehiculoNavigation.tipo
                    }
                },
                id_estado_alquilerNavigation = new EstadoAlquilerDTO
                {
                    id_estado_alquiler = a.id_estado_alquilerNavigation.id_estado_alquiler,
                    estado = a.id_estado_alquilerNavigation.estado
                }
            };
        }

        public async Task<ResponseApi> GetAlquileresRecientes(int idSucursal)
        {
            List<Alquiler>? alquileres = await _repo.GetAlquileresRecientes(idSucursal);
            if (alquileres != null && alquileres.Any())
            {
                return new ResponseApi(200, "Alquileres encontrados", alquileres.Select(a => MapToDTO(a)).ToList());
            }
            else { return new ResponseApi(404, "No se encontraron alquileres"); }
        }

        public async Task<int> GetClientes(int idSucursal)
        {
            return await _repo.GetClientes(idSucursal);
        }

        public async Task<int> GetRecaudado(int idSucursal)
        {
            return await _repo.GetRecaudado(idSucursal);
        }

        public async Task<int> GetVehiculos(int idSucursal)
        {
            return await _repo.GetVehiculos(idSucursal);
        }
    }
}
