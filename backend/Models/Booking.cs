namespace backend.Models
{
    public class Booking
    {
        public int Id{ get; set; }
    
        public int EventId{ get; set;}
        public DateTime BookingDate{ get; set; }
        public int UserId { get; set; }
        public Event? Event { get; set; }  

    }
}