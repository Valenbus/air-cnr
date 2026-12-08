using Microsoft.EntityFrameworkCore;
using WebApi_TPI_AIRCNR_PII.Models;
using WebApi_TPI_AIRCNR_PII.Services.Interfaces;

namespace WebApi_TPI_AIRCNR_PII.Services.Implementations
{
    public class ServicioGeneralAutomatizado : BackgroundService
    {
        private readonly IServiceScopeFactory _scopeFactory;

        public ServicioGeneralAutomatizado(IServiceScopeFactory scopeFactory)
        {
            _scopeFactory = scopeFactory;
        }

        protected override async Task ExecuteAsync(CancellationToken stoppingToken)
        {
            while (!stoppingToken.IsCancellationRequested)
            {
                using var scope = _scopeFactory.CreateScope();
                var context = scope.ServiceProvider.GetRequiredService<AlquileresContext>();

                await ChequearAlquileresFinalizados(context);
                await ChequearAlquileresEnCurso(context);
                await ChequearAlquileresVencidos(context);

                await Task.Delay(TimeSpan.FromMinutes(30), stoppingToken);
            }
        }

        private async Task ChequearAlquileresFinalizados(AlquileresContext context)
        {
            List<Alquiler> alquileresFinalizados = await context.Alquileres
                .Where(a => a.id_estado_alquiler == 45 && a.fecha_fin < DateTime.Now)
                .ToListAsync();

            foreach (Alquiler a in alquileresFinalizados)
            {

                Vehiculo? v = await context.Vehiculos
                    .FindAsync(a.id_vehiculo);

                if (v != null)
                {
                    if (v.id_estado_vehiculo == 15)
                    {
                        v.id_estado_vehiculo = 5;
                    }
                }

                a.id_estado_alquiler = 35;
            }

            await context.SaveChangesAsync();
        }

        private async Task ChequearAlquileresEnCurso(AlquileresContext context)
        {
            List<Alquiler> alquileresEnCurso = await context.Alquileres
                .Where(a => a.id_estado_alquiler == 5 && a.fecha_inicio <= DateTime.Now && a.fecha_fin > DateTime.Now)
                .ToListAsync();

            foreach (Alquiler a in alquileresEnCurso)
            {
                a.id_estado_alquiler = 45;
            }

            await context.SaveChangesAsync();
        }

        private async Task ChequearAlquileresVencidos(AlquileresContext context)
        {
            List<Alquiler> alquileresVencidos = await context.Alquileres
                .Where(a => a.id_estado_alquiler == 25 && a.fecha_inicio <= DateTime.Now)
                .ToListAsync();


            foreach (Alquiler a in alquileresVencidos)
            {

                Vehiculo? v = await context.Vehiculos
                    .FindAsync(a.id_vehiculo);

                if (v != null)
                {
                    if (v.id_estado_vehiculo == 15)
                    {
                        v.id_estado_vehiculo = 5;
                    }
                }

                a.id_estado_alquiler = 55;
            }

            await context.SaveChangesAsync();
        }
    }
}
