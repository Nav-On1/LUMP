namespace Lump_api_v3.DTOs
{
    public class UserSkillDto
    {
        public Guid SkillId { get; set; }
        public string Name { get; set; } = null!;
        public string? Category { get; set; }
        public string? Level { get; set; }
        public int? YearsOfExperience { get; set; }
    }
}
