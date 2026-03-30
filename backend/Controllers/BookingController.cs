using Microsoft.AspNetCore.Mvc;
using backend.Models;
using System.Linq;
using Microsoft.AspNetCore.Authorization;
using backend.Data;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BookingController : ControllerBase
    {
        private readonly AppDbContext _context;
        public BookingController(AppDbContext context)
        {
            _context = context;
        }
        //gettng all the bookings--
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var bookings = await _context.Bookings.ToListAsync();
            return Ok(bookings);
        }
        //creationg of booking by custmer--
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> Create(Booking booking)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

                if (string.IsNullOrEmpty(userId))
                    return Unauthorized();

                int parsedUserId = int.Parse(userId);

            var selectedEvent = await _context.Events.FirstOrDefaultAsync(e=>e.Id==booking.EventId);

            if (selectedEvent == null)
            {
                return BadRequest(new { message = "Event does not exist" });
            }

            var conflict = await _context.Bookings
            .AnyAsync(b =>
                b.UserId == parsedUserId &&
                _context.Events
                    .Where(e => e.Id == b.EventId)
                    .Select(e => e.EventDateTime)
                    .FirstOrDefault() == selectedEvent.EventDateTime
            );
            if (conflict)
            {
                return BadRequest(new { message = "You already have a booking at this time" });
            }

            booking.UserId = parsedUserId;
            
            booking.BookingDate=DateTime.Now;

            _context.Bookings.Add(booking);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetAll), new { id = booking.Id }, booking);
        }
        [Authorize]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

            var booking = await _context.Bookings.FindAsync(id);
            if (booking == null) return NotFound();

            if (booking.UserId != int.Parse(userId))
                return Forbid();

            _context.Bookings.Remove(booking);
            await _context.SaveChangesAsync();

            return NoContent();
        }
          
    }
}