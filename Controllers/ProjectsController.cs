using Lump_api_v3.Data;
using Lump_api_v3.DTOs;
using Lump_api_v3.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[Route("api/projects")]
[ApiController]
public class ProjectsController : ControllerBase
{
    private readonly AppDbContext _context;

    public ProjectsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet("user/{userId}")]
    public async Task<IActionResult> GetProjectsByUserId(Guid userId)
    {
        var projects = await _context.Projects
            .Where(p => p.UserId == userId)
            .OrderByDescending(p => p.CreatedAt)
            .ToListAsync();

        return Ok(projects);
    }

    [HttpPost]
public async Task<IActionResult> CreateProject([FromForm] CreateProjectDto dto)
{
    if (!ModelState.IsValid)
        return BadRequest(ModelState);

    string filePath = null;

    if (dto.File != null)
    {
        var folder = Path.Combine(Directory.GetCurrentDirectory(), "Uploads");

        if (!Directory.Exists(folder))
            Directory.CreateDirectory(folder);

        var fileName = Guid.NewGuid() + Path.GetExtension(dto.File.FileName);
        var fullPath = Path.Combine(folder, fileName);

        using (var stream = new FileStream(fullPath, FileMode.Create))
        {
            await dto.File.CopyToAsync(stream);
        }

        filePath = fileName;
    }

        var project = new Project
        {
            Id = Guid.NewGuid(),
            UserId = dto.UserId,
            Title = dto.Title,
            Type = dto.Type,
            Github = dto.Github,
            Description = dto.Description,

            StartDate = dto.StartDate.HasValue
              ? DateTime.SpecifyKind(dto.StartDate.Value, DateTimeKind.Utc)
              : null,

            EndDate = dto.EndDate.HasValue
              ? DateTime.SpecifyKind(dto.EndDate.Value, DateTimeKind.Utc)
              : null,

            Duration = dto.Duration,
            FilePath = filePath,
            Status = "new",
            CreatedAt = DateTime.UtcNow
        };

        _context.Projects.Add(project);
    await _context.SaveChangesAsync();

    return Ok(project);
}

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateProject(Guid id, [FromForm] CreateProjectDto dto)
    {
        var project = await _context.Projects.FirstOrDefaultAsync(p => p.Id == id);

        if (project == null)
            return NotFound("Project not found");

        string filePath = project.FilePath;

        if (dto.File != null)
        {
            var folder = Path.Combine(Directory.GetCurrentDirectory(), "Uploads");

            if (!Directory.Exists(folder))
                Directory.CreateDirectory(folder);

            var fileName = Guid.NewGuid() + Path.GetExtension(dto.File.FileName);
            var fullPath = Path.Combine(folder, fileName);

            using (var stream = new FileStream(fullPath, FileMode.Create))
            {  
                await dto.File.CopyToAsync(stream);
            }

            filePath = fileName;
        }

        project.Title = dto.Title;
        project.Type = dto.Type;
        project.Github = dto.Github;
        project.Description = dto.Description;

        project.StartDate = dto.StartDate.HasValue
            ? DateTime.SpecifyKind(dto.StartDate.Value, DateTimeKind.Utc)
            : null;

        project.EndDate = dto.EndDate.HasValue
            ? DateTime.SpecifyKind(dto.EndDate.Value, DateTimeKind.Utc)
            : null;

        project.Duration = dto.Duration;
        project.FilePath = filePath;

        await _context.SaveChangesAsync();

        return Ok(project);
    }

    // DELETE: api/projects/{id}
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteProject(int id)
    {
        var project = await _context.Projects.FindAsync(id);

        if (project == null)
            return NotFound();

        _context.Projects.Remove(project);
        await _context.SaveChangesAsync();

        return Ok();
    }
    [HttpPut("status/{id}")]
    public async Task<IActionResult> UpdateStatus(Guid id, [FromBody] UpdateStatusDto dto)
    {
        if (dto == null || string.IsNullOrEmpty(dto.Status))
            return BadRequest("Invalid status");

        var project = await _context.Projects.FindAsync(id);

        if (project == null)
            return NotFound();

        project.Status = dto.Status;

        await _context.SaveChangesAsync();

        return Ok(project);
    }
}