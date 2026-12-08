using Microsoft.EntityFrameworkCore;
using WebApi_TPI_AIRCNR_PII.Models;
using WebApi_TPI_AIRCNR_PII.Repositories.Interfaces;

namespace WebApi_TPI_AIRCNR_PII.Repositories.Implementations
{
    public class EstadoAlquilerRepository : IAuxiliarRepository<Estados_Alquiler>
    {

        private readonly AlquileresContext _context;
        private readonly DbSet<Estados_Alquiler> _estados;

        public EstadoAlquilerRepository(AlquileresContext context)
        {
            _context = context;
            _estados = _context.Set<Estados_Alquiler>();
        }

        public async Task<List<Estados_Alquiler>?> GetAll()
        {
            try
            {
                return await _estados.AsNoTracking().ToListAsync();
            }
            catch (Exception ex)
            {
                Console.WriteLine("Error inesperado: " + ex.Message);
                return null;
            }
        }

        public async Task<Estados_Alquiler?> GetById(int id)
        {
            try
            {
                return await _estados.AsNoTracking().FirstOrDefaultAsync(e => e.id_estado_alquiler == id);
            }
            catch (Exception ex)
            {
                Console.WriteLine("Error inesperado: " + ex.Message);
                return null;
            }
        }
    }
}
