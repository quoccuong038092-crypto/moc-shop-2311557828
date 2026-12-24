/* =====================================================
   MANGOLI Dynamic KPI & Unit Economics Dashboard
   ===================================================== */

const SHEET_STORAGE_KEY = "mangoli_google_sheet_config_v1";
const TARGETS_STORAGE_KEY = "mangoli_kpi_targets_v1";
const DEFAULT_GOOGLE_SHEET_URL =
  "https://docs.google.com/spreadsheets/d/1MZcnT3jnA9jfNoBmfGEQtM7KNNHxhhk3/edit?gid=1152593458#gid=1152593458";

// Dữ liệu gốc mẫu (theo chuẩn cột nhóm nhập vào Google Sheet)
const DEMO_RAW_ROWS = [
  {
    ky: "Tuần 1 (11/2026)",
    loai_ky: "Tuần",
    followers: 420,
    visitors: 1850,
    views: 4900,
    don_hang: 68,
    doanh_thu: 6800000,
    gia_von: 2720000,
    phi_co_dinh: 272000,
    phi_xu_ly_giao_dich: 136000,
    phi_dich_vu: 204000,
    phi_ha_tang: 68000,
    thue_san_khau_tru: 102000,
    phi_van_chuyen_shop: 240000,
    bao_bi: 204000,
    khuyen_mai: 320000,
    chi_phi_khac: 150000,
    don_huy_hoan: 5,
    nguyen_nhan_huy_hoan: "Đổi ý không mua: 2; Sai địa chỉ/SĐT: 2; Giao hàng chậm: 1"
  },
  {
    ky: "Tuần 2 (11/2026)",
    loai_ky: "Tuần",
    followers: 590,
    visitors: 2340,
    views: 6420,
    don_hang: 92,
    doanh_thu: 9450000,
    gia_von: 3780000,
    phi_co_dinh: 378000,
    phi_xu_ly_giao_dich: 189000,
    phi_dich_vu: 283500,
    phi_ha_tang: 94500,
    thue_san_khau_tru: 141750,
    phi_van_chuyen_shop: 310000,
    bao_bi: 276000,
    khuyen_mai: 450000,
    chi_phi_khac: 180000,
    don_huy_hoan: 6,
    nguyen_nhan_huy_hoan: "Đổi ý không mua: 3; Không nghe máy: 2; Giao hàng chậm: 1"
  },
  {
    ky: "Tuần 3 (12/2026)",
    loai_ky: "Tuần",
    followers: 780,
    visitors: 2890,
    views: 8150,
    don_hang: 118,
    doanh_thu: 12100000,
    gia_von: 4840000,
    phi_co_dinh: 484000,
    phi_xu_ly_giao_dich: 242000,
    phi_dich_vu: 363000,
    phi_ha_tang: 121000,
    thue_san_khau_tru: 181500,
    phi_van_chuyen_shop: 380000,
    bao_bi: 354000,
    khuyen_mai: 550000,
    chi_phi_khac: 220000,
    don_huy_hoan: 7,
    nguyen_nhan_huy_hoan: "Không nghe máy: 3; Đổi ý không mua: 2; Đặt nhầm vị/số lượng: 2"
  },
  {
    ky: "Tuần 4 (12/2026)",
    loai_ky: "Tuần",
    followers: 1020,
    visitors: 3450,
    views: 9800,
    don_hang: 146,
    doanh_thu: 15100000,
    gia_von: 6040000,
    phi_co_dinh: 604000,
    phi_xu_ly_giao_dich: 302000,
    phi_dich_vu: 453000,
    phi_ha_tang: 151000,
    thue_san_khau_tru: 226500,
    phi_van_chuyen_shop: 420000,
    bao_bi: 438000,
    khuyen_mai: 680000,
    chi_phi_khac: 260000,
    don_huy_hoan: 6,
    nguyen_nhan_huy_hoan: "Đổi ý không mua: 2; Giao hàng chậm: 2; Sai địa chỉ/SĐT: 1; Đặt nhầm vị/số lượng: 1"
  },
  {
    ky: "21/12/2026",
    loai_ky: "Ngày",
    followers: 1065,
    visitors: 540,
    views: 1560,
    don_hang: 24,
    doanh_thu: 2480000,
    gia_von: 992000,
    phi_co_dinh: 99200,
    phi_xu_ly_giao_dich: 49600,
    phi_dich_vu: 74400,
    phi_ha_tang: 24800,
    thue_san_khau_tru: 37200,
    phi_van_chuyen_shop: 72000,
    bao_bi: 72000,
    khuyen_mai: 110000,
    chi_phi_khac: 40000,
    don_huy_hoan: 1,
    nguyen_nhan_huy_hoan: "Đổi ý không mua: 1"
  },
  {
    ky: "22/12/2026",
    loai_ky: "Ngày",
    followers: 1120,
    visitors: 610,
    views: 1790,
    don_hang: 28,
    doanh_thu: 2920000,
    gia_von: 1168000,
    phi_co_dinh: 116800,
    phi_xu_ly_giao_dich: 58400,
    phi_dich_vu: 87600,
    phi_ha_tang: 29200,
    thue_san_khau_tru: 43800,
    phi_van_chuyen_shop: 84000,
    bao_bi: 84000,
    khuyen_mai: 130000,
    chi_phi_khac: 45000,
    don_huy_hoan: 1,
    nguyen_nhan_huy_hoan: "Không nghe máy: 1"
  },
  {
    ky: "23/12/2026",
    loai_ky: "Ngày",
    followers: 1185,
    visitors: 680,
    views: 1940,
    don_hang: 31,
    doanh_thu: 3250000,
    gia_von: 1300000,
    phi_co_dinh: 130000,
    phi_xu_ly_giao_dich: 65000,
    phi_dich_vu: 97500,
    phi_ha_tang: 32500,
    thue_san_khau_tru: 48750,
    phi_van_chuyen_shop: 92000,
    bao_bi: 93000,
    khuyen_mai: 145000,
    chi_phi_khac: 50000,
    don_huy_hoan: 2,
    nguyen_nhan_huy_hoan: "Giao hàng chậm: 1; Đặt nhầm vị/số lượng: 1"
  },
  {
    ky: "24/12/2026",
    loai_ky: "Ngày",
    followers: 1250,
    visitors: 720,
    views: 2150,
    don_hang: 34,
    doanh_thu: 3580000,
    gia_von: 1432000,
    phi_co_dinh: 143200,
    phi_xu_ly_giao_dich: 71600,
    phi_dich_vu: 107400,
    phi_ha_tang: 35800,
    thue_san_khau_tru: 53700,
    phi_van_chuyen_shop: 98000,
    bao_bi: 102000,
    khuyen_mai: 160000,
    chi_phi_khac: 55000,
    don_huy_hoan: 1,
    nguyen_nhan_huy_hoan: "Sai địa chỉ/SĐT: 1"
  }
];

