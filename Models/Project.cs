using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

[Table("projects")] // match your actual table name in PostgreSQL
public class Project
{
    [Key]
    [Column("id")]
    public Guid Id { get; set; }
    [Column("user_id")]
    public Guid UserId { get; set; }
    [Column("title")]
    public string Title { get; set; }
    [Column("description")]
    public string Description { get; set; }

    [Column("type")]
    public string Type { get; set; }

    [Column("github")]
    public string Github { get; set; }

    [Column("startdate")]
    public DateTime? StartDate { get; set; }

    [Column("enddate")]
    public DateTime? EndDate { get; set; }

    [Column("duration")]
    public string Duration { get; set; }

    [Column("filepath")]
    public string FilePath { get; set; }

    [Column("status")]
    public string Status { get; set; }

    [Column("createdat")]  // Or [Column("createdat")] if that is your actual column
    public DateTime CreatedAt { get; set; }
}