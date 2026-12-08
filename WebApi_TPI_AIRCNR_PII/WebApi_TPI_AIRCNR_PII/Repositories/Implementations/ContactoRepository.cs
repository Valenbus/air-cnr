using Microsoft.EntityFrameworkCore;
using WebApi_TPI_AIRCNR_PII.DTOs;
using WebApi_TPI_AIRCNR_PII.Models;
using WebApi_TPI_AIRCNR_PII.Repositories.Interfaces;

namespace WebApi_TPI_AIRCNR_PII.Repositories.Implementations
{
    public class ContactoRepository : IContactoRepository
    {

        private readonly AlquileresContext _context;
        private readonly DbSet<Contacto> _contactos;

        public ContactoRepository(AlquileresContext context)
        {
            _context = context;
            _contactos = _context.Set<Contacto>();
        }

        public async Task<ContactoDTO?> GetByContacto(string contacto)
        {
            return await _contactos
                .AsNoTracking()
                .Select(ct => new ContactoDTO
                {
                    id_contacto = ct.id_contacto,
                    contacto = ct.contacto,
                    id_tipo_contactoNavigation = new TipoContactoDTO
                    {
                        id_tipo_contacto = ct.id_tipo_contactoNavigation.id_tipo_contacto,
                        tipo = ct.id_tipo_contactoNavigation.tipo
                    }
                })
                .FirstOrDefaultAsync(ct => ct.contacto == contacto);
        }
    }
}
