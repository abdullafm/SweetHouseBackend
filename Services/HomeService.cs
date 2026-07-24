using Frontend_to_Backend.Data;
using Frontend_to_Backend.Models;
using Frontend_to_Backend.Services.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace Frontend_to_Backend.Services
{
    public class HomeService : IHomeService
    {
        private readonly AppDbContext _context;
        public HomeService(AppDbContext context)
        {
            _context = context;
        }
            public async Task<IEnumerable<Slider>> GetSlidersAsync()
        {
            IEnumerable<Slider> slider = await _context.Sliders.ToListAsync();
            return slider;
        }
    }
}
