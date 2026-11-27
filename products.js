// Danh sách 8 sản phẩm của Mộc Café chia thành 2 nhóm: Cà phê hạt & Dụng cụ pha chế
const PRODUCTS = [
  {
    id: "cf-arabica-caudat",
    name: "Arabica Cầu Đất Rang Vừa (250g)",
    category: "Cà phê hạt",
    categorySlug: "ca-phe-hat",
    description: "Hương hoa quả nhẹ nhàng, chua thanh dễ chịu, hậu vị ngọt tự nhiên.",
    price: 145000,
    emoji: "☕",
    bgColor: "linear-gradient(135deg, #f3e1d0 0%, #dfc0a3 100%)"
  },
  {
    id: "cf-robusta-daklak",
    name: "Robusta Đắk Lắk Đậm Vị (500g)",
    category: "Cà phê hạt",
    categorySlug: "ca-phe-hat",
    description: "Vị đắng đậm truyền thống, hương sô-cô-la đen, hợp pha phin và cà phê sữa đá.",
    price: 120000,
    emoji: "🫘",
    bgColor: "linear-gradient(135deg, #e7d1be 0%, #c9a384 100%)"
  },
  {
    id: "cf-blend-phin",
    name: "Blend Phin Truyền Thống (250g)",
    category: "Cà phê hạt",
    categorySlug: "ca-phe-hat",
    description: "Phối trộn 70% Robusta và 30% Arabica, cân bằng giữa độ đậm và hương thơm.",
    price: 135000,
    emoji: "🔥",
    bgColor: "linear-gradient(135deg, #f0d7c4 0%, #d8ab88 100%)"
  },
  {
    id: "cf-coldbrew-camthao",
    name: "Cold Brew Hương Cam Thảo (250g)",
    category: "Cà phê hạt",
    categorySlug: "ca-phe-hat",
    description: "Rang sáng chuyên biệt cho ủ lạnh, vị thanh mát, thoảng hương cam vàng.",
    price: 155000,
    emoji: "🧊",
    bgColor: "linear-gradient(135deg, #e2ece6 0%, #b8d0c1 100%)"
  },
  {
    id: "dc-phin-nhom",
    name: "Phin Nhôm Truyền Thống (170ml)",
    category: "Dụng cụ pha chế",
    categorySlug: "dung-cu-pha-che",
    description: "Nhôm dày giữ nhiệt tốt, lỗ lọc đều giúp chiết xuất cà phê đậm đà chuẩn gu Việt.",
    price: 65000,
    emoji: "🫖",
    bgColor: "linear-gradient(135deg, #ebe6e0 0%, #cfc6bc 100%)"
  },
  {
    id: "dc-pheu-v60",
    name: "Phễu Lọc V60 Sứ Trắng (Size 02)",
    category: "Dụng cụ pha chế",
    categorySlug: "dung-cu-pha-che",
    description: "Rãnh xoắn ốc giúp nước thoát đều, phù hợp pha Pour Over cho 1–3 tách.",
    price: 185000,
    emoji: "⏳",
    bgColor: "linear-gradient(135deg, #f5efe8 0%, #dfd2c3 100%)"
  },
  {
    id: "dc-am-co-ngong",
    name: "Ấm Cổ Ngỗng Rót Tay (600ml)",
    category: "Dụng cụ pha chế",
    categorySlug: "dung-cu-pha-che",
    description: "Thép không gỉ phủ sơn nhám, vòi rót mảnh dễ kiểm soát dòng nước.",
    price: 320000,
    emoji: "🫗",
    bgColor: "linear-gradient(135deg, #e4e8ec 0%, #c1cad3 100%)"
  },
  {
    id: "dc-coi-xay-tay",
    name: "Cối Xay Cà Phê Cầm Tay Lưỡi Thép",
    category: "Dụng cụ pha chế",
    categorySlug: "dung-cu-pha-che",
    description: "Điều chỉnh nhiều cỡ xay từ phin đến Pour Over, nhỏ gọn dễ mang theo.",
    price: 450000,
    emoji: "⚙️",
    bgColor: "linear-gradient(135deg, #e8dfd8 0%, #c5b3a3 100%)"
  }
];
