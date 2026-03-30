using Microsoft.AspNetCore.Mvc;
using backend.Models;
using System.Linq;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.WebUtilities;
using backend.Data;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class VenueController: ControllerBase
    {
        private readonly AppDbContext _context;
        public VenueController(AppDbContext context)
        {
            _context=context;
        }

        //to show all venues--
        [HttpGet]
        public async Task<IActionResult> GetVenues()
        {
            var venues = await _context.Venues.ToListAsync();
            return Ok(venues);
        }

        //to show venue by id--
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var venue =await _context.Venues.FindAsync(id);
            if(venue==null)
                return NotFound(new { message = "Venue not found" });
            
            return CreatedAtAction(nameof(GetById), new { id = venue.Id }, venue);
        }
        //adding venue 
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> CreateVenue(Venue venue)
        {
            if (!ModelState.IsValid)
            return BadRequest(ModelState);
            _context.Venues.Add(venue);
           await  _context.SaveChangesAsync();
            return Ok(venue);
        }
        //deleting
        [Authorize (Roles = "Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult>  Delete(int id)
        {
            var venue =await _context.Venues.FindAsync(id);
            if(venue==null)return NotFound();

            _context.Venues.Remove(venue);
            await  _context.SaveChangesAsync();

            return NoContent();
        }
    }    
}