using Lump_api_v3.Data;
using Lump_api_v3.DTOs;
using Lump_api_v3.Helpers;
using Lump_api_v3.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[ApiController]
[Route("api/profile")]
public class ProfileController : ControllerBase
{
    private readonly AppDbContext _db;

    public ProfileController(AppDbContext db)
    {
        _db = db;
    }

    // POST /api/profile  
    // Creates user + profile if not exists
    [HttpPost]
    public async Task<IActionResult> CreateOrUpdateProfile([FromBody] CreateProfileDto dto)
    {
        if (dto == null)
            return BadRequest("Invalid request.");

        if (string.IsNullOrWhiteSpace(dto.Email))
            return BadRequest("Email is required.");

        if (string.IsNullOrWhiteSpace(dto.Username))
            return BadRequest("Username is required.");

        var existingUserByEmail = await _db.Users
            .FirstOrDefaultAsync(u => u.Email == dto.Email);

        var existingUserByUsername = await _db.Users
            .FirstOrDefaultAsync(u => u.Username == dto.Username);

        // 🚨 Prevent duplicate usernames
        if (existingUserByUsername != null && existingUserByEmail == null)
            return BadRequest("Username already exists.");

        User user;

        // CREATE
        if (existingUserByEmail == null)
        {
            if (string.IsNullOrWhiteSpace(dto.PasswordHash))
                return BadRequest("Password is required.");

            user = new User
            {
                Id = Guid.NewGuid(),
                FullName = dto.FullName,
                Username = dto.Username,
                Email = dto.Email,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.PasswordHash),
                CreatedAt = DateTime.UtcNow,
                SystemRole = "USER"
            };

            _db.Users.Add(user);
        }
        // UPDATE
        else
        {
            user = existingUserByEmail;
        }

        // Validate ExperienceLevel
        var experienceLevel = dto.ExperienceLevel?.Trim().ToUpper();

        if (experienceLevel != "FRESHER" && experienceLevel != "EXPERIENCED")
            return BadRequest("ExperienceLevel must be FRESHER or EXPERIENCED");

        user.FullName = dto.FullName;
        user.Username = dto.Username;
        user.JobRole = dto.JobRole;
        user.ExperienceLevel = experienceLevel;
        user.ExperienceYears = dto.ExperienceYears;
        user.Education = dto.Education;
        user.Location = dto.Location;

        await _db.SaveChangesAsync();

        return Ok(new
        {
            userId = user.Id,
            user
        });
    }
    [HttpGet("{id}")]
    public async Task<IActionResult> GetProfile(Guid id)
    {
        var user = await _db.Users.FindAsync(id);

        if (user == null)
            return NotFound("User not found");

        return Ok(new
        {
            user.FullName,
            user.Username,
            user.Email,
            user.JobRole,
            user.ExperienceLevel,
            user.ExperienceYears,
            user.Education,
            user.Location
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateProfile(Guid id, [FromBody] UpdateProfileDto dto)
    {
        var user = await _db.Users.FindAsync(id);

        if (user == null)
            return NotFound("User not found");

        user.FullName = dto.FullName;
        user.Username = dto.Username;
        user.Email = dto.Email;
        user.JobRole = dto.JobRole;
        user.ExperienceLevel = dto.ExperienceLevel;
        user.ExperienceYears = dto.ExperienceYears;
        user.Education = dto.Education;
        user.Location = dto.Location;

        await _db.SaveChangesAsync();

        return Ok(new { message = "Profile updated successfully" });
    }

    [Authorize]
    [HttpGet("me")]
    public async Task<IActionResult> GetMyProfile()
    {
        var user = await UserContextHelper
            .GetCurrentUser(HttpContext, _db);

        return Ok(user);
    }

}
