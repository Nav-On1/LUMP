
using Lump_api_v3.Data;
using Microsoft.EntityFrameworkCore;

namespace Lump_api_v3
{
    public class Program
    {
        public static void Main(string[] args)
        {
              var builder = WebApplication.CreateBuilder(args);
            builder.Services.AddDbContext<AppDbContext>(options =>
                                                        options.UseNpgsql(
                                                        builder.Configuration.GetConnectionString("DefaultConnection")));

            // Add services to the container.
            //builder.Services.AddAuthentication("Bearer")
            //                .AddJwtBearer("Bearer", options =>
            //                {
            //                options.Authority = "http://localhost:8080/realms/lump";
            //                options.Audience = "lump";
            //                options.RequireHttpsMetadata = false;
            //                });
            builder.Services.AddCors(options =>
            {
                options.AddPolicy("AllowFrontend",
                    policy =>
                    {
                        policy.WithOrigins("http://localhost:5173")
                              .AllowAnyHeader()
                              .AllowAnyMethod()
                              .AllowCredentials();
                    });
            });

            builder.Services.AddControllers();


            builder.Services.AddAuthorization();
            builder.Services.AddControllers();
            // Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
            builder.Services.AddEndpointsApiExplorer();
            builder.Services.AddSwaggerGen();

            var app = builder.Build();

            // Configure the HTTP request pipeline.
            if (app.Environment.IsDevelopment())
            {
                app.UseSwagger();
                app.UseSwaggerUI();
            }

            app.UseHttpsRedirection();
            // 🔥 ADD THIS
            app.UseCors("AllowFrontend");
            // allow access to uploaded files
            app.UseStaticFiles();

            app.UseAuthentication();
            app.UseAuthorization();

            // app.UseAuthorization();
            

            app.MapControllers();

            app.Run();
        }
    }
}
