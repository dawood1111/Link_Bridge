using System.Security.Claims;
using System.Text.Json.Serialization;

using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using RegionServices.DBcontext;
using RegionServices.Model;
using RegionServices.Repository;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Identity;
using RegionServices.IInterface;
using RegionServices.GenerateToken;
using RegionServices.Interface;
using Microsoft.AspNetCore.Antiforgery;
using Api.Services;
using Microsoft.AspNetCore.Authentication.Cookies;




var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddSwaggerGen(option =>
{
    option.SwaggerDoc("v1", new OpenApiInfo { Title = "Demo API", Version = "v1" });
    option.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        In = ParameterLocation.Header,
        Description = "Please enter a valid token",
        Name = "Authorization",
        Type = SecuritySchemeType.Http,
        BearerFormat = "JWT",
        Scheme = "Bearer"
    });
    option.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference
                {
                    Type=ReferenceType.SecurityScheme,
                    Id="Bearer"
                }
            },
            new string[]{}
        }
    });
});



builder.Services.AddControllers().AddJsonOptions(options =>
{
    options.JsonSerializerOptions.ReferenceHandler = ReferenceHandler.IgnoreCycles;
});

builder.Services.AddDbContext<ApplicationDBcontext>(option =>
{
    option.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection"));

});
builder.Services.AddIdentity<User, IdentityRole>(v =>
{
    v.Password.RequireDigit = true;
    v.Password.RequiredLength = 6;
    v.Password.RequireUppercase = true;
    v.Password.RequireLowercase = true;


}).AddEntityFrameworkStores<ApplicationDBcontext>();
builder.Services.AddAuthentication(a =>
{
    a.DefaultAuthenticateScheme =
    a.DefaultChallengeScheme =
    a.DefaultForbidScheme =
    a.DefaultSignInScheme = JwtBearerDefaults.AuthenticationScheme;
    a.DefaultSignOutScheme = JwtBearerDefaults.AuthenticationScheme;
}).AddJwtBearer(option =>
#pragma warning disable CS8604 // Possible null reference argument.

{
    option.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateAudience = true,
        ValidateIssuer = true,
        ValidateLifetime = true,
        ValidIssuer = builder.Configuration["JWT:Issuer"],
        ValidAudience = builder.Configuration["JWT:audience"],
        ValidateIssuerSigningKey = true,
        IssuerSigningKey = new SymmetricSecurityKey(System.Text.Encoding.UTF8.GetBytes(builder.Configuration["JWT:SigningKey"])),
        RoleClaimType = ClaimTypes.Role
    };

    option.Events = new JwtBearerEvents
    {
        OnMessageReceived = ctx =>
        {
            ctx.Token = ctx.Request.Cookies["AuthToken"];
            return Task.CompletedTask;
        }
    };
}).AddCookie(CookieAuthenticationDefaults.AuthenticationScheme, Option =>
{
    Option.ExpireTimeSpan = TimeSpan.FromMinutes(3);
    Option.Cookie.HttpOnly = true;
    Option.Cookie.SameSite = SameSiteMode.Lax;
    Option.SlidingExpiration = false;


}).AddGoogle(options =>
{
    options.ClientId = builder.Configuration["GoogleAuth:ClientId"];
    options.ClientSecret = builder.Configuration["GoogleAuth:ClientSecret"];
    options.SignInScheme = CookieAuthenticationDefaults.AuthenticationScheme;
    options.CallbackPath = "/signin-google";



    options.CorrelationCookie.SameSite = SameSiteMode.Lax;
    options.CorrelationCookie.SecurePolicy = CookieSecurePolicy.SameAsRequest;
    options.CorrelationCookie.HttpOnly = true;

});


builder.Services.AddScoped<ICreateToken, Token>();
builder.Services.AddScoped<IProjects, ProjectRepsitory>();
builder.Services.AddScoped<INotification, NotificationsRepository>();

builder.Services.AddScoped<QuotationPDFServices>();






builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp",
        policy =>
        {
            policy.WithOrigins("http://localhost:5173", "http://localhost:3000", "http://localhost:73", "https://linkbridge123.netlify.app", "https://linkbridge01.runasp.net")
                  .AllowAnyHeader()
                  .AllowAnyMethod()
                  .AllowCredentials()
                  ;

        });
});


var app = builder.Build();

var webRootPath = Path.Combine(builder.Environment.ContentRootPath, "wwwroot");
if (!Directory.Exists(webRootPath))
{
    Directory.CreateDirectory(webRootPath);
}

// FIX 1: Enable Swagger in Production so you can access it on runasp.net
// You can keep the environment check if you want, but removing it makes testing live APIs much easier.
app.UseSwagger();
app.UseSwaggerUI(c =>
{
    c.SwaggerEndpoint("/swagger/v1/swagger.json", "Demo API V1");
});

// Redirect the root URL (/) directly to Swagger so you don't see a 404 page
app.MapGet("/", async context =>
{
    context.Response.Redirect("/swagger");
    await Task.CompletedTask;
});

app.UseHttpsRedirection();
app.UseStaticFiles();

// FIX 2: Explicitly add Routing middleware before CORS and Auth
app.UseRouting();

app.UseCors("AllowReactApp");

app.Use(async (context, next) =>
{
    context.Response.Headers["Cache-Control"] = "no-cache, no-store, must-revalidate";
    context.Response.Headers["Pragma"] = "no-cache";
    context.Response.Headers["Expires"] = "0";
    await next();
});

app.UseCookiePolicy();
app.UseAuthentication();
app.UseAuthorization();

app.UseDefaultFiles();
app.MapControllers();

app.Run();