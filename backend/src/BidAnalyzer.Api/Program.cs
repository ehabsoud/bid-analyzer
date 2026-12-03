var builder = WebApplication.CreateBuilder(args);

// Services
builder.Services.AddControllers();
builder.Services.AddOpenApi();
builder.Services.AddHealthChecks();

var app = builder.Build();

// HTTP pipeline
if (app.Environment.IsDevelopment())
{
    // OpenAPI document at /openapi/v1.json (development only)
    app.MapOpenApi();
}

app.UseAuthorization();

app.MapControllers();

// Simple liveness check. A database check is added when EF Core is in place.
app.MapHealthChecks("/health");

app.Run();