const DEFAULT_TARGETS = {
  followers: 1500,
  visitors: 12000,
  views: 35000,
  orders: 500,
  revenue: 50000000,
  conversionRate: 4.5,
  cancelRate: 4.0,
  profitPerOrder: 30000
};

let rawRows = [...DEMO_RAW_ROWS];
let targets = loadTargets();
let currentTrendMode = "revenue_orders";
let charts = {};

const sheetForm = document.getElementById("sheetForm");
const sheetUrlInput = document.getElementById("sheetUrlInput");
const sheetNameInput = document.getElementById("sheetNameInput");
const periodFilter = document.getElementById("periodFilter");
const sheetStatusMsg = document.getElementById("sheetStatusMsg");
const dataSourceBadge = document.getElementById("dataSourceBadge");
const useDemoBtn = document.getElementById("useDemoBtn");
const downloadTemplateBtn = document.getElementById("downloadTemplateBtn");
const resetTargetsBtn = document.getElementById("resetTargetsBtn");

function formatVND(n) {
  return Math.round(n || 0).toLocaleString("vi-VN") + "đ";
}

function formatNum(n) {
  return Math.round(n || 0).toLocaleString("vi-VN");
}

function parseNumber(val) {
  if (typeof val === "number") return Number.isFinite(val) ? val : 0;
  if (!val) return 0;
  let s = String(val).trim();
  // Xử lý định dạng số kiểu Việt Nam (VD: 1.500.000 hoặc 12,5%)
  if (/^-?\d{1,3}(\.\d{3})+(,\d+)?%?$/.test(s)) {
    s = s.replace(/\./g, "").replace(",", ".");
  } else {
    s = s.replace(/,/g, "");
  }
  const cleaned = s.replace(/[^\d.-]/g, "");
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : 0;
}

function loadTargets() {
  try {
    const saved = JSON.parse(localStorage.getItem(TARGETS_STORAGE_KEY) || "null");
    return saved ? { ...DEFAULT_TARGETS, ...saved } : { ...DEFAULT_TARGETS };
  } catch {
    return { ...DEFAULT_TARGETS };
  }
}

function saveTargets() {
  localStorage.setItem(TARGETS_STORAGE_KEY, JSON.stringify(targets));
}

// Parse CSV chuẩn (hỗ trợ dấu ngoặc kép và dấu phẩy bên trong ô)
function parseCSV(text) {
  const rows = [];
  let row = [];
  let cur = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(cur.trim());
      cur = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && next === "\n") i++;
      row.push(cur.trim());
      if (row.some((c) => c !== "")) rows.push(row);
      row = [];
      cur = "";
    } else {
      cur += ch;
    }
  }
  row.push(cur.trim());
  if (row.some((c) => c !== "")) rows.push(row);
  return rows;
}

