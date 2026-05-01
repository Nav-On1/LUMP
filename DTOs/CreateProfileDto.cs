namespace Lump_api_v3.DTOs
{
    public class CreateProfileDto
    {
        public string FullName { get; set; } = null!;
        public string Username { get; set; } = null!;
        public string Email { get; set; } = null!; // REQUIRED to identify user

        public string JobRole { get; set; } = null!;
        public string ExperienceLevel { get; set; } = null!;
        public int? ExperienceYears { get; set; }
        public string? Education { get; set; }
        public string? Location { get; set; }
        public string PasswordHash { get; set; } = null!;
      //  public string Password { get; set; } = null!;


    }

}
