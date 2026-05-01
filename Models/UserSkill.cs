namespace Lump_api_v3.Models
{
    public class UserSkill
    {
        public Guid Id { get; set; }

        public Guid UserId { get; set; }
        public Guid SkillId { get; set; }

        public string? Level { get; set; } // BEGINNER | INTERMEDIATE | ADVANCED
        public int? YearsOfExperience { get; set; }

        // Navigation (IMPORTANT)
        public User User { get; set; } = null!;
        public Skill Skill { get; set; } = null!;
    }

}