function normalizeHeader(h) {
  return String(h || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
}

function mapCsvToRows(csvText) {
  const matrix = parseCSV(csvText);
  if (matrix.length < 2) throw new Error("Google Sheet chưa có dữ liệu (cần ít nhất 1 dòng tiêu đề và 1 dòng số liệu).");

  const aliasMap = {
    ky: ["ky", "tuan_ngay", "ngay_tuan", "thoi_gian", "period", "date", "week"],
    loai_ky: ["loai_ky", "loai", "type", "granularity"],
    followers: ["followers", "follower", "nguoi_theo_doi"],
    visitors: ["visitors", "visitor", "luot_truy_cap", "khach_truy_cap"],
    views: ["views", "view", "luot_xem"],
    don_hang: ["don_hang", "don_thanh_cong", "so_don", "orders", "order"],
    doanh_thu: ["doanh_thu", "doanh_thu_d", "revenue", "gmv"],
    gia_von: ["gia_von", "gia_von_d", "cogs", "von_hang"],
    phi_co_dinh: ["phi_co_dinh", "fixed_fee"],
    phi_xu_ly_giao_dich: ["phi_xu_ly_giao_dich", "phi_giao_dich", "transaction_fee", "payment_fee"],
    phi_dich_vu: ["phi_dich_vu", "service_fee"],
    phi_ha_tang: ["phi_ha_tang", "infrastructure_fee"],
    phi_san_thue_gop: ["phi_san_thue_d", "phi_san_thue"],
    thue_san_khau_tru: ["thue_san_khau_tru", "thue_san", "tax"],
    phi_van_chuyen_shop: ["phi_van_chuyen_shop", "phi_van_chuyen", "shipping_shop", "freeship_shop"],
    phi_ship_bao_bi_gop: ["phi_ship_bao_bi_d", "phi_ship_bao_bi"],
    bao_bi: ["bao_bi", "dong_goi", "packaging"],
    khuyen_mai: ["khuyen_mai", "voucher", "promotion"],
    ads_khuyen_mai_gop: ["ads_khuyen_mai_d", "ads_khuyen_mai"],
    chi_phi_khac: ["chi_phi_khac", "chi_phi_khac_d", "chi_phi", "other_cost"],
    don_huy_hoan: ["don_huy_hoan", "huy_hoan", "cancelled_returned", "cancel_orders"],
    nguyen_nhan_huy_hoan: ["nguyen_nhan_huy_hoan", "ly_do_huy_hoan", "nguyen_nhan", "ly_do_huy", "reason"]
  };

  // Tự động tìm dòng tiêu đề thực tế (bỏ qua các dòng tiêu đề gộp/ghi chú phía trên)
  let headerRowIdx = -1;
  let colIndex = {};
  for (let rIdx = 0; rIdx < Math.min(matrix.length, 15); rIdx++) {
    const normalized = matrix[rIdx].map(normalizeHeader);
    const candidate = {};
    for (const [key, aliases] of Object.entries(aliasMap)) {
      candidate[key] = normalized.findIndex((h) => aliases.includes(h) || aliases.some((a) => h.endsWith("_" + a)));
    }
    if (candidate.ky >= 0 && candidate.don_hang >= 0 && candidate.doanh_thu >= 0) {
      headerRowIdx = rIdx;
      colIndex = candidate;
      break;
    }
  }

  if (headerRowIdx === -1) {
    throw new Error("Không tìm thấy các cột bắt buộc (Tuần / Ngày hoặc ky, Đơn Thành Công / don_hang, Doanh Thu / doanh_thu).");
  }

  const parsed = [];
  for (let i = headerRowIdx + 1; i < matrix.length; i++) {
    const r = matrix[i];
    let ky = (r[colIndex.ky] || "").trim();

    const getNum = (k) => (colIndex[k] >= 0 ? parseNumber(r[colIndex[k]]) : 0);
    const getStr = (k, fallback = "") => (colIndex[k] >= 0 && r[colIndex[k]] ? r[colIndex[k]] : fallback);

    const hasNumericData =
      getNum("visitors") > 0 || getNum("don_hang") > 0 || getNum("doanh_thu") > 0 || getNum("followers") > 0;
    if (!ky) {
      if (!hasNumericData) continue;
      const loaiFallback = getStr("loai_ky", "Kỳ");
      ky = `${loaiFallback} ${parsed.length + 1}`;
    }

    const kyNorm = normalizeHeader(ky);
    // Dừng nếu gặp dòng Tổng cộng hoặc tiêu đề bảng phụ bên dưới
    if (kyNorm.startsWith("tong_cong") || kyNorm.startsWith("bang_tong_hop") || kyNorm === "stt") {
      break;
    }

    const phiSanGop = getNum("phi_san_thue_gop");
    const shipBaoBiGop = getNum("phi_ship_bao_bi_gop");
    const adsKmGop = getNum("ads_khuyen_mai_gop");

    parsed.push({
      ky,
      loai_ky: getStr("loai_ky", ky.toLowerCase().includes("tuần") || ky.includes("W") ? "Tuần" : "Ngày"),
      followers: getNum("followers"),
      visitors: getNum("visitors"),
      views: getNum("views"),
      don_hang: getNum("don_hang"),
      doanh_thu: getNum("doanh_thu"),
      gia_von: getNum("gia_von"),
      phi_co_dinh: colIndex.phi_co_dinh >= 0 ? getNum("phi_co_dinh") : phiSanGop,
      phi_xu_ly_giao_dich: getNum("phi_xu_ly_giao_dich"),
      phi_dich_vu: getNum("phi_dich_vu"),
      phi_ha_tang: getNum("phi_ha_tang"),
      thue_san_khau_tru: getNum("thue_san_khau_tru"),
      phi_van_chuyen_shop: colIndex.phi_van_chuyen_shop >= 0 ? getNum("phi_van_chuyen_shop") : shipBaoBiGop,
      bao_bi: getNum("bao_bi"),
      khuyen_mai: colIndex.khuyen_mai >= 0 ? getNum("khuyen_mai") : adsKmGop,
      chi_phi_khac: getNum("chi_phi_khac"),
      don_huy_hoan: getNum("don_huy_hoan"),
      nguyen_nhan_huy_hoan: getStr("nguyen_nhan_huy_hoan", "")
    });
  }
  return parsed;
}

function buildGoogleSheetCsvUrl(input, sheetName) {
  const trimmed = String(input || "").trim();
  if (!trimmed) return "";

  if (trimmed.includes("output=csv") || trimmed.includes("tqx=out:csv") || trimmed.includes("format=csv")) {
    return trimmed;
  }

  const match = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  const sheetId = match ? match[1] : /^[a-zA-Z0-9-_]{20,}$/.test(trimmed) ? trimmed : "";
  if (!sheetId) return "";

  const gidMatch = trimmed.match(/[?#&]gid=(\d+)/);
  if (gidMatch) {
    return `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&gid=${gidMatch[1]}`;
  }

  const tabParam = sheetName ? `&sheet=${encodeURIComponent(sheetName.trim())}` : "";
  return `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv${tabParam}`;
}

function computeRowMetrics(row) {
  const orders = Math.max(0, row.don_hang);
  const cancelOrders = Math.max(0, row.don_huy_hoan);
  const totalAttemptedOrders = orders + cancelOrders;

  const platformFee =
    row.phi_co_dinh + row.phi_xu_ly_giao_dich + row.phi_dich_vu + row.phi_ha_tang;
  const totalCost =
    row.gia_von +
    platformFee +
    row.thue_san_khau_tru +
    row.phi_van_chuyen_shop +
    row.bao_bi +
    row.khuyen_mai +
    row.chi_phi_khac;

  // Lãi mỗi đơn theo công thức: giá bán – giá vốn – phí sàn (4 loại) – thuế sàn – vc shop chịu – bao bì – khuyến mãi
  const unitSalePrice = orders > 0 ? row.doanh_thu / orders : 0;
  const unitGrossDeduction =
    row.gia_von +
    platformFee +
    row.thue_san_khau_tru +
    row.phi_van_chuyen_shop +
    row.bao_bi +
    row.khuyen_mai;
  const unitProfitTotal = row.doanh_thu - unitGrossDeduction;
  const profitPerOrder = orders > 0 ? unitProfitTotal / orders : 0;
  const netProfit = row.doanh_thu - totalCost;

  const conversionRate = row.visitors > 0 ? (orders / row.visitors) * 100 : 0;
  const cancelRate = totalAttemptedOrders > 0 ? (cancelOrders / totalAttemptedOrders) * 100 : 0;

  return {
    ...row,
    platformFee,
    totalCost,
    unitSalePrice,
    profitPerOrder,
    netProfit,
    conversionRate,
    cancelRate
  };
}

function parseCancelReasons(rows) {
  const map = {};
  for (const r of rows) {
    const raw = String(r.nguyen_nhan_huy_hoan || "").trim();
    if (!raw) {
      if (r.don_huy_hoan > 0) {
        map["Chưa ghi rõ nguyên nhân"] = (map["Chưa ghi rõ nguyên nhân"] || 0) + r.don_huy_hoan;
      }
      continue;
    }
    const parts = raw.split(/[;\n|]+/);
    for (const part of parts) {
      const p = part.trim();
      if (!p) continue;
      const m = p.match(/^(.+?)\s*[:\-]\s*(\d+)$/);
      if (m) {
        const label = m[1].trim();
        const cnt = Number(m[2]) || 0;
        map[label] = (map[label] || 0) + cnt;
      } else {
        map[p] = (map[p] || 0) + Math.max(1, r.don_huy_hoan);
      }
    }
  }
  return Object.entries(map).sort((a, b) => b[1] - a[1]);
}

function aggregateMetrics(computedRows) {
  const latestFollowers = computedRows.length ? computedRows[computedRows.length - 1].followers : 0;
  const sum = (fn) => computedRows.reduce((acc, r) => acc + fn(r), 0);

  const visitors = sum((r) => r.visitors);
  const views = sum((r) => r.views);
  const orders = sum((r) => r.don_hang);
  const cancelOrders = sum((r) => r.don_huy_hoan);
  const revenue = sum((r) => r.doanh_thu);
  const cogs = sum((r) => r.gia_von);
  const fixedFee = sum((r) => r.phi_co_dinh);
  const txFee = sum((r) => r.phi_xu_ly_giao_dich);
  const serviceFee = sum((r) => r.phi_dich_vu);
  const infraFee = sum((r) => r.phi_ha_tang);
  const platformFee = fixedFee + txFee + serviceFee + infraFee;
  const tax = sum((r) => r.thue_san_khau_tru);
  const shippingShop = sum((r) => r.phi_van_chuyen_shop);
  const packaging = sum((r) => r.bao_bi);
  const promo = sum((r) => r.khuyen_mai);
  const otherCost = sum((r) => r.chi_phi_khac);

  const conversionRate = visitors > 0 ? (orders / visitors) * 100 : 0;
  const cancelRate = orders + cancelOrders > 0 ? (cancelOrders / (orders + cancelOrders)) * 100 : 0;

  const avgPrice = orders > 0 ? revenue / orders : 0;
  const avgCogs = orders > 0 ? cogs / orders : 0;
  const avgFixedFee = orders > 0 ? fixedFee / orders : 0;
  const avgTxFee = orders > 0 ? txFee / orders : 0;
  const avgServiceFee = orders > 0 ? serviceFee / orders : 0;
  const avgInfraFee = orders > 0 ? infraFee / orders : 0;
  const avgTax = orders > 0 ? tax / orders : 0;
  const avgShipping = orders > 0 ? shippingShop / orders : 0;
  const avgPackaging = orders > 0 ? packaging / orders : 0;
  const avgPromo = orders > 0 ? promo / orders : 0;

  const profitPerOrder =
    avgPrice -
    avgCogs -
    avgFixedFee -
    avgTxFee -
    avgServiceFee -
    avgInfraFee -
    avgTax -
    avgShipping -
    avgPackaging -
    avgPromo;

  return {
    followers: latestFollowers,
    visitors,
    views,
    orders,
    cancelOrders,
    revenue,
    conversionRate,
    cancelRate,
    profitPerOrder,
    cogs,
    fixedFee,
    txFee,
    serviceFee,
    infraFee,
    platformFee,
    tax,
    shippingShop,
    packaging,
    promo,
    otherCost,
    unit: {
      avgPrice,
      avgCogs,
      avgFixedFee,
      avgTxFee,
      avgServiceFee,
      avgInfraFee,
      avgTax,
      avgShipping,
      avgPackaging,
      avgPromo,
      profitPerOrder
    }
  };
}

function renderKpiCards(agg) {
  const container = document.getElementById("kpiCards");
  const cards = [
    {
      label: "Followers (Hiện tại)",
      value: formatNum(agg.followers),
      target: formatNum(targets.followers),
      pct: targets.followers > 0 ? (agg.followers / targets.followers) * 100 : 100
    },
    {
      label: "Visitors",
      value: formatNum(agg.visitors),
      target: formatNum(targets.visitors),
      pct: targets.visitors > 0 ? (agg.visitors / targets.visitors) * 100 : 100
    },
    {
      label: "Views",
      value: formatNum(agg.views),
      target: formatNum(targets.views),
      pct: targets.views > 0 ? (agg.views / targets.views) * 100 : 100
    },
    {
      label: "Đơn hàng thành công",
      value: formatNum(agg.orders),
      target: formatNum(targets.orders),
      pct: targets.orders > 0 ? (agg.orders / targets.orders) * 100 : 100
    },
    {
      label: "Doanh thu",
      value: formatVND(agg.revenue),
      target: formatVND(targets.revenue),
      pct: targets.revenue > 0 ? (agg.revenue / targets.revenue) * 100 : 100
    },
    {
      label: "Tỷ lệ chuyển đổi (CVR)",
      value: `${agg.conversionRate.toFixed(2)}%`,
      target: `${targets.conversionRate.toFixed(2)}%`,
      pct: targets.conversionRate > 0 ? (agg.conversionRate / targets.conversionRate) * 100 : 100
    },
    {
      label: "Lãi mỗi đơn (trung bình)",
      value: formatVND(agg.profitPerOrder),
      target: formatVND(targets.profitPerOrder),
      pct: targets.profitPerOrder > 0 ? (agg.profitPerOrder / targets.profitPerOrder) * 100 : 100
    },
    {
      label: "Tỷ lệ hủy / hoàn",
      value: `${agg.cancelRate.toFixed(2)}% (${agg.cancelOrders} đơn)`,
      target: `≤ ${targets.cancelRate.toFixed(2)}%`,
      inverseGood: true,
      pct: agg.cancelRate <= targets.cancelRate ? 100 : Math.max(0, (targets.cancelRate / agg.cancelRate) * 100)
    }
  ];

  container.innerHTML = cards
    .map((c) => {
      const clamped = Math.min(100, Math.max(0, c.pct));
      const statusClass =
        c.pct >= 95 ? "good" : c.pct >= 75 ? "warn" : "bad";
      const pillText = c.inverseGood
        ? agg.cancelRate <= targets.cancelRate
          ? "Đạt ngưỡng"
          : "Vượt ngưỡng"
        : `${c.pct.toFixed(0)}% MT`;
      return `
        <article class="kpi-card">
          <div class="kpi-top">
            <span class="kpi-label">${c.label}</span>
            <span class="kpi-pill kpi-pill--${statusClass}">${pillText}</span>
          </div>
          <div class="kpi-value">${c.value}</div>
          <div class="kpi-target-text">Mục tiêu: ${c.target}</div>
          <div class="kpi-progress">
            <div class="kpi-progress-bar kpi-progress-bar--${statusClass}" style="width: ${clamped.toFixed(1)}%"></div>
          </div>
        </article>
      `;
    })
    .join("");
}

function destroyChart(key) {
  if (charts[key]) {
    charts[key].destroy();
    delete charts[key];
  }
}

function renderTrendChart(computedRows) {
  destroyChart("trend");
  const ctx = document.getElementById("trendChart");
  if (!ctx || typeof Chart === "undefined") return;

  const labels = computedRows.map((r) => r.ky);
  let datasets = [];

  if (currentTrendMode === "revenue_orders") {
    datasets = [
      {
        label: "Doanh thu (đ)",
        data: computedRows.map((r) => r.doanh_thu),
        borderColor: "#2E7D32",
        backgroundColor: "rgba(46, 125, 50, 0.14)",
        fill: true,
        tension: 0.32,
        yAxisID: "y"
      },
      {
        label: "Đơn hàng",
        data: computedRows.map((r) => r.don_hang),
        borderColor: "#F5A623",
        backgroundColor: "#F5A623",
        tension: 0.32,
        yAxisID: "y1"
      }
    ];
  } else if (currentTrendMode === "traffic") {
    datasets = [
      {
        label: "Visitors",
        data: computedRows.map((r) => r.visitors),
        borderColor: "#2E7D32",
        tension: 0.32,
        yAxisID: "y"
      },
      {
        label: "Views",
        data: computedRows.map((r) => r.views),
        borderColor: "#F5A623",
        tension: 0.32,
        yAxisID: "y"
      },
      {
        label: "Followers",
        data: computedRows.map((r) => r.followers),
        borderColor: "#1565C0",
        tension: 0.32,
        yAxisID: "y1"
      }
    ];
  } else {
    datasets = [
      {
        label: "Tỷ lệ chuyển đổi CVR (%)",
        data: computedRows.map((r) => Number(r.conversionRate.toFixed(2))),
        borderColor: "#2E7D32",
        tension: 0.32,
        yAxisID: "y"
      },
      {
        label: "Tỷ lệ hủy/hoàn (%)",
        data: computedRows.map((r) => Number(r.cancelRate.toFixed(2))),
        borderColor: "#D32F2F",
        tension: 0.32,
        yAxisID: "y"
      }
    ];
  }

  charts.trend = new Chart(ctx, {
    type: "line",
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      scales: {
        y: { beginAtZero: true },
        y1: {
          beginAtZero: true,
          position: "right",
          grid: { drawOnChartArea: false },
          display: currentTrendMode !== "rates"
        }
      }
    }
  });
}

function renderTargetChart(agg) {
  destroyChart("target");
  const ctx = document.getElementById("targetChart");
  if (!ctx || typeof Chart === "undefined") return;

  const pct = (actual, target) => (target > 0 ? Number(((actual / target) * 100).toFixed(1)) : 0);
  const labels = ["Followers", "Visitors", "Views", "Đơn hàng", "Doanh thu", "CVR (%)", "Lãi/đơn"];
  const actualPcts = [
    pct(agg.followers, targets.followers),
    pct(agg.visitors, targets.visitors),
    pct(agg.views, targets.views),
    pct(agg.orders, targets.orders),
    pct(agg.revenue, targets.revenue),
    pct(agg.conversionRate, targets.conversionRate),
    pct(agg.profitPerOrder, targets.profitPerOrder)
  ];

  charts.target = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "% Hoàn thành so với KPI Mục tiêu",
          data: actualPcts,
          backgroundColor: actualPcts.map((v) => (v >= 95 ? "#2E7D32" : v >= 75 ? "#F5A623" : "#D32F2F")),
          borderRadius: 6
        },
        {
          label: "Mốc mục tiêu (100%)",
          data: labels.map(() => 100),
          type: "line",
          borderColor: "#1B5E20",
          borderDash: [6, 4],
          pointRadius: 0
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: { beginAtZero: true, ticks: { callback: (v) => v + "%" } }
      }
    }
  });
}

