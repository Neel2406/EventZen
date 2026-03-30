using System.ComponentModel.DataAnnotations;


namespace backend.Models
{
    public class Event
    {
        public int Id{ get; set; }
        
        [Required(ErrorMessage = "Event name is required")]
        public string Name{ get; set; }

        [Required(ErrorMessage = "Event date is required")]
         public DateTime EventDateTime{ get; set; }

        [Required(ErrorMessage = "Venue is required")]
         public int VenueId{ get; set; }
         
        public Venue? Venue{get; set; }
        public int VendorId { get; set; } 
    }
}