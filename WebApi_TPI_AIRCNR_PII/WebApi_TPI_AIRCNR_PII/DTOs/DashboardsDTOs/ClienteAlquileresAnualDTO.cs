namespace WebApi_TPI_AIRCNR_PII.DTOs.DashboardsDTOs
{
    public class ClienteAlquileresAnualDTO
    {
        public int Año { get; set; }
        public required string Cliente { get; set; }
        public int cantAlquileres { get; set; }

    }
}
