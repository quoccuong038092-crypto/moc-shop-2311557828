// Cấu hình Firebase Web App (project: moc-shop-2311557828)
const firebaseConfig = {
  apiKey: "AIzaSyBQI7qbq5MaVmeIQ-X20RhX32QP5fRF4zs",
  authDomain: "moc-shop-2311557828.firebaseapp.com",
  projectId: "moc-shop-2311557828",
  storageBucket: "moc-shop-2311557828.firebasestorage.app",
  messagingSenderId: "796166456275",
  appId: "1:796166456275:web:bba8dd167ebe8ad7de6526"
};

let firestoreClientPromise = null;

// Chỉ tải Firebase SDK khi người dùng thực sự bấm đặt hàng để tối ưu tốc độ tải trang
async function getFirestoreClient() {
  if (!firestoreClientPromise) {
    firestoreClientPromise = Promise.all([
      import("https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js")
    ]).then(([appMod, fsMod]) => {
      const app = appMod.initializeApp(firebaseConfig);
      return {
        db: fsMod.getFirestore(app),
        collection: fsMod.collection,
        addDoc: fsMod.addDoc,
        serverTimestamp: fsMod.serverTimestamp
      };
    });
  }
  return firestoreClientPromise;
}

// Khóa lưu giỏ hàng trong localStorage
const CART_STORAGE_KEY = "moc_cafe_cart_v1";
const PROMO_STORAGE_KEY = "moc_cafe_promo_v1";
const SHIPPING_FEE = 25000;
const FREE_SHIPPING_THRESHOLD = 300000;
const PROMO_CODE = "MOC10";
const PROMO_MIN_SUBTOTAL = 200000;
const PROMO_DISCOUNT_RATE = 0.1;

let activeFilter = "all";
let searchQuery = "";
let cart = loadCart();
let appliedPromo = localStorage.getItem(PROMO_STORAGE_KEY) || "";

// Các phần tử DOM
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const noProductsMsg = document.getElementById("noProductsMsg");
const noProductsText = document.getElementById("noProductsText");
const resetSearchBtn = document.getElementById("resetSearchBtn");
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
const promoBox = document.getElementById("promoBox");
const promoInput = document.getElementById("promoInput");
const applyPromoBtn = document.getElementById("applyPromoBtn");
const removePromoBtn = document.getElementById("removePromoBtn");
const promoMessage = document.getElementById("promoMessage");
const discountRow = document.getElementById("discountRow");
const discountCodeLabel = document.getElementById("discountCodeLabel");
const discountText = document.getElementById("discountText");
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
const comboOfferBtn = document.getElementById("comboOfferBtn");
const heroOrderBtn = document.getElementById("heroOrderBtn");
const detailOverlay = document.getElementById("detailOverlay");
const detailModal = document.getElementById("detailModal");
const closeDetailBtn = document.getElementById("closeDetailBtn");
const detailTag = document.getElementById("detailTag");
const detailThumb = document.getElementById("detailThumb");
const detailTitle = document.getElementById("detailTitle");
const detailDesc = document.getElementById("detailDesc");
const detailSpecs = document.getElementById("detailSpecs");
const detailPrice = document.getElementById("detailPrice");
const detailBuyBtn = document.getElementById("detailBuyBtn");
const toastEl = document.getElementById("toast");

let toastTimer = null;

// Định dạng tiền VNĐ kiểu 120.000đ
function formatVND(amount) {
  return amount.toLocaleString("vi-VN") + "đ";
}

// Đọc giỏ hàng từ localStorage (tự động lọc bỏ sản phẩm không còn trong danh mục)
function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) => item && item.qty > 0 && PRODUCTS.some((p) => p.id === item.id)
    );
  } catch {
    return [];
  }
}

// Lưu giỏ hàng vào localStorage
function saveCart() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

// Chuẩn hóa chuỗi tiếng Việt để tìm kiếm không phân biệt dấu
function normalizeText(str) {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");
}

