using WebApi_TPI_AIRCNR_PII.DTOs;
using WebApi_TPI_AIRCNR_PII.Helper;
using WebApi_TPI_AIRCNR_PII.Models;

namespace WebApi_TPI_AIRCNR_PII.Services.Interfaces
{
    public interface IClienteService
    {
        public Task<ResponseApi> GetAll();
        public Task<ResponseApi> GetById(int id);
        public Task<ResponseApi> GetByDocument(string documento);
        public Task<ResponseApi> Post(ModifyClienteDTO c);
        public Task<ResponseApi> Put(ModifyClienteDTO c);
    }
}
