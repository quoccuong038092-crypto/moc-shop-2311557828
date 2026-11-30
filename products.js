// Danh sách 8 sản phẩm của MANGOLI chia thành 2 nhóm: Xoài sấy dẻo & Trái cây sấy & Combo
const PRODUCTS = [
  {
    id: "mg-xoai-say-deo-tu-nhien",
    name: "Xoài Sấy Dẻo Tự Nhiên (200g)",
    category: "Xoài sấy dẻo",
    categorySlug: "xoai-say-deo",
    description: "100% xoài cát chín cây tuyển chọn, mềm dẻo vừa phải, giữ trọn vị chua ngọt thanh.",
    price: 85000,
    emoji: "🥭",
    bgColor: "linear-gradient(135deg, #FFF3CC 0%, #FFD56B 100%)"
  },
  {
    id: "mg-xoai-say-deo-tui-lon",
    name: "Xoài Sấy Dẻo Túi Tiết Kiệm (500g)",
    category: "Xoài sấy dẻo",
    categorySlug: "xoai-say-deo",
    description: "Túi zip tiện lợi cho văn phòng hoặc gia đình, không chất bảo quản, không phẩm màu.",
    price: 185000,
    emoji: "💛",
    bgColor: "linear-gradient(135deg, #FFEBB3 0%, #F5A623 100%)"
  },
  {
    id: "mg-xoai-say-muoi-ot",
    name: "Xoài Sấy Dẻo Muối Ớt (200g)",
    category: "Xoài sấy dẻo",
    categorySlug: "xoai-say-deo",
    description: "Vị xoài dẻo ngọt quyện muối ớt Tây Ninh cay nhẹ kích thích vị giác.",
    price: 95000,
    emoji: "🌶️",
    bgColor: "linear-gradient(135deg, #FFE4C4 0%, #F7A072 100%)"
  },
  {
    id: "mg-xoai-say-mat-ong",
    name: "Xoài Sấy Dẻo Mật Ong Gừng (200g)",
    category: "Xoài sấy dẻo",
    categorySlug: "xoai-say-deo",
    description: "Áo lớp mật ong rừng và gừng ấm nhẹ, thơm dịu, ăn vặt không ngán.",
    price: 105000,
    emoji: "🍯",
    bgColor: "linear-gradient(135deg, #FFF0C2 0%, #F3B749 100%)"
  },
  {
    id: "mg-thom-say-deo",
    name: "Thơm (Dứa) Sấy Dẻo Mật Đường (200g)",
    category: "Trái cây sấy & Combo",
    categorySlug: "trai-cay-say-combo",
    description: "Thơm chín vàng cắt khoanh sấy lạnh giữ độ dẻo, chua ngọt tự nhiên.",
    price: 75000,
    emoji: "🍍",
    bgColor: "linear-gradient(135deg, #F6F7D4 0%, #DCE775 100%)"
  },
  {
    id: "mg-chuoi-say-deo",
    name: "Chuối Sấy Dẻo Mè Rang (250g)",
    category: "Trái cây sấy & Combo",
    categorySlug: "trai-cay-say-combo",
    description: "Chuối sứ chín ngọt dẻo tự nhiên phủ mè trắng rang thơm bùi.",
    price: 65000,
    emoji: "🍌",
    bgColor: "linear-gradient(135deg, #FFF6D6 0%, #F0D475 100%)"
  },
  {
    id: "mg-combo-3-vi-xoai",
    name: "Combo 3 Vị Xoài Sấy MANGOLI (3×150g)",
    category: "Trái cây sấy & Combo",
    categorySlug: "trai-cay-say-combo",
    description: "Gồm Xoài tự nhiên, Xoài muối ớt và Xoài mật ong gừng, tiện mang đi học và du lịch.",
    price: 215000,
    emoji: "🎁",
    bgColor: "linear-gradient(135deg, #E3F3E4 0%, #A5D6A7 100%)"
  },
  {
    id: "mg-hop-qua-trai-cay",
    name: "Hộp Quà Trái Cây Sấy Nhiệt Đới (600g)",
    category: "Trái cây sấy & Combo",
    categorySlug: "trai-cay-say-combo",
    description: "Tổng hợp xoài sấy dẻo, thơm sấy, chuối sấy và dừa giòn trong hộp quà xanh vàng.",
    price: 310000,
    emoji: "🥥",
    bgColor: "linear-gradient(135deg, #E8F5E9 0%, #FFE082 100%)"
  }
];