// Hiển thị danh sách sản phẩm theo bộ lọc và từ khóa tìm kiếm
function renderProducts() {
  if (!productGrid) return;
  const keyword = normalizeText(searchQuery.trim());
  const filtered = PRODUCTS.filter((p) => {
    const matchCategory = activeFilter === "all" || p.categorySlug === activeFilter;
    const matchName = !keyword || normalizeText(p.name).includes(keyword);
    return matchCategory && matchName;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML = "";
    if (noProductsText) {
      noProductsText.textContent = searchQuery.trim()
        ? `Không tìm thấy sản phẩm nào phù hợp với từ khóa "${searchQuery.trim()}".`
        : "Không có sản phẩm nào trong nhóm này.";
    }
    if (noProductsMsg) noProductsMsg.hidden = false;
    return;
  }

  if (noProductsMsg) noProductsMsg.hidden = true;
  productGrid.innerHTML = filtered
    .map(
      (product) => `
      <article class="product-card">
        <a href="product-detail.html?id=${product.id}" class="product-thumb" style="background: ${product.bgColor};" title="Xem chi tiết ${product.name}">
          <span class="product-category">${product.category}</span>
          ${
            product.image
              ? `<img src="${product.image}" alt="${product.name}" class="product-img" width="${product.categorySlug === "combo" ? 800 : 600}" height="${product.id === "mg-hu-combo-2-vi-500g" ? 450 : (product.categorySlug === "combo" ? 600 : 800)}" loading="lazy" decoding="async" />`
              : `<span class="product-emoji" aria-hidden="true">${product.emoji}</span>`
          }
        </a>
        <div class="product-body">
          <h3 class="product-title"><a href="product-detail.html?id=${product.id}" class="product-title-link">${product.name}</a></h3>
          <p class="product-desc">${product.description}</p>
          <div class="product-footer">
            <span class="product-price">${formatVND(product.price)}</span>
            <div class="product-actions">
              <a href="product-detail.html?id=${product.id}" class="detail-btn">
                Xem chi tiết
              </a>
              <button type="button" class="add-btn" data-id="${product.id}">
                Mua ngay
              </button>
            </div>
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
    promoBox.hidden = true;
    cartSummary.hidden = true;
    checkoutForm.hidden = true;
    freeShipHint.textContent = `Miễn phí giao hàng cho đơn từ ${formatVND(FREE_SHIPPING_THRESHOLD)}.`;
    return;
  }

  cartEmpty.hidden = true;
  promoBox.hidden = false;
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
            ${
              product.image
                ? `<img src="${product.image}" alt="${product.name}" class="cart-item-img" />`
                : product.emoji
            }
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

  let discount = 0;
  if (appliedPromo === PROMO_CODE) {
    promoInput.value = PROMO_CODE;
    removePromoBtn.hidden = false;
    if (subtotal >= PROMO_MIN_SUBTOTAL) {
      discount = Math.round(subtotal * PROMO_DISCOUNT_RATE);
      discountRow.hidden = false;
      discountCodeLabel.textContent = PROMO_CODE;
      discountText.textContent = `-${formatVND(discount)}`;
      promoMessage.textContent = `Đã áp dụng mã ${PROMO_CODE}: giảm 10% (${formatVND(discount)}).`;
      promoMessage.className = "promo-msg ok";
      promoMessage.hidden = false;
    } else {
      discountRow.hidden = true;
      promoMessage.textContent = `Mã ${PROMO_CODE} chỉ áp dụng cho đơn từ ${formatVND(PROMO_MIN_SUBTOTAL)}.`;
      promoMessage.className = "promo-msg err";
      promoMessage.hidden = false;
    }
  } else {
    discountRow.hidden = true;
    removePromoBtn.hidden = true;
  }

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = Math.max(0, subtotal - discount) + shipping;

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
  return `MG-${randomNum}`;
}

// Sự kiện tìm kiếm sản phẩm theo tên
if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });
}

if (resetSearchBtn) {
  resetSearchBtn.addEventListener("click", () => {
    searchQuery = "";
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
    renderProducts();
  });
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

// Sự kiện bấm vào ảnh hoặc nút "Xem chi tiết" hoặc nút "Mua ngay" trên thẻ sản phẩm
if (productGrid) {
  productGrid.addEventListener("click", (e) => {
    const detailTrigger = e.target.closest("[data-detail-id]");
    if (detailTrigger) {
      openProductDetail(detailTrigger.dataset.detailId);
      return;
    }
    const addBtn = e.target.closest(".add-btn");
    if (!addBtn) return;
    addToCart(addBtn.dataset.id);
    openCart();
  });
}

// Mở / đóng modal chi tiết sản phẩm
function openProductDetail(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  detailTag.textContent = product.category;
  detailThumb.style.background = product.bgColor;
  if (product.image) {
    detailThumb.innerHTML = `<img src="${product.image}" alt="${product.name}" class="detail-thumb-img" />`;
  } else {
    detailThumb.textContent = product.emoji;
  }
  detailTitle.textContent = product.name;
  detailDesc.textContent = product.description;
  detailPrice.textContent = formatVND(product.price);
  detailBuyBtn.dataset.id = product.id;

  const d = product.details || {};
  detailSpecs.innerHTML = [
    d.weight ? `<li><strong>Quy cách:</strong> ${d.weight}</li>` : "",
    d.origin ? `<li><strong>Xuất xứ:</strong> ${d.origin}</li>` : "",
    d.ingredients ? `<li><strong>Thành phần:</strong> ${d.ingredients}</li>` : "",
    d.usage ? `<li><strong>Gợi ý sử dụng:</strong> ${d.usage}</li>` : ""
  ].join("");

  detailOverlay.hidden = false;
  detailModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeProductDetail() {
  detailOverlay.hidden = true;
  detailModal.hidden = true;
  document.body.style.overflow = "";
}

if (closeDetailBtn) closeDetailBtn.addEventListener("click", closeProductDetail);
if (detailOverlay) detailOverlay.addEventListener("click", closeProductDetail);
if (detailBuyBtn) {
  detailBuyBtn.addEventListener("click", () => {
    const id = detailBuyBtn.dataset.id;
    closeProductDetail();
    if (id) {
      addToCart(id);
      openCart();
    }
  });
}

// Form liên hệ trên trang contact.html
const contactForm = document.getElementById("contactForm");
const contactSuccess = document.getElementById("contactSuccess");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    contactForm.reset();
    if (contactSuccess) contactSuccess.hidden = false;
    showToast("Đã ghi nhận tin nhắn tư vấn (demo)!");
  });
}

// Nút "Đặt hàng ngay" trên Hero Banner
if (heroOrderBtn) {
  heroOrderBtn.addEventListener("click", () => {
    if (cart.length === 0 && PRODUCTS.length > 0) {
      addToCart(PRODUCTS[0].id);
    }
    openCart();
  });
}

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

// Xử lý đặt hàng COD & lưu vào Cloud Firestore (collection "donhang")
checkoutForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  formError.hidden = true;

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  const note = document.getElementById("customerNote").value.trim();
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

  const orderItems = cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.id);
      if (!product) return null;
      return {
        id: product.id,
        name: product.name,
        price: product.price,
        qty: item.qty,
        lineTotal: product.price * item.qty
      };
    })
    .filter(Boolean);

  if (orderItems.length === 0) {
    formError.textContent = "Giỏ hàng đang trống, vui lòng chọn sản phẩm trước khi đặt hàng.";
    formError.hidden = false;
    return;
  }

  const subtotal = orderItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const isPromoValid = appliedPromo === PROMO_CODE && subtotal >= PROMO_MIN_SUBTOTAL;
  const discount = isPromoValid ? Math.round(subtotal * PROMO_DISCOUNT_RATE) : 0;
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = Math.max(0, subtotal - discount) + shippingFee;
  const totalDisplay = formatVND(total);
  const orderCode = generateOrderCode();

  const submitBtn = checkoutForm.querySelector('button[type="submit"]');
  const originalBtnText = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = "Đang gửi đơn hàng...";

  try {
    const { db, collection, addDoc, serverTimestamp } = await getFirestoreClient();
    await addDoc(collection(db, "donhang"), {
      orderCode,
      customerName: name,
      customerPhone: cleanPhone,
      customerAddress: address,
      customerNote: note,
      paymentMethod: "COD",
      consentGiven: true,
      items: orderItems,
      subtotal,
      promoCode: isPromoValid ? PROMO_CODE : "",
      discount,
      shippingFee,
      total,
      createdAt: serverTimestamp()
    });

    // Xóa giỏ hàng và mã giảm giá sau khi ghi Firestore thành công
    cart = [];
    appliedPromo = "";
    localStorage.removeItem(PROMO_STORAGE_KEY);
    promoInput.value = "";
    promoMessage.hidden = true;
    saveCart();
    renderCart();
    checkoutForm.reset();

    // Hiện thông báo cảm ơn + mã đơn
    orderCodeText.textContent = orderCode;
    orderSummaryText.textContent = `Người nhận: ${name} (${cleanPhone}) • Thanh toán COD: ${totalDisplay}`;
    cartContent.hidden = true;
    orderSuccessBox.hidden = false;
  } catch (err) {
    console.error("Lỗi lưu đơn hàng lên Firestore:", err);
    formError.textContent =
      "Không thể gửi đơn hàng lên hệ thống. Vui lòng kiểm tra kết nối mạng và thử lại.";
    formError.hidden = false;
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = originalBtnText;
  }
});

// Áp dụng / hủy mã giảm giá MOC10
applyPromoBtn.addEventListener("click", () => {
  const code = promoInput.value.trim().toUpperCase();
  if (!code) {
    promoMessage.textContent = "Vui lòng nhập mã giảm giá.";
    promoMessage.className = "promo-msg err";
    promoMessage.hidden = false;
    return;
  }
  if (code !== PROMO_CODE) {
    appliedPromo = "";
    localStorage.removeItem(PROMO_STORAGE_KEY);
    renderCart();
    promoMessage.textContent = `Mã "${code}" không hợp lệ. Dùng mã ${PROMO_CODE} để giảm 10% cho đơn từ ${formatVND(PROMO_MIN_SUBTOTAL)}.`;
    promoMessage.className = "promo-msg err";
    promoMessage.hidden = false;
    return;
  }
  appliedPromo = PROMO_CODE;
  localStorage.setItem(PROMO_STORAGE_KEY, appliedPromo);
  renderCart();
});

removePromoBtn.addEventListener("click", () => {
  appliedPromo = "";
  localStorage.removeItem(PROMO_STORAGE_KEY);
  promoInput.value = "";
  promoMessage.hidden = true;
  renderCart();
});

// Sự kiện bấm nút "Nhận ưu đãi ngay" ở CTA Banner (thêm sản phẩm Combo 2 vị)
if (comboOfferBtn) {
  comboOfferBtn.addEventListener("click", () => {
    const comboProduct = PRODUCTS.find((p) => p.id === "mg-combo-2-vi-500g");
    if (comboProduct) {
      addToCart(comboProduct.id);
      openCart();
      showToast("Đã thêm Combo 2 Vị MANGOLI (99.000đ) vào giỏ!");
    }
  });
}

// Theo dõi chuyển mục (Trang chủ, Sản phẩm, Câu chuyện, Blog, Liên hệ) cho GA4
window.addEventListener("hashchange", () => {
  if (typeof window.gtag === "function") {
    window.gtag("event", "page_view", {
      page_path: window.location.pathname + window.location.hash
    });
  }
});

// Khởi tạo trang chi tiết sản phẩm (product-detail.html?id=...)
function initProductDetailPage() {
  const container = document.getElementById("productDetailContainer");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  if (!product) return;

  document.title = `${product.name} – MANGOLI | Xoài Sấy Dẻo`;
  const canonicalUrl = `https://xoaisaymangoli.vercel.app/product-detail.html?id=${encodeURIComponent(product.id)}`;
  const canonicalLink = document.getElementById("canonicalLink");
  if (canonicalLink) canonicalLink.href = canonicalUrl;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", `${product.name} giá ${formatVND(product.price)} – ${product.description}`);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", `${product.name} – MANGOLI`);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute("content", product.description);
  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute("content", canonicalUrl);
  const ogImg = document.querySelector('meta[property="og:image"]');
  if (ogImg && product.image) ogImg.setAttribute("content", `https://xoaisaymangoli.vercel.app/${product.image}`);

  const jsonLdEl = document.getElementById("productJsonLd");
  if (jsonLdEl) {
    const schema = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Product",
          "name": product.name,
          "image": [`https://xoaisaymangoli.vercel.app/${product.image}`],
          "description": product.description,
          "brand": { "@type": "Brand", "name": "MANGOLI" },
          "sku": product.id,
          "countryOfOrigin": "VN",
          "offers": {
            "@type": "Offer",
            "url": canonicalUrl,
            "priceCurrency": "VND",
            "price": String(product.price),
            "availability": "https://schema.org/InStock",
            "seller": { "@type": "Organization", "name": "MANGOLI" }
          }
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xoaisaymangoli.vercel.app/" },
            { "@type": "ListItem", "position": 2, "name": "Sản phẩm", "item": "https://xoaisaymangoli.vercel.app/product.html" },
            { "@type": "ListItem", "position": 3, "name": product.name, "item": canonicalUrl }
          ]
        }
      ]
    };
    jsonLdEl.textContent = JSON.stringify(schema);
  }

  const pdBreadcrumb = document.getElementById("pdBreadcrumb");
  const pdImage = document.getElementById("pdImage");
  const pdTag = document.getElementById("pdTag");
  const pdTitle = document.getElementById("pdTitle");
  const pdPrice = document.getElementById("pdPrice");
  const pdDesc = document.getElementById("pdDesc");
  const pdIngredients = document.getElementById("pdIngredients");
  const pdWeight = document.getElementById("pdWeight");
  const pdPriceSpec = document.getElementById("pdPriceSpec");
  const pdOrigin = document.getElementById("pdOrigin");
  const pdStorage = document.getElementById("pdStorage");
  const pdShopeeBtn = document.getElementById("pdShopeeBtn");
  const pdAddCartBtn = document.getElementById("pdAddCartBtn");

  if (pdBreadcrumb) pdBreadcrumb.textContent = product.name;
  if (pdImage && product.image) {
    pdImage.src = product.image;
    pdImage.alt = product.name;
    pdImage.width = product.categorySlug === "combo" ? 800 : 600;
    pdImage.height = product.id === "mg-hu-combo-2-vi-500g" ? 450 : (product.categorySlug === "combo" ? 600 : 800);
  }
  if (pdTag) pdTag.textContent = product.category;
  if (pdTitle) pdTitle.textContent = product.name;
  if (pdPrice) pdPrice.textContent = formatVND(product.price);
  if (pdDesc) pdDesc.textContent = product.description;

  const d = product.details || {};
  if (pdIngredients) pdIngredients.textContent = d.ingredients || "";
  if (pdWeight) pdWeight.textContent = d.weight || "";
  if (pdPriceSpec) pdPriceSpec.textContent = formatVND(product.price);
  if (pdOrigin) pdOrigin.textContent = d.origin || "";
  if (pdStorage) pdStorage.textContent = d.storage || "";
  if (pdShopeeBtn) pdShopeeBtn.href = product.shopeeUrl || "https://shopee.vn/trankimhoaa";
  if (pdAddCartBtn) {
    pdAddCartBtn.addEventListener("click", () => {
      addToCart(product.id);
      openCart();
    });
  }
}

// Khởi chạy ban đầu
renderProducts();
renderCart();
initProductDetailPage();
