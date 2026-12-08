using WebApi_TPI_AIRCNR_PII.DTOs.DashboardsDTOs;
using WebApi_TPI_AIRCNR_PII.Helper;

namespace WebApi_TPI_AIRCNR_PII.Services.Interfaces
{
    public interface IDashboardsService
    {
        public Task<ResponseApi> GetAlquileresxSucursal();
        public Task<ResponseApi> GetAlquileresxTipoVehiculo();
        public Task<ResponseApi> GetAlquileresClienteAnual();
    }
}
