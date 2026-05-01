using Lump_api_v3.Data;
using Lump_api_v3.Helpers;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[ApiController]
[Route("api/dashboard")]
[Authorize]
public class DashboardController : ControllerBase
{
    private readonly AppDbContext _db;

    public DashboardController(AppDbContext db)
    {
        _db = db;
    }

    //[HttpGet]
    //public async Task<IActionResult> GetSummary()
    //{
    //    var user = await UserContextHelper
    //        .GetCurrentUser(HttpContext, _db);

    //    return Ok(new
    //    {
    //        projects = await _db.Projects.CountAsync(p => p.UserId == user.Id),
    //        skills = await _db.UserSkills.CountAsync(s => s.UserId == user.Id),
    //        notes = await _db.Notes.CountAsync(n => n.UserId == user.Id),
    //        resumesGenerated = 0,
    //        portfoliosGenerated = 0
    //    });
    //}
}
