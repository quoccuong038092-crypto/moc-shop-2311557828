// 2 dòng sản phẩm chủ lực & Combo 2 vị của MANGOLI (đóng gói túi zip 250g, đặc sản miền Tây Nam Bộ, Việt Nam)
const PRODUCTS = [
  {
    id: "mg-xoai-say-deo-nguyen-ban-250g",
    name: "Xoài Sấy Dẻo Nguyên Vị (250g)",
    category: "100% Tự Nhiên",
    categorySlug: "nguyen-ban",
    description:
      "Vị chua nhẹ, ngọt thanh, mềm dẻo giữ trọn vị xoài tươi. Phù hợp dân văn phòng, người yêu lối sống Healthy.",
    shopeeUrl: "https://shopee.vn/trankimhoaa/42437287929",
    details: {
      weight: "250g (đóng gói túi zip trong suốt sạch sẽ, tiện lợi)",
      origin: "Vùng trồng xoài chọn lọc • Đặc sản miền Tây Nam Bộ, Việt Nam",
      ingredients: "100% xoài Việt chín tự nhiên chọn lọc, không chất bảo quản, không phẩm màu tổng hợp",
      storage: "Đóng kín khóa zip ngay sau khi mở. Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp. Hạn sử dụng 6 tháng kể từ ngày sản xuất.",
      usage: "Dùng trực tiếp sau khi mở bao bì khi đi học, đi làm, xem phim hoặc du lịch."
    },
    price: 45000,
    emoji: "🥭",
    image: "product-nguyen-ban.jpg",
    bgColor: "linear-gradient(135deg, #FFF3CC 0%, #FFC107 100%)"
  },
  {
    id: "mg-xoai-say-deo-muoi-ot-250g",
    name: "Xoài Sấy Dẻo Muối Ớt (250g)",
    category: "Vị Cay Cuốn",
    categorySlug: "muoi-ot",
    description:
      "Vị chua ngọt mặn cay đậm đà, kích thích vị giác. Phiên bản tiện lợi thay thế xoài lắc dành cho Gen Z.",
    shopeeUrl: "https://shopee.vn/trankimhoaa/42437287929",
    details: {
      weight: "250g (túi zip sạch sẽ, không dính tay)",
      origin: "Xoài kết hợp muối ớt đặc trưng • Đặc sản miền Tây Nam Bộ, Việt Nam",
      ingredients: "Xoài Việt tươi chọn lọc (92%), muối ớt tự nhiên (ớt bột, muối tinh, đường mía), không chất bảo quản",
      storage: "Kéo kín miệng túi zip sau mỗi lần dùng. Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp. Hạn sử dụng 6 tháng kể từ ngày sản xuất.",
      usage: "Dùng trực tiếp sau khi mở bao bì khi cày phim, chơi game, học nhóm hoặc tụ tập bạn bè."
    },
    price: 55000,
    emoji: "🌶️",
    image: "product-muoi-ot.jpg",
    bgColor: "linear-gradient(135deg, #FFE4C4 0%, #F5A623 100%)"
  },
  {
    id: "mg-combo-2-vi-500g",
    name: "Combo 2 Vị MANGOLI (2×250g)",
    category: "Tiết Kiệm • Combo 2 Vị",
    categorySlug: "combo",
    description:
      "Gồm 1 túi Xoài Sấy Dẻo Nguyên Vị (250g) và 1 túi Xoài Sấy Dẻo Muối Ớt (250g). Thưởng thức trọn vẹn cả 2 vị với giá ưu đãi.",
    shopeeUrl: "https://shopee.vn/trankimhoaa",
    details: {
      weight: "500g (2 túi zip × 250g: Nguyên Vị & Muối Ớt)",
      origin: "Vùng trồng xoài chọn lọc • Đặc sản miền Tây Nam Bộ, Việt Nam",
      ingredients: "1 túi Xoài Sấy Dẻo Nguyên Vị (100% xoài Việt) + 1 túi Xoài Sấy Dẻo Muối Ớt (xoài Việt, muối ớt tự nhiên), không chất bảo quản",
      storage: "Đóng kín từng túi zip sau khi mở, đặt nơi khô ráo thoáng mát, tránh ánh nắng trực tiếp. Hạn sử dụng 6 tháng kể từ ngày sản xuất.",
      usage: "Phù hợp dùng thử cả 2 vị, chia sẻ cùng bạn bè, đồng nghiệp hoặc làm quà tặng."
    },
    price: 99000,
    emoji: "🎁",
    image: "product-combo-2-vi.jpg",
    bgColor: "linear-gradient(135deg, #E8F5E9 0%, #FFE082 100%)"
  },
  {
    id: "mg-hu-xoai-say-deo-nguyen-vi-250g",
    name: "Xoài Sấy Dẻo Nguyên Vị (Hũ 250g)",
    category: "Hũ Tiện Lợi • 100% Tự Nhiên",
    categorySlug: "nguyen-ban",
    description:
      "Phiên bản hũ nắp vặn 250g sang trọng, bảo quản kín khí tốt hơn. Vị chua nhẹ, ngọt thanh giữ trọn hương xoài Việt tự nhiên.",
    shopeeUrl: "https://shopee.vn/trankimhoaa/42437287929",
    details: {
      weight: "250g (đóng gói hũ PET trong suốt nắp vặn chắc chắn)",
      origin: "Vùng trồng xoài chọn lọc • Đặc sản miền Tây Nam Bộ, Việt Nam",
      ingredients: "100% xoài Việt chín tự nhiên chọn lọc, không chất bảo quản, không phẩm màu tổng hợp",
      storage: "Vặn chặt nắp hũ ngay sau khi mở. Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp. Hạn sử dụng 6 tháng kể từ ngày sản xuất.",
      usage: "Dùng trực tiếp sau khi mở bao bì, phù hợp đặt tại bàn làm việc hoặc làm quà biếu."
    },
    price: 55000,
    emoji: "🫙",
    image: "product-hu-nguyen-vi.jpg",
    bgColor: "linear-gradient(135deg, #FFF3CC 0%, #FFC107 100%)"
  },
  {
    id: "mg-hu-xoai-say-deo-muoi-ot-250g",
    name: "Xoài Sấy Dẻo Muối Ớt (Hũ 250g)",
    category: "Hũ Tiện Lợi • Vị Cay Cuốn",
    categorySlug: "muoi-ot",
    description:
      "Hũ 250g gọn đẹp giữ lớp muối ớt đậm đà và độ dẻo thơm lâu dài. Vị chua ngọt mặn cay bùng nổ, ăn liền không dính tay.",
    shopeeUrl: "https://shopee.vn/trankimhoaa/42437287929",
    details: {
      weight: "250g (hũ PET nắp vặn kín khí, dễ đặt trên bàn học/bàn làm việc)",
      origin: "Xoài kết hợp muối ớt đặc trưng • Đặc sản miền Tây Nam Bộ, Việt Nam",
      ingredients: "Xoài Việt tươi chọn lọc (92%), muối ớt tự nhiên (ớt bột, muối tinh, đường mía), không chất bảo quản",
      storage: "Đóng chặt nắp hũ sau mỗi lần dùng. Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp. Hạn sử dụng 6 tháng kể từ ngày sản xuất.",
      usage: "Dùng trực tiếp sau khi mở bao bì khi học bài, xem phim, chơi game hoặc tụ tập bạn bè."
    },
    price: 65000,
    emoji: "🌶️",
    image: "product-hu-muoi-ot.jpg",
    bgColor: "linear-gradient(135deg, #FFE4C4 0%, #F5A623 100%)"
  },
  {
    id: "mg-hu-combo-2-vi-500g",
    name: "Combo 2 Hũ MANGOLI (2×250g)",
    category: "Hũ Quà Tặng • Combo 2 Vị",
    categorySlug: "combo",
    description:
      "Bộ đôi 1 hũ Xoài Sấy Dẻo Nguyên Vị (250g) và 1 hũ Muối Ớt (250g). Đóng hũ chỉn chu, lịch sự, tiết kiệm hơn khi mua trọn bộ.",
    shopeeUrl: "https://shopee.vn/trankimhoaa",
    details: {
      weight: "500g (2 hũ PET × 250g: Nguyên Vị & Muối Ớt)",
      origin: "Vùng trồng xoài chọn lọc • Đặc sản miền Tây Nam Bộ, Việt Nam",
      ingredients: "1 hũ Xoài Sấy Dẻo Nguyên Vị (100% xoài Việt) + 1 hũ Xoài Sấy Dẻo Muối Ớt (xoài Việt, muối ớt tự nhiên), không chất bảo quản",
      storage: "Vặn chặt nắp từng hũ sau khi mở, đặt nơi khô ráo thoáng mát, tránh ánh nắng trực tiếp. Hạn sử dụng 6 tháng kể từ ngày sản xuất.",
      usage: "Phù hợp làm quà tặng đặc sản, tiếp khách gia đình hoặc thưởng thức đủ cả 2 vị."
    },
    price: 115000,
    emoji: "🎁",
    image: "product-hu-combo-2-vi.jpg",
    bgColor: "linear-gradient(135deg, #E8F5E9 0%, #FFE082 100%)"
  }
];
