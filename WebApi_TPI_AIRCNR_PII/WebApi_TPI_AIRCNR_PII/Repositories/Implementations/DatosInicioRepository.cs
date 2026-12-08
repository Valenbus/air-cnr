using Microsoft.EntityFrameworkCore;
using WebApi_TPI_AIRCNR_PII.Models;
using WebApi_TPI_AIRCNR_PII.Repositories.Interfaces;

namespace WebApi_TPI_AIRCNR_PII.Repositories.Implementations
{
    public class DatosInicioRepository : IDatosInicioRepository
    {

        private readonly AlquileresContext _context;

        public DatosInicioRepository(AlquileresContext context)
        {
            _context = context;
        }

        public async Task<List<Alquiler>?> GetAlquileresRecientes(int idSucursal)
        {
            return await _context.Alquileres
                .AsNoTracking()
                .Where(a => a.id_sucursal == idSucursal)
                .Include(a => a.id_clienteNavigation)
                .ThenInclude(c => c.id_tipo_documentoNavigation)
                .Include(a => a.id_clienteNavigation)
                .ThenInclude(c => c.Contactos)
                .ThenInclude(c => c.id_tipo_contactoNavigation)
                .Include(a => a.id_estado_alquilerNavigation)
                .Include(a => a.id_sucursalNavigation)
                .Include(a => a.id_vehiculoNavigation)
                .ThenInclude(v => v.id_estado_vehiculoNavigation)
                .Include(a => a.id_vehiculoNavigation)
                .ThenInclude(v => v.id_sucursalNavigation)
                .Include(a => a.id_vehiculoNavigation)
                .ThenInclude(v => v.id_marcaNavigation)
                .Include(a => a.id_vehiculoNavigation)
                .ThenInclude(v => v.id_tipo_vehiculoNavigation)
                .OrderByDescending(a => a.id_alquiler)
                .Take(10)
                .ToListAsync();
        }

        public async Task<int> GetClientes(int idSucursal)
        {
            return await _context.Alquileres
                .AsNoTracking()
                .Where(a => a.id_sucursal == idSucursal)
                .Select(a => a.id_cliente)
                .Distinct()
                .CountAsync();
        }

        public async Task<int> GetRecaudado(int idSucursal)
        {
            decimal totalRecaudado = await _context.Alquileres
                .AsNoTracking()
                .Where(a => a.id_sucursal == idSucursal && a.id_estado_alquiler == 35)
                .SumAsync(a => a.monto);

            return (int)Math.Round(totalRecaudado);
        }

        public async Task<int> GetVehiculos(int idSucursal)
        {
            return await _context.Vehiculos
               .AsNoTracking()
               .Where(v => v.id_sucursal == idSucursal && v.id_estado_vehiculo == 5)
               .CountAsync();
        }
    }
}
