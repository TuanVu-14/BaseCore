// BaseCore.DTO/ProductDto.cs
namespace BaseCore.DTO
{
    public class ProductDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = "";
        public decimal Price { get; set; }
        public int Stock { get; set; }
        public string ImageUrl { get; set; } = "";
        public string Description { get; set; } = "";
        public int CategoryId { get; set; }
        public string? Brand { get; set; }
        public string? CategoryName { get; set; }

        public decimal? OldPrice { get; set; }
        public int? DiscountPercent { get; set; }
        public bool InstallmentAvailable { get; set; }
        public decimal? PointReward { get; set; }
        public string? Specifications { get; set; }
    }
}