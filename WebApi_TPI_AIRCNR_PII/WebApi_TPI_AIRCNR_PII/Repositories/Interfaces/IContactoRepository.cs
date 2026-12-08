using WebApi_TPI_AIRCNR_PII.DTOs;
using WebApi_TPI_AIRCNR_PII.Models;

namespace WebApi_TPI_AIRCNR_PII.Repositories.Interfaces
{
    public interface IContactoRepository
    {
        public Task<ContactoDTO?> GetByContacto(string contacto);
    }
}
