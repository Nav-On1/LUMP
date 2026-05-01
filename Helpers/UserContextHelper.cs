using Lump_api_v3.Data;
using Lump_api_v3.Models;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace Lump_api_v3.Helpers
{
     public static class UserContextHelper
    {
        //public static async Task<User> GetCurrentUser(
        //    HttpContext http,
        //    AppDbContext db)
        //{
        //    var keycloakId = http.User.FindFirstValue("sub");

        //    if (keycloakId == null)
        //        throw new UnauthorizedAccessException();

        //    //  var user = await db.Users
        //    //     .FirstOrDefaultAsync(u => u.KeycloakUserId == keycloakId);

        //    //   if (user == null)
        //    //  throw new UnauthorizedAccessException();
        //    var user = string.Empty;
        //    return user;
        //}

        public static async Task<User> GetCurrentUser(
            HttpContext http,
            AppDbContext db)
        {
            var userId = http.User.FindFirstValue(ClaimTypes.NameIdentifier);

            if (string.IsNullOrEmpty(userId))
                throw new UnauthorizedAccessException("Invalid token");

            if (!Guid.TryParse(userId, out Guid guid))
                throw new UnauthorizedAccessException("Invalid user id format");

            var user = await db.Users
                .FirstOrDefaultAsync(u => u.Id == guid);

            if (user == null)
                throw new UnauthorizedAccessException("User not found");

            return user;
        }
    }

}
