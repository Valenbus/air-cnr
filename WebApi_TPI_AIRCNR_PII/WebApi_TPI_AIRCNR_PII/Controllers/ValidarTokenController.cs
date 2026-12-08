using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using WebApi_TPI_AIRCNR_PII.Helper;
using WebApi_TPI_AIRCNR_PII.Models;
using WebApi_TPI_AIRCNR_PII.Services.Interfaces;

namespace WebApi_TPI_AIRCNR_PII.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ValidarTokenController : ControllerBase
    {
        [HttpGet]
        [Authorize]
        public Task<IActionResult> Get()
        {
            ResponseApi response = new ResponseApi(200, "Token Valido");
            return Task.FromResult<IActionResult>(StatusCode(response.code, response));
        }
    }
}
