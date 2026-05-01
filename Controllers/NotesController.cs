using Lump_api_v3.Data;
using Lump_api_v3.Helpers;
using Lump_api_v3.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[ApiController]
[Route("api/notes")]
[Authorize]
public class NotesController : ControllerBase
{
    private readonly AppDbContext _db;

    public NotesController(AppDbContext db)
    {
        _db = db;
    }

    //[HttpGet]
    //public async Task<IActionResult> GetNotes()
    //{
    //    var user = await UserContextHelper
    //        .GetCurrentUser(HttpContext, _db);

    //    return Ok(await _db.Notes
    //        .Where(n => n.UserId == user.Id)
    //        .ToListAsync());
    //}

    //[HttpPost]
    //public async Task<IActionResult> AddNote(Note note)
    //{
    //    var user = await UserContextHelper
    //        .GetCurrentUser(HttpContext, _db);

    //    note.Id = Guid.NewGuid();
    //    note.UserId = user.Id;

    //    _db.Notes.Add(note);
    //    await _db.SaveChangesAsync();

    //    return Ok(note);
    //}

    //[HttpDelete("{id}")]
    //public async Task<IActionResult> DeleteNote(Guid id)
    //{
    //    var user = await UserContextHelper
    //        .GetCurrentUser(HttpContext, _db);

    //    var note = await _db.Notes
    //        .FirstOrDefaultAsync(n =>
    //            n.Id == id && n.UserId == user.Id);

    //    if (note == null)
    //        return NotFound();

    //    _db.Notes.Remove(note);
    //    await _db.SaveChangesAsync();

    //    return NoContent();
    //}
}
