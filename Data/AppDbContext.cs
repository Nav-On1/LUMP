//using Lump_api_v3.Models;
//using Microsoft.EntityFrameworkCore;
//using System;
//using System.Collections.Generic;

//namespace Lump_api_v3.Data
//{
//    public class AppDbContext : DbContext
//    {
//        public AppDbContext(DbContextOptions<AppDbContext> options)
//       : base(options) { }

//    //public DbSet<User> Users => Set<User>();
//    //public DbSet<Skill> Skills => Set<Skill>();
//    // public DbSet<UserSkill> UserSkills => Set<UserSkill>();

//    //public DbSet<Project> Projects => Set<Project>();
//    //public DbSet<Note> Notes => Set<Note>();

//    //    protected override void OnModelCreating(ModelBuilder modelBuilder)
//    //    {
//    //        modelBuilder.Entity<UserSkill>()
//    //            .HasOne(us => us.User)
//    //            .WithMany()
//    //            .HasForeignKey(us => us.UserId);

//    //        modelBuilder.Entity<UserSkill>()
//    //            .HasOne(us => us.Skill)
//    //            .WithMany(s => s.UserSkills)
//    //            .HasForeignKey(us => us.SkillId);

//    //        // Prevent duplicate skills per user
//    //        modelBuilder.Entity<UserSkill>()
//    //            .HasIndex(us => new { us.UserId, us.SkillId })
//    //            .IsUnique();
//    //    }


//    }


//}
using Lump_api_v3.Models;
using Microsoft.EntityFrameworkCore;

namespace Lump_api_v3.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options) { }

        public DbSet<User> Users { get; set; } = null!;
        public DbSet<Skill> Skills { get; set; } = null!;
        public DbSet<UserSkill> UserSkills { get; set; } = null!;
        public DbSet<Project> Projects => Set<Project>();
        public DbSet<Note> Notes => Set<Note>();
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // 🔑 Explicit table mapping (MANDATORY for PostgreSQL)
            modelBuilder.Entity<User>().ToTable("users");
            modelBuilder.Entity<Skill>().ToTable("skills");
            modelBuilder.Entity<UserSkill>().ToTable("user_skills");
            modelBuilder.Entity<Project>().ToTable("projects");
        }
    }
}
