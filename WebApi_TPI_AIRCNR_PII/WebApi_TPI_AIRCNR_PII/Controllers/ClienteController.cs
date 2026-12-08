using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Identity.Client;
using WebApi_TPI_AIRCNR_PII.DTOs;
using WebApi_TPI_AIRCNR_PII.Services.Interfaces;

namespace WebApi_TPI_AIRCNR_PII.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ClienteController : ControllerBase
    {

        private readonly IClienteService _service;

        public ClienteController(IClienteService service)
        {
            _service = service;
        }

        [Authorize]
        [HttpGet("Documento")]
        public async Task<IActionResult> GetByDocument([FromQuery] string documento)
        {
            var result = await _service.GetByDocument(documento);
            return StatusCode(result.code, result);
        }

        [Authorize]
        [HttpPost]
        public async Task<IActionResult> Post([FromBody] ModifyClienteDTO c)
        {
            var result = await _service.Post(c);
            return StatusCode(result.code, result);
        }

        [Authorize]
        [HttpPut]
        public async Task<IActionResult> Put([FromBody] ModifyClienteDTO c)
        {
            var result = await _service.Put(c);
            return StatusCode(result.code, result);
        }

    }
}
