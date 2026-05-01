using Lump_api_v3.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[ApiController]
[Route("api/skills")]
public class SkillsController : ControllerBase
{
    private readonly AppDbContext _db;

    public SkillsController(AppDbContext db)
    {
        _db = db;
    }

    // GET /api/skills
    [HttpGet]
    public async Task<IActionResult> GetSkills()
    {
        return Ok(await _db.Skills.OrderBy(s => s.Name).ToListAsync());
    }
}
