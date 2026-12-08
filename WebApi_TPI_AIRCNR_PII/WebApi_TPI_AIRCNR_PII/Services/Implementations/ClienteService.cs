using WebApi_TPI_AIRCNR_PII.DTOs;
using WebApi_TPI_AIRCNR_PII.Helper;
using WebApi_TPI_AIRCNR_PII.Models;
using WebApi_TPI_AIRCNR_PII.Repositories.Interfaces;
using WebApi_TPI_AIRCNR_PII.Services.Interfaces;

namespace WebApi_TPI_AIRCNR_PII.Services.Implementations
{
    public class ClienteService : IClienteService
    {

        private readonly IClienteRepository _repo;
        private readonly IContactoRepository _contactoRepo;

        public ClienteService(IClienteRepository repo, IContactoRepository contactoRepo)
        {
            _repo = repo;
            _contactoRepo = contactoRepo;
        }

        public ClienteDTO MapToDto(Cliente c)
        {
            return new ClienteDTO
            {
                id_cliente = c.id_cliente,
                nombre = c.nombre,
                documento = c.documento,
                id_tipo_documentoNavigation = new TipoDocDTO
                {
                    id_tipo_documento = c.id_tipo_documentoNavigation.id_tipo_documento,
                    tipo = c.id_tipo_documentoNavigation.tipo
                },
                Contactos = c.Contactos.Select(c => new ContactoDTO
                {
                    id_contacto = c.id_contacto,
                    contacto = c.contacto,
                    id_tipo_contactoNavigation = new TipoContactoDTO
                    {
                        id_tipo_contacto = c.id_tipo_contactoNavigation.id_tipo_contacto,
                        tipo = c.id_tipo_contactoNavigation.tipo
                    }
                }).ToList()
            };
        }

        public Cliente MapToBD(ModifyClienteDTO c)
        {
            return new Cliente
            {
                id_cliente = c.id_cliente,
                nombre = c.nombre,
                documento = c.documento,
                id_tipo_documento = c.id_tipo_documento,
                Contactos = c.Contactos.Select(c => new Contacto
                {
                    id_contacto = c.id_contacto,
                    contacto = c.contacto,
                    id_tipo_contacto = c.id_tipo_contacto
                }).ToList()
            };
        }


        public Task<ResponseApi> GetAll()
        {
            throw new NotImplementedException();
        }

        public async Task<ResponseApi> GetByDocument(string documento)
        {
            Cliente? cliente = await _repo.GetByDocument(documento);
            if (cliente != null)
            {
                return new ResponseApi(200, "Cliente encontrado", MapToDto(cliente));
            }
            else { return new ResponseApi(404, "No se encontro el Cliente"); }
        }

        public Task<ResponseApi> GetById(int id)
        {
            throw new NotImplementedException();
        }

        private async Task<string?> Validaciones(ModifyClienteDTO c)
        {
            Cliente? validarCliente = await _repo.GetByDocument(c.documento);

            if (validarCliente != null && validarCliente.id_cliente != c.id_cliente)
            {
                return "Ya existe un Cliente con este Documento";
            }

            foreach (ModifyContactoDTO ct in c.Contactos)
            {

                ContactoDTO? ctdto = await _contactoRepo.GetByContacto(ct.contacto);

                if (ctdto != null && ctdto.id_contacto != ct.id_contacto)
                {
                    if (ct.id_tipo_contacto == 5)
                    {
                        return "Ya existe un cliente con ese Mail";
                    }
                    else if (ct.id_tipo_contacto == 15)
                    {
                        return "Ya existe un cliente con ese Telefono";
                    }
                }
            }

            return "";
        }
        

        public async Task<ResponseApi> Put(ModifyClienteDTO c)
        {
            try
            {

                string? validacion = await Validaciones(c);

                if (string.IsNullOrEmpty(validacion))
                {
                    if (await _repo.Put(MapToBD(c)))
                    {
                        return new ResponseApi(200, "Cliente editado con Exito");
                    }
                    else { return new ResponseApi(400, "No se pudo editar el Cliente"); }
                }
                else { return new ResponseApi(400, validacion); }
            }
            catch (Exception)
            {
                return new ResponseApi(500, "Error interno del servidor");
            }
        }

        public async Task<ResponseApi> Post(ModifyClienteDTO c)
        {
            try
            {
                string? validacion = await Validaciones(c);

                if (string.IsNullOrEmpty(validacion))
                {
                    if (await _repo.Post(MapToBD(c)))
                    {
                        return new ResponseApi(200, "Cliente agregado con Exito");
                    }
                    else { return new ResponseApi(400, "No se pudo agregar el Cliente"); }
                }
                else { return new ResponseApi(400, validacion); }
            }
            catch (Exception)
            {
                return new ResponseApi(500, "Error interno del servidor");
            }
        }
    }
}
