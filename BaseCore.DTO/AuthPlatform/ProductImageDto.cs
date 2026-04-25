using Microsoft.AspNetCore.Http;

namespace BaseCore.DTO
{
    public class ProductImageDto
    {
        public IFormFile? ImageFile { get; set; }
    }
}