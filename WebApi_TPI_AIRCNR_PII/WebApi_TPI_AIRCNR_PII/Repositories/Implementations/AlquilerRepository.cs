using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ValueGeneration.Internal;
using WebApi_TPI_AIRCNR_PII.Models;
using WebApi_TPI_AIRCNR_PII.Repositories.Interfaces;

namespace WebApi_TPI_AIRCNR_PII.Repositories.Implementations
{
    public class AlquilerRepository : IAlquilerRepository
    {
        private readonly AlquileresContext _context;
        private readonly DbSet<Alquiler> _alquileres;
        public AlquilerRepository(AlquileresContext context)
        {
            _context = context;
            _alquileres = _context.Set<Alquiler>();
        }
        public async Task<bool> CambioEstado(int id, string estado)
        {

            var estadoAlquiler = await _context.Estados_Alquileres.AsNoTracking()
                .FirstOrDefaultAsync(e => e.estado == estado);

            if (estadoAlquiler != null)
            {
                Alquiler? alquiler = await _alquileres.FindAsync(id);

                if (alquiler != null)
                {
                    alquiler.id_estado_alquiler = estadoAlquiler.id_estado_alquiler;
                }
                return await _context.SaveChangesAsync() > 0;
            }

            return false;
        }

        public async Task<List<Alquiler>?> GetAll(string docCliente, string? estado, int idSucursal)
        {
            try
            {
                IQueryable<Alquiler> query = _alquileres
                    .AsNoTracking()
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
                    .Where(a => a.id_clienteNavigation.documento == docCliente);

                if (!string.IsNullOrEmpty(estado))
                {
                    query = query.Where(a => a.id_estado_alquilerNavigation.estado.ToLower() == estado.ToLower() && 
                    a.id_sucursal == idSucursal);
                }

                return await query.ToListAsync();
            }
            catch (Exception ex)
            {
                Console.WriteLine("Error inesperado: " + ex.Message);
                return null;
            }
        }

        public Task<Alquiler?> GetById(int id)
        {
            return _alquileres.AsNoTracking()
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
                .FirstOrDefaultAsync(a => a.id_alquiler == id);
        }

        public async Task<bool> Post(Alquiler a)
        {
            a.id_estado_alquiler = 25;
            Vehiculo? v = await _context.Vehiculos.FindAsync(a.id_vehiculo);
            if (v != null)
            {
                v.id_estado_vehiculo = 15;
            }
            await _alquileres.AddAsync(a);
            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> Put(Alquiler a)
        {
            Alquiler? alquiler = await _alquileres
                .FirstOrDefaultAsync(al => al.id_alquiler == a.id_alquiler);       

            if(alquiler != null)
            {

                Vehiculo? vehiculoViejo = await _context.Vehiculos.FindAsync(alquiler.id_vehiculo);
                if (vehiculoViejo != null)
                {
                    vehiculoViejo.id_estado_vehiculo = 5;
                }

                alquiler.id_vehiculo = a.id_vehiculo;
                alquiler.monto = a.monto;
                alquiler.fecha_inicio = a.fecha_inicio;
                alquiler.fecha_fin = a.fecha_fin; 
            }
            Vehiculo? v = await _context.Vehiculos.FindAsync(a.id_vehiculo);
            if (v != null)
            {
                v.id_estado_vehiculo = 15;
            }
            return await _context.SaveChangesAsync() > 0;
        }
    }
}
