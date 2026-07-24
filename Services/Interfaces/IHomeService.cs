using Frontend_to_Backend.Models;

namespace Frontend_to_Backend.Services.Interfaces
{
    public interface IHomeService
    {
        Task<IEnumerable<Slider>> GetSlidersAsync();
    }
}
