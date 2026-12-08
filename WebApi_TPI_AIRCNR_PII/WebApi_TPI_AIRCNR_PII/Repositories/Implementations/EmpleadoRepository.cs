using Microsoft.EntityFrameworkCore;
using WebApi_TPI_AIRCNR_PII.Models;
using WebApi_TPI_AIRCNR_PII.Repositories.Interfaces;

namespace WebApi_TPI_AIRCNR_PII.Repositories.Implementations
{
    public class EmpleadoRepository : IEmpleadoRepository
    {

        private readonly AlquileresContext _context;
        private readonly DbSet<Empleado> _empleados;

        public EmpleadoRepository(AlquileresContext context)
        {
            _context = context;
            _empleados = _context.Set<Empleado>();
        }

        public async Task<Empleado?> GetByDocument(string document)
        {
            return await _empleados.AsNoTracking()
                .Include(e => e.id_sucursalNavigation)
                .Include(e => e.id_tipo_documentoNavigation)
                .Include(e => e.id_usuarioNavigation)
                .FirstOrDefaultAsync(e => e.documento == document);
        }

        public async Task<Empleado?> GetByLegajo(int legajo)
        {
            return await _empleados.AsNoTracking()
                .Include(e => e.id_sucursalNavigation)
                .Include(e => e.id_tipo_documentoNavigation)
                .Include(e => e.id_usuarioNavigation)
                .FirstOrDefaultAsync(e => e.legajo == legajo);
        }

        public async Task<Empleado?> GetByUser(int idUser)
        {
            return await _empleados.AsNoTracking()
                .Include(e => e.id_sucursalNavigation)
                .Include(e => e.id_tipo_documentoNavigation)
                .Include(e => e.id_usuarioNavigation)
                .FirstOrDefaultAsync(e => e.id_usuario == idUser);
        }

        public async Task<bool> Post(Empleado e)
        {
            await _empleados.AddAsync(e);
            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> Put(Empleado e)
        {
            Empleado? empleado = await _empleados.FindAsync(e.id_empleado);
            Usuarios_Empleado? usuario = await _context.Usuarios_Empleados.FindAsync(e.id_usuario);

            if (empleado != null)
            {
                empleado.nombre = e.nombre;
                empleado.legajo = e.legajo;
                empleado.documento = e.documento;
                empleado.id_tipo_documento = e.id_tipo_documento; 
                
                if (usuario != null)
                {
                    usuario.usuario = e.id_usuarioNavigation.usuario;
                    usuario.contraseña = e.id_usuarioNavigation.contraseña;
                }
            }
            return await _context.SaveChangesAsync() > 0;
        }
    }
}
