using Lump_api_v3.Data;
using Lump_api_v3.DTOs;
using Lump_api_v3.Helpers;
using Lump_api_v3.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System;

[ApiController]
[Route("api/user-skills")]
[Authorize]
public class UserSkillsController : ControllerBase
{
    private readonly AppDbContext _db;

    public UserSkillsController(AppDbContext db)
    {
        _db = db;
    }

    // GET /api/user-skills
    //[HttpGet]
    //public async Task<IActionResult> GetUserSkills()
    //{
    //    var user = await UserContextHelper
    //        .GetCurrentUser(HttpContext, _db);

    //    var skills = await _db.UserSkills
    //        .Where(us => us.UserId == user.Id)
    //        .Include(us => us.Skill)
    //        .OrderBy(us => us.Skill.Category)
    //        .ThenBy(us => us.Skill.Name)
    //        .Select(us => new UserSkillDto
    //        {
    //            SkillId = us.SkillId,
    //            Name = us.Skill.Name,
    //            Category = us.Skill.Category,
    //            Level = us.Level,
    //            YearsOfExperience = us.YearsOfExperience
    //        })
    //        .ToListAsync();

    //    return Ok(skills);
    //}

    // POST /api/user-skills
    //[HttpPost]
    //public async Task<IActionResult> AddSkill(AddUserSkillDto dto)
    //{
    //    var user = await UserContextHelper
    //        .GetCurrentUser(HttpContext, _db);

    //    var entity = new UserSkill
    //    {
    //        Id = Guid.NewGuid(),
    //        UserId = user.Id,
    //        SkillId = dto.SkillId,
    //        Level = dto.Level,
    //        YearsOfExperience = dto.YearsOfExperience
    //    };

    //    _db.UserSkills.Add(entity);
    //    await _db.SaveChangesAsync();

    //    return Ok(entity);
    //}

    //// DELETE /api/user-skills/{skillId}
    //[HttpDelete("{skillId}")]
    //public async Task<IActionResult> RemoveSkill(Guid skillId)
    //{
    //    var user = await UserContextHelper
    //        .GetCurrentUser(HttpContext, _db);

    //    var skill = await _db.UserSkills
    //        .FirstOrDefaultAsync(x =>
    //            x.SkillId == skillId && x.UserId == user.Id);

    //    if (skill == null)
    //        return NotFound();

    //    _db.UserSkills.Remove(skill);
    //    await _db.SaveChangesAsync();

    //    return NoContent();
    //}
}
