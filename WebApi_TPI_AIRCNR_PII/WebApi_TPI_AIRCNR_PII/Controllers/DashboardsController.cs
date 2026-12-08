using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using WebApi_TPI_AIRCNR_PII.Services.Interfaces;

namespace WebApi_TPI_AIRCNR_PII.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DashboardsController : ControllerBase
    {

        private readonly IDashboardsService _service;

        public DashboardsController(IDashboardsService service)
        {
            _service = service;
        }

        [Authorize]
        [HttpGet("Clientes")]
        public async Task<IActionResult> GetClientes()
        {
            var resultado = await _service.GetAlquileresClienteAnual();
            return StatusCode(resultado.code, resultado);
        }

        [Authorize]
        [HttpGet("Sucursales")]
        public async Task<IActionResult> GetSucursales()
        {
            var resultado = await _service.GetAlquileresxSucursal();
            return StatusCode(resultado.code, resultado);
        }

        [Authorize]
        [HttpGet("TiposVehiculo")]
        public async Task<IActionResult> GetTiposVehiculos()
        {
            var resultado = await _service.GetAlquileresxTipoVehiculo();
            return StatusCode(resultado.code, resultado);
        }
    }
}
