using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using WebApi_TPI_AIRCNR_PII.Services.Interfaces;

namespace WebApi_TPI_AIRCNR_PII.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DatosInicioController : ControllerBase
    {

        private readonly IDatosInicioService _service;

        public DatosInicioController(IDatosInicioService service)
        {
            _service = service;
        }

        [Authorize]
        [HttpGet("Clientes")]
        public async Task<int> GetClientes(int idSucursal)
        {
            return await _service.GetClientes(idSucursal);
        }

        [Authorize]
        [HttpGet("Recaudado")]
        public async Task<int> GetRecaudado(int idSucursal)
        {
            return await _service.GetRecaudado(idSucursal);
        }

        [Authorize]
        [HttpGet("Vehiculos")]
        public async Task<int> GetVehiculos(int idSucursal)
        {
            return await _service.GetVehiculos(idSucursal);
        }

        [Authorize]
        [HttpGet("Alquileres")]
        public async Task<IActionResult> GetAlquileres(int idSucursal)
        {
            var result = await _service.GetAlquileresRecientes(idSucursal);
            return StatusCode(result.code, result);
        }
    }
}
