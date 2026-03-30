using System.ComponentModel.DataAnnotations;

namespace backend.Models
{
    public class Venue
    {
        public int Id{ get; set; }

        [Required(ErrorMessage = "Venue name is required")]
        public string Name{ get; set; }= string.Empty;

        [Required(ErrorMessage = "Location is required")]

        public string Location{ get; set; }= string.Empty;
    }
}