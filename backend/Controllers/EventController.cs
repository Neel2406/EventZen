using Microsoft.AspNetCore.Mvc;
using backend.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using backend.Data;
using System.Security.Claims;

namespace backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EventController: ControllerBase
    {
        private readonly AppDbContext _context;
        public EventController(AppDbContext context)
        {
            _context= context;
        }
        //Getting all the events to show--
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var events= await _context.Events
            .Include(e => e.Venue).Select(e=> new
            {
                e.Id,
                e.Name,
                Date=e.EventDateTime.ToString("yyyy-MM-dd HH:mm"),
                e.VenueId,
                VenueName=e.Venue.Name 
            })
            .ToListAsync();
            return Ok(new { data = events });
        }

        [Authorize]
        [HttpPost]
        public async Task<IActionResult> Create(Event newEvent)
        {
            if (!ModelState.IsValid)
            return BadRequest(ModelState);
           //getting vendor id--

           var userId= User.FindFirstValue(ClaimTypes.NameIdentifier);

            if (string.IsNullOrEmpty(userId))
                return Unauthorized();

            newEvent.VendorId = int.Parse(userId);

           var conflict= await _context.Events.AnyAsync(e =>
                e.VenueId == newEvent.VenueId &&
                e.EventDateTime ==newEvent.EventDateTime
           );
            if (conflict)
            {
                return BadRequest(new { message = "Venue already booked at this time" });
            }
            _context.Events.Add(newEvent);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetAll), new { id = newEvent.Id }, newEvent);
        }
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var ev = await _context.Events.FindAsync(id);
            if (ev == null) return NotFound();

            _context.Events.Remove(ev);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}