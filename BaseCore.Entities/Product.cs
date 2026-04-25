// BaseCore.Entities/Product.cs
namespace BaseCore.Entities
{
    public class Product
    {
        public int Id { get; set; }
        public string Name { get; set; } = "";
        public decimal Price { get; set; }
        public int Stock { get; set; }
        public string ImageUrl { get; set; } = "";
        public string Description { get; set; } = "";
        public int CategoryId { get; set; }
        public Category? Category { get; set; }

        // Thêm thuộc tính Brand
        public string? Brand { get; set; }

        // Các trường mới
        public decimal? OldPrice { get; set; }
        public int? DiscountPercent { get; set; }
        public bool InstallmentAvailable { get; set; } = false;
        public decimal? PointReward { get; set; }
        public string? Specifications { get; set; }
    }
}