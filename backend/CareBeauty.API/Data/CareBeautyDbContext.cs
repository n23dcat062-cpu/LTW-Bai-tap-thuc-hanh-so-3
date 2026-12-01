using Microsoft.EntityFrameworkCore;
using CareBeauty.API.Models;

namespace CareBeauty.API.Data
{
    public class CareBeautyDbContext : DbContext
    {
        public CareBeautyDbContext(
            DbContextOptions<CareBeautyDbContext> options
        ) : base(options)
        {
        }

        public DbSet<Product> Products { get; set; } = null!;

        public DbSet<User> Users { get; set; } = null!;

        protected override void OnModelCreating(
            ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Product>()
                .Property(p => p.Price)
                .HasPrecision(18, 2);

            modelBuilder.Entity<User>()
                .HasIndex(u => u.Email)
                .IsUnique();
        }
    }
}