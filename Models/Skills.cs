namespace Lump_api_v3.Models
{
    public class Skill
    {
        public Guid Id { get; set; }
        public string Name { get; set; } = null!;
        public string? Category { get; set; }

        // Navigation
        public ICollection<UserSkill> UserSkills { get; set; } = new List<UserSkill>();

    }

}
