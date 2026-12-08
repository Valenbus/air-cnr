using WebApi_TPI_AIRCNR_PII.DTOs.DashboardsDTOs;
using WebApi_TPI_AIRCNR_PII.Helper;
using WebApi_TPI_AIRCNR_PII.Repositories.Interfaces;
using WebApi_TPI_AIRCNR_PII.Services.Interfaces;

namespace WebApi_TPI_AIRCNR_PII.Services.Implementations
{
    public class DashboardsService : IDashboardsService
    {

        private readonly IDashboardsRepository _repo;

        public DashboardsService(IDashboardsRepository repo)
        {
            _repo = repo;
        }

        public async Task<ResponseApi> GetAlquileresClienteAnual()
        {
            List<ClienteAlquileresAnualDTO>? datos = await _repo.GetAlquileresClienteAnual();
            if (datos != null && datos.Any())
            {
                return new ResponseApi(200, "Datos Recopilados", datos);
            }
            else { return new ResponseApi(404, "No hay Datos que Recopilar", datos); }
        }

        public async Task<ResponseApi> GetAlquileresxSucursal()
        {
            List<AlquileresSucursalDTO>? datos = await _repo.GetAlquileresxSucursal();
            if (datos != null && datos.Any())
            {
                return new ResponseApi(200, "Datos Recopilados", datos);
            }
            else { return new ResponseApi(404, "No hay Datos que Recopilar", datos); }
        }

        public async Task<ResponseApi> GetAlquileresxTipoVehiculo()
        {
            List<AlquileresTipoVehiculoDTO>? datos = await _repo.GetAlquileresxTipoVehiculo();
            if (datos != null && datos.Any())
            {
                return new ResponseApi(200, "Datos Recopilados", datos);
            }
            else { return new ResponseApi(404, "No hay Datos que Recopilar", datos); }
        }
    }
}