function renderCostStructureChart(agg) {
  destroyChart("cost");
  const ctx = document.getElementById("costStructureChart");
  if (!ctx || typeof Chart === "undefined") return;

  const items = [
    ["Giá vốn", agg.cogs, "#2E7D32"],
    ["Phí cố định sàn", agg.fixedFee, "#F5A623"],
    ["Phí xử lý GD", agg.txFee, "#FFB300"],
    ["Phí dịch vụ sàn", agg.serviceFee, "#FB8C00"],
    ["Phí hạ tầng sàn", agg.infraFee, "#EF6C00"],
    ["Thuế sàn khấu trừ", agg.tax, "#8D6E63"],
    ["VC shop chịu", agg.shippingShop, "#1E88E5"],
    ["Bao bì", agg.packaging, "#26A69A"],
    ["Khuyến mãi", agg.promo, "#AB47BC"],
    ["Chi phí khác", agg.otherCost, "#78909C"]
  ];

  charts.cost = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: items.map((i) => i[0]),
      datasets: [
        {
          data: items.map((i) => Math.round(i[1])),
          backgroundColor: items.map((i) => i[2])
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: "right" }
      }
    }
  });
}

function renderUnitEconomicsChart(agg) {
  destroyChart("unit");
  const ctx = document.getElementById("unitEconomicsChart");
  if (!ctx || typeof Chart === "undefined") return;

  const u = agg.unit;
  const badge = document.getElementById("unitProfitBadge");
  badge.textContent = `Lãi/đơn: ${formatVND(u.profitPerOrder)}`;
  badge.classList.toggle("is-negative", u.profitPerOrder < 0);

  const labels = [
    "Giá bán TB",
    "(-) Giá vốn",
    "(-) Phí cố định",
    "(-) Phí xử lý GD",
    "(-) Phí dịch vụ",
    "(-) Phí hạ tầng",
    "(-) Thuế sàn",
    "(-) VC shop chịu",
    "(-) Bao bì",
    "(-) Khuyến mãi",
    "= Lãi mỗi đơn"
  ];

  const values = [
    Math.round(u.avgPrice),
    -Math.round(u.avgCogs),
    -Math.round(u.avgFixedFee),
    -Math.round(u.avgTxFee),
    -Math.round(u.avgServiceFee),
    -Math.round(u.avgInfraFee),
    -Math.round(u.avgTax),
    -Math.round(u.avgShipping),
    -Math.round(u.avgPackaging),
    -Math.round(u.avgPromo),
    Math.round(u.profitPerOrder)
  ];

  const colors = values.map((v, idx) => {
    if (idx === 0) return "#1565C0";
    if (idx === values.length - 1) return v >= 0 ? "#2E7D32" : "#D32F2F";
    return "#F5A623";
  });

  charts.unit = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "VNĐ / đơn",
          data: values,
          backgroundColor: colors,
          borderRadius: 6
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { ticks: { callback: (v) => v.toLocaleString("vi-VN") + "đ" } }
      }
    }
  });

  const breakdownGrid = document.getElementById("unitBreakdownGrid");
  const summaryItems = [
    ["Giá bán / đơn", formatVND(u.avgPrice)],
    ["Giá vốn / đơn", formatVND(u.avgCogs)],
    ["Tổng phí sàn (4 loại)", formatVND(u.avgFixedFee + u.avgTxFee + u.avgServiceFee + u.avgInfraFee)],
    ["Thuế + VC + Bao bì + KM", formatVND(u.avgTax + u.avgShipping + u.avgPackaging + u.avgPromo)],
    ["Lãi ròng / đơn", formatVND(u.profitPerOrder)]
  ];
  breakdownGrid.innerHTML = summaryItems
    .map(
      ([lbl, val]) => `
      <div class="unit-chip">
        <span>${lbl}</span>
        <strong>${val}</strong>
      </div>`
    )
    .join("");
}

