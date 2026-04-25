using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using BaseCore.Entities;
using BaseCore.Repository.EFCore;
using BaseCore.DTO;

namespace BaseCore.APIService.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductsController : ControllerBase
    {
        private readonly IProductRepositoryEF _productRepository;
        private readonly ICategoryRepositoryEF _categoryRepository;

        public ProductsController(IProductRepositoryEF productRepository, ICategoryRepositoryEF categoryRepository)
        {
            _productRepository = productRepository;
            _categoryRepository = categoryRepository;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll(
            [FromQuery] string? keyword,
            [FromQuery] int? categoryId,
            [FromQuery] int page = 1,
            [FromQuery] int pageSize = 10)
        {
            var (products, totalCount) = await _productRepository.SearchAsync(keyword, categoryId, page, pageSize);
            var productDtos = products.Select(p => new ProductDto
            {
                Id = p.Id,
                Name = p.Name,
                Price = p.Price,
                Stock = p.Stock,
                ImageUrl = p.ImageUrl,
                Description = p.Description,
                CategoryId = p.CategoryId,
                Brand = p.Brand,
                OldPrice = p.OldPrice,
                DiscountPercent = p.DiscountPercent,
                InstallmentAvailable = p.InstallmentAvailable,
                PointReward = p.PointReward,
                Specifications = p.Specifications,
                CategoryName = p.Category?.Name
            });

            return Ok(new
            {
                items = productDtos,
                totalCount,
                page,
                pageSize,
                totalPages = (int)Math.Ceiling((double)totalCount / pageSize)
            });
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var product = await _productRepository.GetByIdAsync(id);
            if (product == null)
                return NotFound(new { message = "Product not found" });

            var dto = new ProductDto
            {
                Id = product.Id,
                Name = product.Name,
                Price = product.Price,
                Stock = product.Stock,
                ImageUrl = product.ImageUrl,
                Description = product.Description,
                CategoryId = product.CategoryId,
                Brand = product.Brand,
                OldPrice = product.OldPrice,
                DiscountPercent = product.DiscountPercent,
                InstallmentAvailable = product.InstallmentAvailable,
                PointReward = product.PointReward,
                Specifications = product.Specifications,
                CategoryName = product.Category?.Name
            };
            return Ok(dto);
        }

        [HttpPost("upload-image")]
        [Authorize]
        public async Task<IActionResult> UploadImage(IFormFile imageFile)
        {
            if (imageFile == null || imageFile.Length == 0)
                return BadRequest(new { message = "No file uploaded" });

            var allowedExtensions = new[] { ".jpg", ".jpeg", ".png", ".gif", ".webp" };
            var fileExtension = Path.GetExtension(imageFile.FileName).ToLowerInvariant();
            if (!allowedExtensions.Contains(fileExtension))
                return BadRequest(new { message = "Only image files are allowed" });

            if (imageFile.Length > 5 * 1024 * 1024)
                return BadRequest(new { message = "File size must be less than 5MB" });

            var uniqueFileName = $"{Guid.NewGuid()}{fileExtension}";
            var uploadPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "images", "products");
            if (!Directory.Exists(uploadPath))
                Directory.CreateDirectory(uploadPath);

            var filePath = Path.Combine(uploadPath, uniqueFileName);
            using (var stream = new FileStream(filePath, FileMode.Create))
            {
                await imageFile.CopyToAsync(stream);
            }

            var imageUrl = $"/images/products/{uniqueFileName}";
            return Ok(new { imageUrl });
        }

        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Create([FromForm] ProductCreateDto dto)
        {
            var category = await _categoryRepository.GetByIdAsync(dto.CategoryId);
            if (category == null)
                return BadRequest(new { message = "Category not found" });

            string imageUrl = "";
            if (dto.ImageFile != null && dto.ImageFile.Length > 0)
            {
                var uploadResult = await SaveImageFile(dto.ImageFile);
                if (uploadResult.Success)
                    imageUrl = uploadResult.ImageUrl;
                else
                    return BadRequest(new { message = uploadResult.Error });
            }

            var product = new Product
            {
                Name = dto.Name,
                Price = dto.Price,
                Stock = dto.Stock,
                CategoryId = dto.CategoryId,
                Description = dto.Description ?? "",
                ImageUrl = imageUrl,
                Brand = dto.Brand,
                OldPrice = dto.OldPrice,
                DiscountPercent = dto.DiscountPercent,
                InstallmentAvailable = dto.InstallmentAvailable,
                PointReward = dto.PointReward,
                Specifications = dto.Specifications
            };

            await _productRepository.AddAsync(product);
            return CreatedAtAction(nameof(GetById), new { id = product.Id }, product);
        }

        [HttpPut("{id}")]
        [Authorize]
        public async Task<IActionResult> Update(int id, [FromForm] ProductUpdateDto dto)
        {
            var product = await _productRepository.GetByIdAsync(id);
            if (product == null)
                return NotFound(new { message = "Product not found" });

            if (!string.IsNullOrEmpty(dto.Name)) product.Name = dto.Name;
            if (dto.Price.HasValue) product.Price = dto.Price.Value;
            if (dto.Stock.HasValue) product.Stock = dto.Stock.Value;
            if (dto.CategoryId.HasValue) product.CategoryId = dto.CategoryId.Value;
            if (dto.Description != null) product.Description = dto.Description;
            if (dto.Brand != null) product.Brand = dto.Brand;
            if (dto.OldPrice.HasValue) product.OldPrice = dto.OldPrice;
            if (dto.DiscountPercent.HasValue) product.DiscountPercent = dto.DiscountPercent;
            if (dto.InstallmentAvailable.HasValue) product.InstallmentAvailable = dto.InstallmentAvailable.Value;
            if (dto.PointReward.HasValue) product.PointReward = dto.PointReward;
            if (dto.Specifications != null) product.Specifications = dto.Specifications;

            if (dto.ImageFile != null && dto.ImageFile.Length > 0)
            {
                var uploadResult = await SaveImageFile(dto.ImageFile);
                if (uploadResult.Success)
                    product.ImageUrl = uploadResult.ImageUrl;
                else
                    return BadRequest(new { message = uploadResult.Error });
            }

            await _productRepository.UpdateAsync(product);
            return Ok(product);
        }

        [HttpDelete("{id}")]
        [Authorize]
        public async Task<IActionResult> Delete(int id)
        {
            var product = await _productRepository.GetByIdAsync(id);
            if (product == null)
                return NotFound(new { message = "Product not found" });

            await _productRepository.DeleteAsync(product);
            return Ok(new { message = "Product deleted successfully" });
        }

        [HttpGet("category/{categoryId}")]
        public async Task<IActionResult> GetByCategory(int categoryId)
        {
            var products = await _productRepository.GetByCategoryAsync(categoryId);
            return Ok(products);
        }

        private async Task<(bool Success, string ImageUrl, string Error)> SaveImageFile(IFormFile imageFile)
        {
            var allowedExtensions = new[] { ".jpg", ".jpeg", ".png", ".gif", ".webp" };
            var fileExtension = Path.GetExtension(imageFile.FileName).ToLowerInvariant();
            if (!allowedExtensions.Contains(fileExtension))
                return (false, "", "Only image files are allowed");

            if (imageFile.Length > 5 * 1024 * 1024)
                return (false, "", "File size must be less than 5MB");

            var uniqueFileName = $"{Guid.NewGuid()}{fileExtension}";
            var uploadPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "images", "products");
            if (!Directory.Exists(uploadPath))
                Directory.CreateDirectory(uploadPath);

            var filePath = Path.Combine(uploadPath, uniqueFileName);
            using (var stream = new FileStream(filePath, FileMode.Create))
            {
                await imageFile.CopyToAsync(stream);
            }

            var imageUrl = $"/images/products/{uniqueFileName}";
            return (true, imageUrl, "");
        }
    }

    public class ProductCreateDto
    {
        public string Name { get; set; } = "";
        public decimal Price { get; set; }
        public int Stock { get; set; }
        public int CategoryId { get; set; }
        public string? Description { get; set; }
        public string? ImageUrl { get; set; }
        public IFormFile? ImageFile { get; set; }

        public string? Brand { get; set; }
        public decimal? OldPrice { get; set; }
        public int? DiscountPercent { get; set; }
        public bool InstallmentAvailable { get; set; }
        public decimal? PointReward { get; set; }
        public string? Specifications { get; set; }
    }

    public class ProductUpdateDto
    {
        public string? Name { get; set; }
        public decimal? Price { get; set; }
        public int? Stock { get; set; }
        public int? CategoryId { get; set; }
        public string? Description { get; set; }
        public string? ImageUrl { get; set; }
        public IFormFile? ImageFile { get; set; }

        public string? Brand { get; set; }
        public decimal? OldPrice { get; set; }
        public int? DiscountPercent { get; set; }
        public bool? InstallmentAvailable { get; set; }
        public decimal? PointReward { get; set; }
        public string? Specifications { get; set; }
    }
}