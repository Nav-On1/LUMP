namespace Lump_api_v3.DTOs
{
    public class AddUserSkillDto
    {
        public Guid SkillId { get; set; }
        public string? Level { get; set; }
        public int? YearsOfExperience { get; set; }
    }

}
