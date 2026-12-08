using WebApi_TPI_AIRCNR_PII.Helper;
using WebApi_TPI_AIRCNR_PII.Models;

namespace WebApi_TPI_AIRCNR_PII.Services.Interfaces
{
    public interface IDatosInicioService
    {
        public Task<int> GetVehiculos(int idSucursal);
        public Task<int> GetClientes(int idSucursal);
        public Task<int> GetRecaudado(int idSucursal);
        public Task<ResponseApi> GetAlquileresRecientes(int idSucursal);
    }
}
