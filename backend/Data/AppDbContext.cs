using Microsoft.EntityFrameworkCore;
using backend.Models;

namespace backend.Data
{
    public class AppDbContext: DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
            
        }
        public DbSet<Event> Events{get; set;}
        public DbSet<Venue> Venues{get;set; }
        public DbSet<Booking> Bookings{get;set;}
    }
}