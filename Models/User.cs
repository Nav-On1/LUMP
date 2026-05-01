//namespace Lump_api_v3.Models
//{
//    public class User
//    {

//        public Guid Id { get; set; }
//        public string KeycloakUserId { get; set; } = null!;
//        public string FullName { get; set; } = null!;
//        public string Username { get; set; } = null!;
//        public string Email { get; set; } = null!;
//        public string JobRole { get; set; } = null!;
//        public string ExperienceLevel { get; set; } = null!;
//        public int? ExperienceYears { get; set; }
//        public string SystemRole { get; set; } = "USER";
//        public DateTime Createdat { get; set; }

//        public string Education { get; set; }

//        public string Location { get; set; }


//    }
//}
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Lump_api_v3.Models
{
    [Table("users")]
    public class User
    {
        [Key]
        [Column("id")]
        public Guid Id { get; set; }

       // [Column("keycloak_user_id")]
      //  public string? KeycloakUserId { get; set; }="Present Dummy";


        [Column("full_name")]
        public string? FullName { get; set; }

        [Column("username")]
        public string? Username { get; set; }

        [Column("email")]
        public string? Email { get; set; }

        [Column("job_role")]
        public string? JobRole { get; set; }

        [Column("experience_level")]
        public string? ExperienceLevel { get; set; }

        [Column("experience_years")]
        public int? ExperienceYears { get; set; }

        [Column("education")]
        public string? Education { get; set; }

        [Column("location")]
        public string? Location { get; set; }

        [Column("system_role")]
        public string? SystemRole { get; set; }

        [Column("created_at")]
        public DateTime CreatedAt { get; set; }
        [Column("password_hash")]
        public string PasswordHash { get; set; } = null!;
        



    }
}