function renderCancelCharts(computedRows) {
  destroyChart("cancelTrend");
  destroyChart("cancelReason");
  const trendCtx = document.getElementById("cancelTrendChart");
  const reasonCtx = document.getElementById("cancelReasonChart");
  if (!trendCtx || !reasonCtx || typeof Chart === "undefined") return;

  charts.cancelTrend = new Chart(trendCtx, {
    type: "bar",
    data: {
      labels: computedRows.map((r) => r.ky),
      datasets: [
        {
          label: "Tỷ lệ hủy/hoàn (%)",
          data: computedRows.map((r) => Number(r.cancelRate.toFixed(2))),
          backgroundColor: "#EF5350",
          borderRadius: 6,
          yAxisID: "y"
        },
        {
          label: "Ngưỡng mục tiêu (%)",
          data: computedRows.map(() => targets.cancelRate),
          type: "line",
          borderColor: "#2E7D32",
          borderDash: [5, 5],
          pointRadius: 0,
          yAxisID: "y"
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { y: { beginAtZero: true, ticks: { callback: (v) => v + "%" } } }
    }
  });

  const reasons = parseCancelReasons(computedRows);
  charts.cancelReason = new Chart(reasonCtx, {
    type: "bar",
    data: {
      labels: reasons.length ? reasons.map((r) => r[0]) : ["Không có đơn hủy/hoàn"],
      datasets: [
        {
          label: "Số đơn hủy/hoàn",
          data: reasons.length ? reasons.map((r) => r[1]) : [0],
          backgroundColor: ["#D32F2F", "#F57C00", "#FFA000", "#8D6E63", "#78909C"],
          borderRadius: 6
        }
      ]
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { x: { beginAtZero: true, ticks: { precision: 0 } } }
    }
  });
}

function renderDetailTable(computedRows) {
  const tbody = document.getElementById("detailTableBody");
  tbody.innerHTML = computedRows
    .map((r) => {
      const vcBbKm = r.phi_van_chuyen_shop + r.bao_bi + r.khuyen_mai;
      return `
        <tr>
          <td><strong>${r.ky}</strong></td>
          <td>${r.loai_ky}</td>
          <td>${formatNum(r.followers)}</td>
          <td>${formatNum(r.visitors)}</td>
          <td>${formatNum(r.views)}</td>
          <td>${formatNum(r.don_hang)}</td>
          <td>${r.conversionRate.toFixed(2)}%</td>
          <td>${formatVND(r.doanh_thu)}</td>
          <td>${formatVND(r.gia_von)}</td>
          <td>${formatVND(r.platformFee)}</td>
          <td>${formatVND(r.thue_san_khau_tru)}</td>
          <td>${formatVND(vcBbKm)}</td>
          <td class="${r.profitPerOrder >= 0 ? "text-pos" : "text-neg"}">${formatVND(r.profitPerOrder)}</td>
          <td>${r.don_huy_hoan}</td>
          <td>${r.cancelRate.toFixed(2)}%</td>
          <td>${r.nguyen_nhan_huy_hoan || "—"}</td>
        </tr>
      `;
    })
    .join("");
}

function renderTargetsEditor() {
  const grid = document.getElementById("targetsFormGrid");
  const fields = [
    ["followers", "Mục tiêu Followers"],
    ["visitors", "Mục tiêu Visitors"],
    ["views", "Mục tiêu Views"],
    ["orders", "Mục tiêu Đơn hàng"],
    ["revenue", "Mục tiêu Doanh thu (đ)"],
    ["conversionRate", "Mục tiêu CVR (%)"],
    ["profitPerOrder", "Mục tiêu Lãi/đơn (đ)"],
    ["cancelRate", "Ngưỡng tối đa Hủy/Hoàn (%)"]
  ];

  grid.innerHTML = fields
    .map(
      ([key, label]) => `
      <div class="target-field">
        <label for="target_${key}">${label}</label>
        <input type="number" step="any" id="target_${key}" data-target-key="${key}" value="${targets[key]}" />
      </div>
    `
    )
    .join("");

  grid.querySelectorAll("input").forEach((inp) => {
    inp.addEventListener("input", () => {
      const key = inp.dataset.targetKey;
      targets[key] = parseNumber(inp.value);
      saveTargets();
      updateDashboard();
    });
  });
}

function updateDashboard() {
  const filterVal = periodFilter.value;
  const filtered =
    filterVal === "all"
      ? rawRows
      : rawRows.filter((r) => normalizeHeader(r.loai_ky) === normalizeHeader(filterVal));

  const computed = filtered.map(computeRowMetrics);
  const agg = aggregateMetrics(computed);

  renderKpiCards(agg);
  renderTrendChart(computed);
  renderTargetChart(agg);
  renderCostStructureChart(agg);
  renderUnitEconomicsChart(agg);
  renderCancelCharts(computed);
  renderDetailTable(computed);
}

async function fetchFromGoogleSheet(urlOrId, sheetName) {
  const csvUrl = buildGoogleSheetCsvUrl(urlOrId, sheetName);
  if (!csvUrl) {
    throw new Error("Link hoặc ID Google Sheet không hợp lệ.");
  }

  sheetStatusMsg.classList.remove("is-error");
  sheetStatusMsg.textContent = "Đang tải dữ liệu trực tiếp từ Google Sheet...";

  const res = await fetch(csvUrl);
  if (!res.ok) {
    throw new Error(`Không thể đọc Google Sheet (HTTP ${res.status}). Hãy kiểm tra quyền Chia sẻ công khai.`);
  }
  const csvText = await res.text();
  if (csvText.trim().startsWith("<!DOCTYPE") || csvText.trim().startsWith("<html")) {
    throw new Error("Google Sheet đang yêu cầu đăng nhập. Vui lòng bật 'Bất kỳ ai có liên kết đều xem được'.");
  }

  const parsed = mapCsvToRows(csvText);
  rawRows = parsed;
  dataSourceBadge.textContent = `Đã nối Google Sheet (${parsed.length} kỳ)`;
  dataSourceBadge.className = "source-badge source-badge--live";
  sheetStatusMsg.textContent = `✅ Đã đọc ${parsed.length} dòng dữ liệu gốc từ Google Sheet và tự động cập nhật biểu đồ!`;
  localStorage.setItem(SHEET_STORAGE_KEY, JSON.stringify({ urlOrId, sheetName }));
  updateDashboard();
}

function downloadSampleCsv() {
  const headers = [
    "ky",
    "loai_ky",
    "followers",
    "visitors",
    "views",
    "don_hang",
    "doanh_thu",
    "gia_von",
    "phi_co_dinh",
    "phi_xu_ly_giao_dich",
    "phi_dich_vu",
    "phi_ha_tang",
    "thue_san_khau_tru",
    "phi_van_chuyen_shop",
    "bao_bi",
    "khuyen_mai",
    "chi_phi_khac",
    "don_huy_hoan",
    "nguyen_nhan_huy_hoan"
  ];
  const lines = [
    headers.join(","),
    ...DEMO_RAW_ROWS.map((r) =>
      headers
        .map((h) => {
          const val = String(r[h] ?? "");
          return val.includes(",") || val.includes('"') ? `"${val.replace(/"/g, '""')}"` : val;
        })
        .join(",")
    )
  ];
  const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "mangoli-google-sheet-mau.csv";
  link.click();
  URL.revokeObjectURL(link.href);
}

// Sự kiện
sheetForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    await fetchFromGoogleSheet(sheetUrlInput.value, sheetNameInput.value);
  } catch (err) {
    sheetStatusMsg.classList.add("is-error");
    sheetStatusMsg.textContent = "❌ " + (err.message || "Không thể kết nối Google Sheet.");
  }
});

