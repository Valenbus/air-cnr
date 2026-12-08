using WebApi_TPI_AIRCNR_PII.DTOs.DashboardsDTOs;

namespace WebApi_TPI_AIRCNR_PII.Repositories.Interfaces
{
    public interface IDashboardsRepository
    {
        public Task<List<AlquileresSucursalDTO>> GetAlquileresxSucursal();
        public Task<List<AlquileresTipoVehiculoDTO>> GetAlquileresxTipoVehiculo();
        public Task<List<ClienteAlquileresAnualDTO>> GetAlquileresClienteAnual();
    }
}
