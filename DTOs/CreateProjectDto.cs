using System.ComponentModel.DataAnnotations.Schema;

namespace Lump_api_v3.DTOs
{
    public class CreateProjectDto
    {
        public Guid UserId { get; set; }
       
        public string Title { get; set; }
          
        public string Type { get; set; }

        public string Github { get; set; }

        public string Description { get; set; }

        public DateTime? StartDate { get; set; }

        public DateTime? EndDate { get; set; }

        public string Duration { get; set; }

        public IFormFile File { get; set; }
    }
}