useDemoBtn.addEventListener("click", () => {
  rawRows = [...DEMO_RAW_ROWS];
  dataSourceBadge.textContent = "Đang dùng: Dữ liệu mẫu MANGOLI";
  dataSourceBadge.className = "source-badge source-badge--demo";
  sheetStatusMsg.classList.remove("is-error");
  sheetStatusMsg.textContent = "Đã chuyển về bộ dữ liệu mẫu MANGOLI.";
  updateDashboard();
});

periodFilter.addEventListener("change", updateDashboard);
downloadTemplateBtn.addEventListener("click", downloadSampleCsv);

resetTargetsBtn.addEventListener("click", () => {
  targets = { ...DEFAULT_TARGETS };
  saveTargets();
  renderTargetsEditor();
  updateDashboard();
});

document.getElementById("trendMetricToggle").addEventListener("click", (e) => {
  const btn = e.target.closest(".metric-chip");
  if (!btn) return;
  currentTrendMode = btn.dataset.mode;
  document.querySelectorAll("#trendMetricToggle .metric-chip").forEach((b) => b.classList.toggle("active", b === btn));
  updateDashboard();
});

// Khởi tạo
window.addEventListener("DOMContentLoaded", () => {
  renderTargetsEditor();
  const params = new URLSearchParams(window.location.search);
  const querySheet = params.get("sheet");
  const queryTab = params.get("tab");

  if (querySheet) {
    sheetUrlInput.value = querySheet;
    if (queryTab) sheetNameInput.value = queryTab;
    fetchFromGoogleSheet(querySheet, sheetNameInput.value).catch((err) => {
      sheetStatusMsg.classList.add("is-error");
      sheetStatusMsg.textContent = "❌ " + err.message;
      updateDashboard();
    });
  } else {
    try {
      const saved = JSON.parse(localStorage.getItem(SHEET_STORAGE_KEY) || "null");
      const targetSheet = (saved && saved.urlOrId) ? saved.urlOrId : DEFAULT_GOOGLE_SHEET_URL;
      const targetTab = (saved && saved.sheetName) ? saved.sheetName : sheetNameInput.value;
      sheetUrlInput.value = targetSheet;
      sheetNameInput.value = targetTab;
      fetchFromGoogleSheet(targetSheet, targetTab).catch(() => updateDashboard());
      return;
    } catch {
      // bỏ qua lỗi localStorage
    }
    updateDashboard();
  }
});
