using WebApi_TPI_AIRCNR_PII.DTOs;
using WebApi_TPI_AIRCNR_PII.Helper;
using WebApi_TPI_AIRCNR_PII.Models;
using WebApi_TPI_AIRCNR_PII.Repositories.Interfaces;
using WebApi_TPI_AIRCNR_PII.Services.Interfaces;

namespace WebApi_TPI_AIRCNR_PII.Services.Implementations
{
    public class EstadoAlquilerService : IAuxiliarService<Estados_Alquiler>
    {

        private readonly IAuxiliarRepository<Estados_Alquiler> _repo;

        public EstadoAlquilerService(IAuxiliarRepository<Estados_Alquiler> repo)
        {
            _repo = repo;
        }

        public async Task<ResponseApi> GetAll()
        {
            try
            {
                List<Estados_Alquiler>? estados = await _repo.GetAll();
                if (estados != null && estados.Any())
                {
                    return new ResponseApi(200, "Estados de alquiler encontrados", estados.Select(e => new EstadoAlquilerDTO { id_estado_alquiler = e.id_estado_alquiler, estado = e.estado }));
                }
                else { return new ResponseApi(404, "No se encontraron estados de alquiler"); }
            }
            catch (Exception)
            {
                return new ResponseApi(500, "Error interno del servidor");
            }
        }
    }  
}
