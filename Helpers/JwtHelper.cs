using Lump_api_v3.Models;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace Lump_api_v3.Helpers
{
    public class JwtHelper
    {
        private const string SecretKey ="THIS_IS_MY_SUPER_SECURE_32_CHAR_SECRET_KEY_123456";
        private const string Issuer = "LUMP_API";
        private const string Audience = "LUMP_CLIENT";

        public static string GenerateToken(User user)
        {
            var claims = new[]
            {
                new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
                new Claim(ClaimTypes.Email, user.Email ?? ""),
                new Claim(ClaimTypes.Role, user.SystemRole ?? "USER")
            };

            var key = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(SecretKey)
            );

            var creds = new SigningCredentials(
                key,
                SecurityAlgorithms.HmacSha256
            );

            var token = new JwtSecurityToken(
                issuer: Issuer,
                audience: Audience,
                claims: claims,
                expires: DateTime.UtcNow.AddHours(2),
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}
