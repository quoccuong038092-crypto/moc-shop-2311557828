// Khóa lưu giỏ hàng trong localStorage
const CART_STORAGE_KEY = "moc_cafe_cart_v1";
const SHIPPING_FEE = 25000;
const FREE_SHIPPING_THRESHOLD = 300000;

let activeFilter = "all";
let cart = loadCart();

// Các phần tử DOM
const productGrid = document.getElementById("productGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const cartCountEl = document.getElementById("cartCount");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartOverlay = document.getElementById("cartOverlay");
const cartDrawer = document.getElementById("cartDrawer");
const cartContent = document.getElementById("cartContent");
const cartEmpty = document.getElementById("cartEmpty");
const cartList = document.getElementById("cartList");
const cartSummary = document.getElementById("cartSummary");
const freeShipHint = document.getElementById("freeShipHint");
const subtotalText = document.getElementById("subtotalText");
const shippingText = document.getElementById("shippingText");
const totalText = document.getElementById("totalText");
const checkoutForm = document.getElementById("checkoutForm");
const formError = document.getElementById("formError");
const orderSuccessBox = document.getElementById("orderSuccessBox");
const orderCodeText = document.getElementById("orderCodeText");
const orderSummaryText = document.getElementById("orderSummaryText");
const continueShoppingBtn = document.getElementById("continueShoppingBtn");
const toastEl = document.getElementById("toast");

let toastTimer = null;

// Định dạng tiền VNĐ kiểu 120.000đ
function formatVND(amount) {
  return amount.toLocaleString("vi-VN") + "đ";
}

// Đọc giỏ hàng từ localStorage
function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// Lưu giỏ hàng vào localStorage
function saveCart() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

// Hiển thị danh sách sản phẩm theo bộ lọc
function renderProducts() {
  const filtered = activeFilter === "all"
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.categorySlug === activeFilter);

  productGrid.innerHTML = filtered
    .map(
      (product) => `
      <article class="product-card">
        <div class="product-thumb" style="background: ${product.bgColor};">
          <span class="product-category">${product.category}</span>
          <span class="product-emoji" aria-hidden="true">${product.emoji}</span>
        </div>
        <div class="product-body">
          <h3 class="product-title">${product.name}</h3>
          <p class="product-desc">${product.description}</p>
          <div class="product-footer">
            <span class="product-price">${formatVND(product.price)}</span>
            <button type="button" class="add-btn" data-id="${product.id}">
              + Thêm vào giỏ
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

// Cập nhật giỏ hàng, số lượng và tổng tiền
function renderCart() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCountEl.textContent = totalQty;

  if (cart.length === 0) {
    cartEmpty.hidden = false;
    cartList.innerHTML = "";
    cartSummary.hidden = true;
    checkoutForm.hidden = true;
    freeShipHint.textContent = `Miễn phí giao hàng cho đơn từ ${formatVND(FREE_SHIPPING_THRESHOLD)}.`;
    return;
  }

  cartEmpty.hidden = true;
  cartSummary.hidden = false;
  checkoutForm.hidden = false;

  let subtotal = 0;

  cartList.innerHTML = cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.id);
      if (!product) return "";
      const lineTotal = product.price * item.qty;
      subtotal += lineTotal;

      return `
        <li class="cart-item">
          <div class="cart-item-thumb" style="background: ${product.bgColor};" aria-hidden="true">
            ${product.emoji}
          </div>
          <div>
            <p class="cart-item-name">${product.name}</p>
            <p class="cart-item-price">${formatVND(product.price)}</p>
            <div class="qty-controls">
              <button type="button" class="qty-btn" data-action="dec" data-id="${product.id}" aria-label="Giảm số lượng">−</button>
              <span class="qty-value">${item.qty}</span>
              <button type="button" class="qty-btn" data-action="inc" data-id="${product.id}" aria-label="Tăng số lượng">+</button>
            </div>
          </div>
          <div class="cart-item-right">
            <span class="cart-item-total">${formatVND(lineTotal)}</span>
            <button type="button" class="remove-btn" data-action="remove" data-id="${product.id}">Xóa</button>
          </div>
        </li>
      `;
    })
    .join("");

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  subtotalText.textContent = formatVND(subtotal);
  shippingText.textContent = shipping === 0 ? "Miễn phí (0đ)" : formatVND(shipping);
  totalText.textContent = formatVND(total);

  if (shipping === 0) {
    freeShipHint.textContent = "🎉 Đơn hàng của bạn đã được miễn phí giao hàng!";
  } else {
    const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
    freeShipHint.textContent = `Mua thêm ${formatVND(remaining)} để được miễn phí giao hàng (tiết kiệm 25.000đ).`;
  }
}

// Thêm sản phẩm vào giỏ
function addToCart(productId) {
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  saveCart();
  renderCart();

  const product = PRODUCTS.find((p) => p.id === productId);
  if (product) {
    showToast(`Đã thêm "${product.name}" vào giỏ`);
  }
}

// Thay đổi số lượng hoặc xóa sản phẩm trong giỏ
function updateCartItem(productId, action) {
  const index = cart.findIndex((item) => item.id === productId);
  if (index === -1) return;

  if (action === "inc") {
    cart[index].qty += 1;
  } else if (action === "dec") {
    cart[index].qty -= 1;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
  } else if (action === "remove") {
    cart.splice(index, 1);
  }

  saveCart();
  renderCart();
}

// Mở / đóng ngăn kéo giỏ hàng
function openCart() {
  orderSuccessBox.hidden = true;
  cartContent.hidden = false;
  cartOverlay.hidden = false;
  cartDrawer.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartOverlay.hidden = true;
  cartDrawer.hidden = true;
  document.body.style.overflow = "";
}

// Thông báo nhanh
function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2200);
}

// Tạo mã đơn hàng ngẫu nhiên
function generateOrderCode() {
  const randomNum = Math.floor(100000 + Math.random() * 900000);
  return `MC-${randomNum}`;
}

// Sự kiện lọc sản phẩm
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderProducts();
  });
});

// Sự kiện bấm nút "Thêm vào giỏ"
productGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".add-btn");
  if (!btn) return;
  addToCart(btn.dataset.id);
});

// Sự kiện tăng/giảm/xóa trong giỏ
cartList.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  updateCartItem(btn.dataset.id, btn.dataset.action);
});

// Mở / đóng giỏ hàng
openCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
continueShoppingBtn.addEventListener("click", closeCart);

// Xử lý đặt hàng COD
checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formError.hidden = true;

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  const consent = document.getElementById("consentCheck").checked;

  if (!name) {
    formError.textContent = "Vui lòng nhập họ tên người nhận.";
    formError.hidden = false;
    return;
  }

  const cleanPhone = phone.replace(/\s+/g, "");
  if (!/^\d{9,11}$/.test(cleanPhone)) {
    formError.textContent = "Vui lòng nhập số điện thoại hợp lệ (9–11 chữ số).";
    formError.hidden = false;
    return;
  }

  if (!address) {
    formError.textContent = "Vui lòng nhập địa chỉ giao hàng.";
    formError.hidden = false;
    return;
  }

  if (!consent) {
    formError.textContent = "Bạn cần tick đồng ý cho cửa hàng dùng thông tin này để giao hàng.";
    formError.hidden = false;
    return;
  }

  const totalDisplay = totalText.textContent;
  const orderCode = generateOrderCode();

  // Xóa giỏ hàng sau khi đặt thành công
  cart = [];
  saveCart();
  renderCart();
  checkoutForm.reset();

  // Hiện thông báo cảm ơn + mã đơn
  orderCodeText.textContent = orderCode;
  orderSummaryText.textContent = `Người nhận: ${name} (${cleanPhone}) • Thanh toán COD: ${totalDisplay}`;
  cartContent.hidden = true;
  orderSuccessBox.hidden = false;
});

// Khởi chạy ban đầu
renderProducts();
renderCart();
