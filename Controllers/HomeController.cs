using Frontend_to_Backend.Services.Interfaces;
using Frontend_to_Backend.ViewModels;
using Microsoft.AspNetCore.Mvc;

namespace Frontend_to_Backend.Controllers
{
    public class HomeController : Controller
    {
        private readonly IHomeService _homeService;
        public HomeController(IHomeService homeService)
        {
            _homeService = homeService;
        }
        public async Task<IActionResult> Index()
        {
            HomesVM model = new HomesVM()
            {
                Sliders = await _homeService.GetSlidersAsync()
            };
            return View(model);
        }
    }
}
