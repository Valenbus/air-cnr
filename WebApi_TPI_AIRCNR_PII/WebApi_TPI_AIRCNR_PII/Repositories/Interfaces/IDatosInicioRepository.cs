using WebApi_TPI_AIRCNR_PII.Models;

namespace WebApi_TPI_AIRCNR_PII.Repositories.Interfaces
{
    public interface IDatosInicioRepository
    {
        public Task<int> GetVehiculos(int idSucursal);
        public Task<int> GetClientes(int idSucursal);
        public Task<int> GetRecaudado(int idSucursal);
        public Task<List<Alquiler>?> GetAlquileresRecientes(int idSucursal);
    }
}
