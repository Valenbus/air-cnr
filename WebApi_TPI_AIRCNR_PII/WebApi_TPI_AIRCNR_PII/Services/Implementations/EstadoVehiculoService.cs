using WebApi_TPI_AIRCNR_PII.DTOs;
using WebApi_TPI_AIRCNR_PII.Helper;
using WebApi_TPI_AIRCNR_PII.Models;
using WebApi_TPI_AIRCNR_PII.Repositories.Interfaces;
using WebApi_TPI_AIRCNR_PII.Services.Interfaces;

namespace WebApi_TPI_AIRCNR_PII.Services.Implementations
{
    public class EstadoVehiculoService : IAuxiliarService<Estados_Vehiculo>
    {
        private readonly IAuxiliarRepository<Estados_Vehiculo> _repo;

        public EstadoVehiculoService(IAuxiliarRepository<Estados_Vehiculo> repo)
        {
            _repo = repo;
        }

        public async Task<ResponseApi> GetAll()
        {
            try
            {
                List<Estados_Vehiculo>? estados = await _repo.GetAll();
                if (estados != null && estados.Any())
                {
                    return new ResponseApi(200, "Estados de vehiculo encontrados", estados.Select(e => new EstadoVehiculoDTO { id_estado_vehiculo = e.id_estado_vehiculo, estado_vehiculo = e.estado_vehiculo }));
                }
                else { return new ResponseApi(404, "No se encontraron estados de vehiculo"); }
            }
            catch (Exception)
            {
                return new ResponseApi(500, "Error interno del servidor");
            }
        }
    }
}
