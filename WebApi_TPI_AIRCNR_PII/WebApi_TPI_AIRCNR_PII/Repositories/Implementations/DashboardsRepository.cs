using Microsoft.EntityFrameworkCore;
using WebApi_TPI_AIRCNR_PII.DTOs.DashboardsDTOs;
using WebApi_TPI_AIRCNR_PII.Models;
using WebApi_TPI_AIRCNR_PII.Repositories.Interfaces;

namespace WebApi_TPI_AIRCNR_PII.Repositories.Implementations
{
    public class DashboardsRepository : IDashboardsRepository
    {

        private readonly AlquileresContext _context;
        private readonly DbSet<Alquiler> _alquileres;

        public DashboardsRepository(AlquileresContext context)
        {
            _context = context;
            _alquileres = _context.Set<Alquiler>();
        }

        public async Task<List<ClienteAlquileresAnualDTO>> GetAlquileresClienteAnual()
        {
            var agrupados = await _alquileres
                .AsNoTracking()
                .Include(a => a.id_clienteNavigation)
                .Where(a => a.fecha_fin.HasValue)
                .GroupBy(a => new {
                    Año = a.fecha_fin.Value.Year,
                    Cliente = a.id_clienteNavigation.nombre
                })
                .Select(g => new {
                    Año = g.Key.Año,
                    Cliente = g.Key.Cliente,
                    cantAlquileres = g.Count()
                })
                .ToListAsync();

            return agrupados
                .GroupBy(x => x.Año)
                .Select(g => g
                    .OrderByDescending(x => x.cantAlquileres)
                    .Select(x => new ClienteAlquileresAnualDTO
                    {
                        Año = x.Año,
                        Cliente = x.Cliente,
                        cantAlquileres = x.cantAlquileres
                    })
                    .First())
                .ToList();

        }

        public async Task<List<AlquileresSucursalDTO>> GetAlquileresxSucursal()
        {
            return await _alquileres
                .AsNoTracking()
                .Include(a => a.id_sucursalNavigation)
                .GroupBy(a => new { a.id_sucursalNavigation.id_sucursal, a.id_sucursalNavigation.descripcion })
                .Select(g => new AlquileresSucursalDTO
                {
                    Sucursal = g.Key.descripcion,
                    cantAlquileres = g.Count()
                })
                .ToListAsync();
        }

        public async Task<List<AlquileresTipoVehiculoDTO>> GetAlquileresxTipoVehiculo()
        {
            return await _alquileres
                .AsNoTracking()
                .Include(a => a.id_vehiculoNavigation)
                .ThenInclude(v => v.id_tipo_vehiculoNavigation)
                .GroupBy(a => new
                {
                    a.id_vehiculoNavigation.id_tipo_vehiculoNavigation.id_tipo_vehiculo,
                    a.id_vehiculoNavigation.id_tipo_vehiculoNavigation.tipo
                })
                .Select(g => new AlquileresTipoVehiculoDTO
                {
                    tipoVehiculo = g.Key.tipo,
                    cantAlquileres = g.Count()
                })
                .ToListAsync();
        }
    }
}
