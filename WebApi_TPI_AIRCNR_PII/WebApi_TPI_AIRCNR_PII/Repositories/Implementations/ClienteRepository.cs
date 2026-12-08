using Microsoft.EntityFrameworkCore;
using WebApi_TPI_AIRCNR_PII.Models;
using WebApi_TPI_AIRCNR_PII.Repositories.Interfaces;

namespace WebApi_TPI_AIRCNR_PII.Repositories.Implementations
{
    public class ClienteRepository : IClienteRepository
    {

        private readonly AlquileresContext _context;
        private readonly DbSet<Cliente> _clientes;

        public ClienteRepository(AlquileresContext context)
        {
            _context = context;
            _clientes = _context.Set<Cliente>();
        }

        public async Task<List<Cliente>?> GetAll()
        {
            return await _clientes.AsNoTracking().ToListAsync();
        }

        public async Task<Cliente?> GetByDocument(string documento)
        {
            return await _clientes.AsNoTracking()
                .Include(c => c.Contactos)
                .ThenInclude(c => c.id_tipo_contactoNavigation)
                .Include(c => c.id_tipo_documentoNavigation)
                .FirstOrDefaultAsync(c => c.documento == documento);          
        }

        public async Task<Cliente?> GetById(int id)
        {
            return await _clientes.AsNoTracking().FirstOrDefaultAsync(c => c.id_cliente == id);
        }

        public async Task<bool> Post(Cliente c)
        {
            await _clientes.AddAsync(c);
            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> Put(Cliente c)
        {
            Cliente? cliente = await _clientes
                .Include(c => c.Contactos)
                .FirstOrDefaultAsync(ct => ct.id_cliente == c.id_cliente);
            if (cliente != null)
            {
                cliente.nombre = c.nombre;
                cliente.documento = c.documento;
                cliente.id_tipo_documento = c.id_tipo_documento;

                _context.Contactos.RemoveRange(cliente.Contactos);

                cliente.Contactos = c.Contactos.Select(c => new Contacto
                {
                    id_contacto = 0,
                    contacto = c.contacto,
                    id_tipo_contacto = c.id_tipo_contacto,
                    id_cliente = cliente.id_cliente
                }).ToList();
            }
            return await _context.SaveChangesAsync() > 0;
        }
    }
}
