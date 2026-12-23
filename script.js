/* =========================================================
   라면생각 기능
   맨 위 배열(분류 · 상품 · 회원 등급)만 고치면 화면이 함께 바뀝니다.
   다음 단계에서는 이 배열과 아래 db 부분을 데이터베이스로 옮기면 됩니다.
   ========================================================= */

/* ---------- 데이터 1. 분류 ---------- */
const CATEGORIES = [
  { name: "디저트", desc: "밥 대신 먹는 후식, 후식 대신 먹는 밥" },
  { name: "과일", desc: "과일 칸이 빈 냉장고에 바치는 라면" },
  { name: "이상한 색", desc: "불을 켜고 먹어야 더 이상한 라면" },
  { name: "별난 재료", desc: "성분표부터 읽게 되는 라면" }
];

/* ---------- 데이터 2. 상품 ----------
   weird: 기이함(1~5), minutes: 조리 시간(분), steps: 끓이는 법 */
const PRODUCTS = [
  {
    id: 1, name: "초코퐁당 라면", category: "디저트", price: 3900, stock: 30,
    image: "img/product-1-choco.svg", origin: "벨기에", minutes: 4, weird: 3,
    short: "국물이 핫초코입니다",
    desc: "진한 카카오 국물에 쫄깃한 면을 풀고 마시멜로를 띄웠습니다. 짠맛은 아주 조금, 단맛은 끝까지 갑니다. 시험 기간 새벽 두 시에 잘 어울립니다.",
    note: "우유, 밀, 대두 함유",
    steps: ["물 대신 우유 400ml를 냄비에 붓고 데웁니다.", "면을 넣고 3분 끓입니다.", "불을 끄고 카카오 스프와 마시멜로를 넣어 젓습니다."]
  },
  {
    id: 2, name: "아이스크림 냉라면", category: "디저트", price: 4800, stock: 18,
    image: "img/product-2-icecream.svg", origin: "이탈리아", minutes: 6, weird: 4,
    short: "차가운 면 위에 두 스쿱",
    desc: "얼음물에 헹군 면에 바닐라 크림 소스를 붓고 냉동실 아이스크림을 올려 먹습니다. 아이스크림이 녹으면서 국물이 됩니다.",
    note: "우유, 밀, 달걀 함유. 아이스크림은 들어 있지 않아요",
    steps: ["면을 4분 삶아 찬물에 여러 번 헹굽니다.", "바닐라 크림 소스를 붓고 비빕니다.", "집에 있는 아이스크림을 두 숟갈 올립니다."]
  },
  {
    id: 3, name: "파인애플 라면", category: "과일", price: 3500, stock: 42,
    image: "img/product-3-pineapple.svg", origin: "필리핀", minutes: 4, weird: 2,
    short: "새콤한 소금 국물",
    desc: "맑은 소금 국물에 말린 파인애플 링이 통째로 들어갑니다. 기이한 라면이 처음이라면 여기서 시작하세요. 의외로 해장이 됩니다.",
    note: "밀, 닭고기 함유",
    steps: ["물 500ml를 끓입니다.", "면과 말린 파인애플을 함께 넣고 4분 끓입니다.", "스프를 넣고 한 번 저으면 끝입니다."]
  },
  {
    id: 4, name: "수박 냉라면", category: "과일", price: 3800, stock: 25,
    image: "img/product-4-watermelon.svg", origin: "튀르키예", minutes: 5, weird: 3,
    short: "빨갛지만 맵지 않아요",
    desc: "색만 보면 매운 라면인데 한입 먹으면 여름입니다. 수박즙 육수에 식초를 살짝 더해 달고 시원합니다. 얼음을 넉넉히 넣으세요.",
    note: "밀 함유",
    steps: ["면을 4분 삶아 찬물에 헹굽니다.", "수박 육수를 붓고 찬물 200ml를 더합니다.", "얼음을 넣고 바로 먹습니다."]
  },
  {
    id: 5, name: "새파란 국물 라면", category: "이상한 색", price: 4200, stock: 36,
    image: "img/product-5-blue.svg", origin: "일본", minutes: 4, weird: 4,
    short: "맛은 멀쩡한 닭육수",
    desc: "스피룰리나 색소로 물들인 새파란 국물입니다. 눈을 감으면 평범하게 맛있는 닭육수 라면이고, 눈을 뜨면 다시 이상해집니다.",
    note: "밀, 닭고기, 대두 함유",
    steps: ["물 500ml를 끓입니다.", "면을 넣고 4분 끓입니다.", "불을 끈 뒤 파란 스프를 넣습니다. 오래 끓이면 색이 흐려집니다."]
  },
  {
    id: 6, name: "먹물 새까만 라면", category: "이상한 색", price: 4500, stock: 20,
    image: "img/product-6-black.svg", origin: "스페인", minutes: 5, weird: 3,
    short: "면도 국물도 까맣게",
    desc: "오징어 먹물을 면 반죽과 국물에 모두 넣었습니다. 짭짤한 바다 맛이 진합니다. 먹고 나서 바로 화상 회의에 들어가지 마세요.",
    note: "밀, 오징어 함유",
    steps: ["물 480ml를 끓입니다.", "면과 건더기를 넣고 5분 끓입니다.", "먹물 스프를 넣고 잘 풉니다."]
  },
  {
    id: 7, name: "귀뚜라미 라면", category: "별난 재료", price: 5900, stock: 5,
    image: "img/product-7-cricket.svg", origin: "태국", minutes: 5, weird: 5,
    short: "고명이 이쪽을 봅니다",
    desc: "바삭하게 볶은 귀뚜라미를 고명으로 올립니다. 새우 과자와 볶은 견과 사이 어딘가의 맛입니다. 국물은 구수한 된장 맛이라 숨을 곳이 있습니다.",
    note: "밀, 대두, 귀뚜라미 함유. 새우나 게 알레르기가 있으면 먹지 마세요",
    steps: ["물 500ml를 끓입니다.", "면과 스프를 넣고 5분 끓입니다.", "귀뚜라미는 먹기 직전에 올려야 바삭합니다."]
  },
  {
    id: 8, name: "탄산 콜라 라면", category: "별난 재료", price: 3200, stock: 50,
    image: "img/product-8-cola.svg", origin: "미국", minutes: 5, weird: 4,
    short: "면발 사이로 톡톡",
    desc: "차가운 콜라 국물에 레몬 한 조각을 띄웠습니다. 라면과 콜라를 따로 살 필요가 없습니다. 탄산이 빠지기 전에 드세요.",
    note: "밀 함유, 카페인 함유",
    steps: ["면을 4분 삶아 찬물에 헹굽니다.", "콜라 농축액과 찬 탄산수 300ml를 붓습니다.", "말린 레몬을 올리고 바로 먹습니다."]
  }
];

/* ---------- 데이터 3. 회원 등급 ----------
   min: 누적 결제 금액이 이 값 이상이면 해당 등급, rate: 적립률(%) */
const GRADES = [
  { id: 1, name: "찬물", min: 0, rate: 1, color: "#FFF0BF", text: "#3A1208" },
  { id: 2, name: "보글보글", min: 30000, rate: 3, color: "#FFD24A", text: "#3A1208" },
  { id: 3, name: "꼬들면", min: 70000, rate: 5, color: "#C8321A", text: "#FFFFFF" },
  { id: 4, name: "완성", min: 150000, rate: 7, color: "#7E1505", text: "#FFFFFF" }
];
const SIGNUP_POINT = 3000;   // 가입 축하 포인트
const SLIDE_SECONDS = 6;     // 슬라이드 교차 시간(초)

/* =========================================================
   저장소 (db)
   지금은 브라우저의 localStorage 를 씁니다.
   데이터베이스를 연결할 때 이 부분의 함수 안쪽만 바꾸면 됩니다.
   ========================================================= */
const memory = {}; // 브라우저가 저장을 막았을 때 쓰는 임시 공간
function load(key, fallback) {
  try {
    const text = localStorage.getItem("ramen." + key);
    if (text !== null) return JSON.parse(text);
  } catch (e) { /* 아래 임시 공간을 봅니다 */ }
  return key in memory ? JSON.parse(memory[key]) : fallback;
}
function save(key, value) {
  const text = JSON.stringify(value);
  try { localStorage.setItem("ramen." + key, text); delete memory[key]; }
  catch (e) { memory[key] = text; }
}

const db = {
  // 회원 { id, name, email, salt, passwordHash, point, totalPaid, joinedAt }
  getUserById: id => load("users", []).find(u => u.id === id) || null,
  getUserByEmail: email => load("users", []).find(u => u.email === email) || null,
  addUser(user) { const list = load("users", []); list.push(user); save("users", list); },
  updateUser(user) { save("users", load("users", []).map(u => u.id === user.id ? user : u)); },

  // 로그인 상태
  getSession: () => load("session", null),
  setSession: userId => save("session", userId),

  // 장바구니 [{ productId, qty }] : 회원마다 따로, 로그인 전에는 guest
  getCart: owner => load("carts", {})[owner] || [],
  setCart(owner, items) { const all = load("carts", {}); all[owner] = items; save("carts", all); },

  // 주문 { id, userId, items, address..., total, usedPoint, paid, rate, earned, createdAt }
  getOrders: userId => load("orders", []).filter(o => o.userId === userId),
  addOrder(order) { const list = load("orders", []); list.push(order); save("orders", list); },

  // 포인트 내역 { userId, amount, reason, createdAt }
  getPointLogs: userId => load("pointLogs", []).filter(p => p.userId === userId),
  addPointLog(log) { const list = load("pointLogs", []); list.push(log); save("pointLogs", list); },

  // 재고 : 팔린 수량만 따로 기록합니다
  getStock: p => Math.max(0, p.stock - (load("sold", {})[p.id] || 0)),
  reduceStock(id, qty) { const s = load("sold", {}); s[id] = (s[id] || 0) + qty; save("sold", s); }
};

/* =========================================================
   작은 도구
   ========================================================= */
const $ = selector => document.querySelector(selector);
const won = n => n.toLocaleString("ko-KR") + "원";
const pt = n => n.toLocaleString("ko-KR") + "P";
const esc = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const dateText = iso => new Date(iso).toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" });
const findProduct = id => PRODUCTS.find(p => p.id === Number(id));
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

let toastTimer;
function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-on"), 2400);
}

// 비밀번호는 원문을 저장하지 않고 되돌릴 수 없는 값으로 바꿔 저장합니다.
async function hashPassword(password, salt) {
  if (!window.crypto || !crypto.subtle) throw new Error("이 주소에서는 가입과 로그인을 할 수 없어요. https:// 로 시작하는 주소로 열어 주세요.");
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode(salt), iterations: 100000 }, key, 256);
  return Array.from(new Uint8Array(bits), b => b.toString(16).padStart(2, "0")).join("");
}

/* =========================================================
   회원 · 등급 · 포인트
   ========================================================= */
const currentUser = () => { const id = db.getSession(); return id ? db.getUserById(id) : null; };
const gradeOf = totalPaid => GRADES.filter(g => totalPaid >= g.min).pop();
const earnedPoint = (paid, rate) => Math.floor(paid * rate / 100);

function changePoint(user, amount, reason) {
  user.point += amount;
  db.updateUser(user);
  db.addPointLog({ userId: user.id, amount, reason, createdAt: new Date().toISOString() });
}

function startSession(user) {
  // 로그인 전에 담아 둔 상품을 회원 장바구니로 옮깁니다.
  const guest = db.getCart("guest");
  db.setSession(user.id);
  guest.forEach(item => addToCart(item.productId, item.qty));
  db.setCart("guest", []);
}

/* =========================================================
   장바구니
   ========================================================= */
const cartOwner = () => { const u = currentUser(); return u ? u.id : "guest"; };

function cartItems() {
  // 재고보다 많이 담긴 수량은 재고에 맞추고, 품절 상품은 뺍니다.
  return db.getCart(cartOwner())
    .map(i => { const p = findProduct(i.productId); return p && { product: p, qty: Math.min(i.qty, db.getStock(p)) }; })
    .filter(i => i && i.qty > 0);
}
const saveCart = items => db.setCart(cartOwner(), items.map(i => ({ productId: i.product.id, qty: i.qty })));
const cartTotal = items => items.reduce((sum, i) => sum + i.product.price * i.qty, 0);

function addToCart(productId, qty) {
  const product = findProduct(productId);
  if (!product) return 0;
  const items = cartItems();
  const found = items.find(i => i.product.id === product.id);
  const before = found ? found.qty : 0;
  const after = Math.min(before + qty, db.getStock(product));
  if (found) found.qty = after;
  else if (after > 0) items.push({ product, qty: after });
  saveCart(items);
  renderHeader();
  return after - before; // 실제로 담긴 수량
}
function addWithToast(productId, qty) {
  const added = addToCart(productId, qty);
  const name = findProduct(productId).name;
  if (added === 0) toast("남은 수량을 이미 모두 담았어요");
  else if (added < qty) toast(`재고가 모자라 ${added}개만 담았어요`);
  else toast(`${name} ${added}개를 담았어요`);
}

/* =========================================================
   화면 조각
   ========================================================= */
const weirdHtml = (n, label = "기이함 ") => `<span class="weird">${label}${n}<span class="weird-bar" aria-hidden="true">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= n ? "on" : ""}"></i>`).join("")}</span></span>`;

function cardHtml(p) {
  const stock = db.getStock(p);
  return `<li class="card">
    <a class="card-link" href="#/product/${p.id}">
      <img src="${p.image}" alt="" width="600" height="600">
      <p class="card-name">${p.name}</p>
      <p class="card-desc">${p.short}</p>
    </a>
    ${weirdHtml(p.weird)}
    ${stock > 0 && stock <= 5 ? `<p class="stock-low">${stock}개 남았어요</p>` : ""}
    <div class="card-foot">
      <span class="price">${won(p.price)}</span>
      <button type="button" class="btn btn-line" data-add="${p.id}" aria-label="${p.name} 담기" ${stock ? "" : "disabled"}>${stock ? "담기" : "품절"}</button>
    </div>
  </li>`;
}
const qtyHtml = (id, qty, max) => `<div class="qty" role="group" aria-label="수량">
  <button type="button" data-qty="-1" data-id="${id}" aria-label="수량 줄이기" ${qty <= 1 ? "disabled" : ""}>−</button>
  <output>${qty}</output>
  <button type="button" data-qty="1" data-id="${id}" aria-label="수량 늘리기" ${qty >= max ? "disabled" : ""}>+</button>
</div>`;
const gradesHtml = (mine) => GRADES.map(g => `<li class="${mine === g.id ? "mine" : ""}" style="--g:${g.color};--gt:${g.text}">
  <b>${g.name}</b><strong>${g.rate}%</strong>
  <span>${g.min ? `누적 ${won(g.min)}부터` : "가입하면 바로"}${mine === g.id ? ", 지금 내 등급" : ""}</span></li>`).join("");
const row = (label, value, cls = "") => `<div class="row ${cls}"><span>${label}</span><span>${value}</span></div>`;

function renderHeader() {
  const user = currentUser();
  $("#user-area").innerHTML = user ? `<a href="#/mypage">마이페이지</a>` : `<a href="#/login">로그인</a>`;
  $("#cart-count").textContent = cartItems().reduce((n, i) => n + i.qty, 0);
}
function renderNav(route) {
  const onList = route.name === "products";
  const items = [{ label: "전체", cat: "" }, ...CATEGORIES.map(c => ({ label: c.name, cat: c.name }))];
  $("#nav-list").innerHTML = items.map(i =>
    `<li><a href="#/products${i.cat ? "?cat=" + encodeURIComponent(i.cat) : ""}" ${onList && (route.query.get("cat") || "") === i.cat ? 'aria-current="page"' : ""}>${i.label}</a></li>`).join("");
}

/* =========================================================
   화면별 그리기
   ========================================================= */
const views = {
  home() {
    const top = [...PRODUCTS].sort((a, b) => b.weird - a.weird).slice(0, 4);
    $("#home-products").innerHTML = top.map(cardHtml).join("");
    $("#home-categories").innerHTML = CATEGORIES.map(c =>
      `<li><a href="#/products?cat=${encodeURIComponent(c.name)}"><b>${c.name}</b><span>${c.desc}</span><em>${PRODUCTS.filter(p => p.category === c.name).length}가지</em></a></li>`).join("");
    const user = currentUser();
    $("#home-grade-lead").innerHTML = user
      ? `지금 ${pt(user.point)}가 있어요. 결제 금액이 쌓이면 등급이 오르고 적립률도 함께 오릅니다.`
      : `<a href="#/signup">가입하면</a> 바로 ${pt(SIGNUP_POINT)}를 드려요. 결제 금액이 쌓이면 등급이 오르고 적립률도 함께 오릅니다.`;
    $("#home-grades").innerHTML = gradesHtml(user && gradeOf(user.totalPaid).id);
    return "";
  },

  products(route) {
    const cat = route.query.get("cat") || "";
    const q = (route.query.get("q") || "").trim();
    const sort = route.query.get("sort") || "basic";
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    let list = PRODUCTS.filter(p => {
      const text = [p.name, p.category, p.origin, p.short, p.desc].join(" ").toLowerCase();
      return (!cat || p.category === cat) && words.every(w => text.includes(w));
    });
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    if (sort === "weird") list.sort((a, b) => b.weird - a.weird);

    const title = q ? `'${q}' 검색 결과` : cat ? `${cat} 라면` : "라면 전체";
    $("#products-title").textContent = title;
    $("#category-chips").innerHTML = ["", ...CATEGORIES.map(c => c.name)].map(name =>
      `<button type="button" data-cat="${name}" aria-pressed="${name === cat}">${name || "전체"}</button>`).join("");
    $("#sort-select").value = sort;
    $("#result-count").textContent = list.length ? `${cat && q ? cat + "에서 " : ""}${list.length}가지 라면이 있어요` : "";
    $("#product-list").innerHTML = list.map(cardHtml).join("");
    $("#product-empty").hidden = list.length > 0;
    $("#product-empty").innerHTML = list.length ? "" : `<p>${cat ? `'${esc(cat)}' 분류에는` : ""} 맞는 라면이 없어요. 재료나 색 이름으로 다시 찾아보세요.</p><a class="btn btn-soup" href="#/products">라면 전체 보기</a>`;
    return title;
  },

  detail(route) {
    const p = findProduct(route.param);
    if (!p) return views.notfound();
    const stock = db.getStock(p);
    const user = currentUser();
    const rate = user ? gradeOf(user.totalPaid).rate : GRADES[0].rate;
    detailQty = 1;
    $("#view-detail").innerHTML = `
      <a class="back" href="#/products?cat=${encodeURIComponent(p.category)}">${p.category} 라면 목록</a>
      <div class="detail">
        <img src="${p.image}" alt="${p.name} 봉지 그림" width="600" height="600">
        <div>
          <h1>${p.name}</h1>
          <span class="price">${won(p.price)}</span>
          <p>${p.desc}</p>
          <dl class="specs">
            <div><dt>기이함</dt><dd>${weirdHtml(p.weird, "5점 중 ")}</dd></div>
            <div><dt>고향</dt><dd>${p.origin}</dd></div>
            <div><dt>조리</dt><dd>${p.minutes}분, 냄비 하나</dd></div>
            <div><dt>알림</dt><dd>${p.note}</dd></div>
            <div><dt>재고</dt><dd>${stock ? stock + "개" : "품절"}</dd></div>
          </dl>
          ${stock ? `<div id="detail-qty">${qtyHtml(p.id, 1, stock)}</div>` : ""}
          <p class="earn" id="detail-earn"></p>
          <div class="buy-row">
            <button type="button" class="btn btn-line" id="detail-add" ${stock ? "" : "disabled"}>${stock ? "장바구니 담기" : "품절"}</button>
            ${stock ? `<button type="button" class="btn btn-soup" id="detail-buy">바로 주문</button>` : ""}
          </div>
        </div>
      </div>
      <div class="cook"><h2>자취방에서 끓이는 법</h2><ol>${p.steps.map(s => `<li>${s}</li>`).join("")}</ol></div>`;
    const update = () => {
      if (!stock) return;
      $("#detail-qty").innerHTML = qtyHtml(p.id, detailQty, stock);
      $("#detail-earn").textContent = `${detailQty}개 ${won(p.price * detailQty)}, ${pt(earnedPoint(p.price * detailQty, rate))} 적립${user ? "" : " (회원)"}`;
    };
    update();
    if (stock) {
      $("#detail-qty").onclick = e => {
        const b = e.target.closest("[data-qty]");
        if (!b) return;
        const step = b.dataset.qty;
        detailQty = Math.min(stock, Math.max(1, detailQty + Number(step)));
        update();
        keepFocus($("#detail-qty"), `[data-qty="${step}"]`);
      };
      $("#detail-add").onclick = () => addWithToast(p.id, detailQty);
      $("#detail-buy").onclick = () => { addToCart(p.id, detailQty); location.hash = "#/checkout"; };
    }
    return p.name;
  },

  cart() {
    const items = cartItems();
    saveCart(items);
    const box = $("#cart-body");
    if (!items.length) {
      box.innerHTML = `<div class="empty"><p>아직 담은 라면이 없어요. 물부터 올리고 천천히 골라 보세요.</p><a class="btn btn-soup" href="#/products">라면 고르러 가기</a></div>`;
      return "장바구니";
    }
    const total = cartTotal(items);
    const user = currentUser();
    const rate = user ? gradeOf(user.totalPaid).rate : GRADES[0].rate;
    box.innerHTML = `<div class="two-col">
      <ul>${items.map(({ product: p, qty }) => `<li class="cart-item" data-item="${p.id}">
        <a href="#/product/${p.id}" tabindex="-1" aria-hidden="true"><img src="${p.image}" alt="" width="600" height="600"></a>
        <div><h2><a href="#/product/${p.id}">${p.name}</a></h2><p class="unit">한 봉지 ${won(p.price)}</p>
          <button type="button" class="link-btn" data-remove="${p.id}" aria-label="${p.name} 삭제">삭제</button></div>
        <div class="cart-side">${qtyHtml(p.id, qty, db.getStock(p))}<span class="price">${won(p.price * qty)}</span></div>
      </li>`).join("")}</ul>
      <aside class="receipt" aria-label="합계">
        <h2>합계</h2>
        ${row("라면", items.reduce((n, i) => n + i.qty, 0) + "봉지")}
        ${row("결제할 금액", won(total), "sum")}
        <p class="earn">주문하면 ${pt(earnedPoint(total, rate))} 적립</p>
        <a class="btn btn-soup btn-wide" href="#/checkout">주문하기</a>
      </aside></div>`;
    return "장바구니";
  },

  checkout() {
    const user = currentUser();
    if (!user) { afterLogin = "#/checkout"; go("#/login"); return null; }
    const items = cartItems();
    if (!items.length) { go("#/cart"); return null; }
    if (!$("#co-name").value) $("#co-name").value = user.name;
    $("#co-point").value = 0;
    $("#checkout-error").textContent = "";
    updateCheckout();
    return "체험 결제";
  },

  order(route) {
    const user = currentUser();
    if (!user) { afterLogin = location.hash; go("#/login"); return null; }
    const o = db.getOrders(user.id).find(x => x.id === route.param);
    if (!o) return views.notfound();
    const isNew = route.query.get("new") === "1";
    $("#view-order").innerHTML = `
      <h1>${isNew ? "주문이 들어왔어요" : "주문 내역"}</h1>
      <p class="notice">${isNew ? `${pt(o.earned)}가 쌓였습니다. ` : ""}체험 주문이라 결제와 배송은 이루어지지 않습니다.</p>
      <div class="two-col">
        <dl class="specs" style="margin:0">
          <div><dt>주문 번호</dt><dd>${esc(o.id)}</dd></div>
          <div><dt>주문한 날</dt><dd>${dateText(o.createdAt)}</dd></div>
          <div><dt>받는 분</dt><dd>${esc(o.name)}</dd></div>
          <div><dt>연락처</dt><dd>${esc(o.phone)}</dd></div>
          <div><dt>주소</dt><dd>${esc(o.address)}</dd></div>
          <div><dt>받는 방법</dt><dd>${esc(o.memo)}</dd></div>
        </dl>
        <aside class="receipt" aria-label="주문한 라면"><h2>주문한 라면</h2>
          ${o.items.map(i => row(`${esc(i.name)} ${i.qty}개`, won(i.price * i.qty))).join("")}
          ${o.usedPoint ? row("포인트 사용", "−" + pt(o.usedPoint)) : ""}
          ${row("체험 결제 금액", won(o.paid), "sum")}
          <p class="earn">${o.rate}% 적립, ${pt(o.earned)}</p>
        </aside>
      </div>
      <div class="done-actions"><a class="btn btn-soup" href="#/mypage">마이페이지로 가기</a><a class="btn btn-line" href="#/products">라면 더 보기</a></div>`;
    return isNew ? "주문 완료" : "주문 내역";
  },

  login() {
    if (currentUser()) { go("#/mypage"); return null; }
    $("#login-form").reset();
    $("#login-error").textContent = "";
    $("#login-notice").hidden = !afterLogin;
    $("#login-notice").textContent = "주문은 회원만 할 수 있어요. 로그인하면 담아 둔 라면 그대로 이어집니다.";
    return "로그인";
  },
  signup() {
    if (currentUser()) { go("#/mypage"); return null; }
    $("#signup-form").reset();
    $("#signup-error").textContent = "";
    return "회원가입";
  },

  mypage() {
    const user = currentUser();
    if (!user) { go("#/login"); return null; }
    const grade = gradeOf(user.totalPaid);
    const next = GRADES[GRADES.indexOf(grade) + 1];
    const progress = next ? Math.round((user.totalPaid - grade.min) / (next.min - grade.min) * 100) : 100;
    const orders = db.getOrders(user.id).reverse();
    const logs = db.getPointLogs(user.id).reverse();
    $("#view-mypage").innerHTML = `
      <div class="my-top"><h1>${esc(user.name)}님의 부엌</h1><button type="button" class="link-btn" id="logout">로그아웃</button></div>
      <p>${esc(user.email)}</p>
      <div class="my-card">
        <div class="my-point"><h2>내 포인트</h2><strong>${pt(user.point)}</strong><p>주문할 때 1P를 1원처럼 씁니다.</p></div>
        <div class="my-grade"><h2>내 등급</h2><strong>${grade.name} ${grade.rate}%</strong>
          <div class="bar" role="img" aria-label="다음 등급까지 ${progress}%"><i style="width:${progress}%"></i></div>
          <p>${next ? `${won(next.min - user.totalPaid)} 더 결제하면 ${next.name}, ${next.rate}% 적립` : "가장 높은 등급입니다."}</p></div>
      </div>
      <div class="my-section"><h2>주문 내역</h2>${orders.length ? `<ul class="my-list">${orders.map(o => `<li>
          <div><a href="#/order/${o.id}">${esc(o.items[0].name)}${o.items.length > 1 ? ` 외 ${o.items.length - 1}가지` : ""}</a><small>${dateText(o.createdAt)}</small></div>
          <span class="amount">${won(o.paid)}</span></li>`).join("")}</ul>`
        : `<div class="empty"><p>아직 주문이 없어요. 첫 봉지는 파인애플 라면이 무난합니다.</p><a class="btn btn-soup" href="#/products">라면 고르러 가기</a></div>`}</div>
      <div class="my-section"><h2>포인트 내역</h2><ul class="my-list">${logs.map(l => `<li>
          <div>${esc(l.reason)}<small>${dateText(l.createdAt)}</small></div>
          <span class="amount ${l.amount > 0 ? "plus" : ""}">${l.amount > 0 ? "+" : "−"}${pt(Math.abs(l.amount))}</span></li>`).join("")}</ul></div>
      <div class="my-section"><h2>등급별 적립률</h2><ol class="grades">${gradesHtml(grade.id)}</ol></div>`;
    $("#logout").onclick = () => { db.setSession(null); $("#checkout-form").reset(); toast("로그아웃했어요"); go("#/"); };
    return "마이페이지";
  },

  notfound() { showing = "notfound"; return "없는 페이지"; }
};

/* =========================================================
   주소(#/...)와 화면 연결
   ========================================================= */
let detailQty = 1;      // 상세 화면에서 고른 수량
let afterLogin = "";    // 로그인한 뒤 돌아갈 주소
let showing = "";       // 지금 보이는 화면

const ROUTES = { "": "home", products: "products", product: "detail", cart: "cart", checkout: "checkout", order: "order", login: "login", signup: "signup", mypage: "mypage" };

function readRoute() {
  const [path, query = ""] = location.hash.replace(/^#\/?/, "").split("?");
  const [first, param] = path.split("/");
  return { name: ROUTES[first] || "notfound", param, query: new URLSearchParams(query) };
}
// 뒤로 가기에 중간 주소가 남지 않게 이동합니다.
function go(hash) { history.replaceState(null, "", hash); render(); }

function render(options = {}) {
  const route = readRoute();
  showing = route.name;
  if (!["login", "signup"].includes(route.name)) afterLogin = "";
  const title = views[route.name](route);
  if (title === null) return; // 다른 화면으로 넘어간 경우
  document.querySelectorAll(".view").forEach(v => { v.hidden = v.id !== "view-" + showing; });
  document.title = title ? `${title} | 라면생각` : "라면생각";
  renderHeader();
  renderNav(route);
  if (!options.typing) $("#search-input").value = route.name === "products" ? route.query.get("q") || "" : "";
  if (!options.stay) { window.scrollTo(0, 0); $("#main").focus({ preventScroll: true }); }
}
function keepFocus(box, selector) {
  const same = box && box.querySelector(selector);
  if (!same) return;
  const target = same.disabled ? same.parentElement.querySelector("button:not(:disabled)") : same;
  if (target) target.focus();
}
function setListQuery(changes, options) {
  const query = readRoute().name === "products" ? readRoute().query : new URLSearchParams();
  Object.entries(changes).forEach(([k, v]) => v ? query.set(k, v) : query.delete(k));
  const text = query.toString();
  history.replaceState(null, "", "#/products" + (text ? "?" + text : ""));
  render({ stay: true, ...options });
}

/* =========================================================
   결제 계산과 주문 만들기
   ========================================================= */
function readPoint(total, user) {
  const raw = Math.floor(Number($("#co-point").value) || 0);
  return Math.min(Math.max(0, raw), user.point, total);
}
function updateCheckout() {
  const user = currentUser(), items = cartItems(), total = cartTotal(items);
  const used = readPoint(total, user), paid = total - used, grade = gradeOf(user.totalPaid);
  $("#co-point-hint").textContent = `가진 포인트 ${pt(user.point)}, 이번에 최대 ${pt(Math.min(user.point, total))}까지 쓸 수 있어요.`;
  $("#checkout-summary").innerHTML = `<h2>주문할 라면</h2>
    ${items.map(i => row(`${i.product.name} ${i.qty}개`, won(i.product.price * i.qty))).join("")}
    ${used ? row("포인트 사용", "−" + pt(used)) : ""}
    ${row("체험 결제 금액", won(paid), "sum")}
    <p class="earn">${grade.name} 등급 ${grade.rate}% 적립, ${pt(earnedPoint(paid, grade.rate))}</p>`;
  $("#checkout-submit").textContent = `${won(paid)} 체험 결제하기`;
}
function placeOrder(form) {
  const user = currentUser(), items = cartItems(), total = cartTotal(items);
  const usedPoint = readPoint(total, user), paid = total - usedPoint;
  const grade = gradeOf(user.totalPaid), earned = earnedPoint(paid, grade.rate);
  const order = {
    id: newId(), userId: user.id,
    items: items.map(i => ({ productId: i.product.id, name: i.product.name, price: i.product.price, qty: i.qty })),
    name: form.name.value.trim(), phone: form.phone.value.trim(), address: form.address.value.trim(), memo: form.memo.value,
    total, usedPoint, paid, rate: grade.rate, earned, createdAt: new Date().toISOString()
  };
  db.addOrder(order);
  items.forEach(i => db.reduceStock(i.product.id, i.qty));
  user.totalPaid += paid;
  if (usedPoint) changePoint(user, -usedPoint, "주문에 사용");
  if (earned) changePoint(user, earned, `주문 적립 ${grade.rate}%`);
  db.updateUser(user);
  saveCart([]);
  const now = gradeOf(user.totalPaid);
  go(`#/order/${order.id}?new=1`);
  toast(now.id > grade.id ? `${now.name} 등급이 됐어요. 다음 주문부터 ${now.rate}% 적립!` : "체험 결제를 마쳤어요");
}

/* =========================================================
   누르기 · 입력 연결
   ========================================================= */
document.addEventListener("click", e => {
  const add = e.target.closest("[data-add]");
  if (add) return addWithToast(add.dataset.add, 1);
  const chip = e.target.closest("[data-cat]");
  if (chip) {
    setListQuery({ cat: chip.dataset.cat });
    keepFocus($("#category-chips"), `[data-cat="${chip.dataset.cat}"]`);
  }
});

$("#cart-body").addEventListener("click", e => {
  const q = e.target.closest("[data-qty]"), r = e.target.closest("[data-remove]");
  if (!q && !r) return;
  let items = cartItems();
  if (r) {
    const id = Number(r.dataset.remove);
    items = items.filter(i => i.product.id !== id);
    toast(`${findProduct(id).name}을 뺐어요`);
  } else {
    const item = items.find(i => i.product.id === Number(q.dataset.id));
    if (item) item.qty = Math.min(db.getStock(item.product), Math.max(1, item.qty + Number(q.dataset.qty)));
  }
  saveCart(items);
  render({ stay: true });
  if (q) keepFocus($(`[data-item="${q.dataset.id}"]`), `[data-qty="${q.dataset.qty}"]`);
  else $("#main").focus({ preventScroll: true });
});

$("#search-form").addEventListener("submit", e => {
  e.preventDefault();
  const q = $("#search-input").value.trim();
  if (readRoute().name === "products") setListQuery({ q }); // 목록에서는 고른 분류 안에서 찾습니다
  else location.hash = "#/products" + (q ? "?q=" + encodeURIComponent(q) : "");
});
$("#search-input").addEventListener("input", () => {
  if (readRoute().name === "products") setListQuery({ q: $("#search-input").value.trim() }, { typing: true });
});
$("#sort-select").addEventListener("change", e => setListQuery({ sort: e.target.value === "basic" ? "" : e.target.value }));

$("#signup-form").addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target, error = $("#signup-error"), button = f.querySelector("[type=submit]");
  const name = f.name.value.trim(), email = f.email.value.trim().toLowerCase(), pw = f.password.value;
  const fail = (msg, input) => { error.textContent = msg; if (input) input.focus(); };
  if (!name) return fail("이름을 적어 주세요.", f.name);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("이메일을 name@example.com 처럼 적어 주세요.", f.email);
  if (db.getUserByEmail(email)) return fail("이미 가입한 이메일이에요. 로그인해 주세요.", f.email);
  if (pw.length < 8) return fail("비밀번호를 8자 이상으로 적어 주세요.", f.password);
  if (pw !== f.password2.value) return fail("두 비밀번호가 서로 달라요.", f.password2);
  button.disabled = true;
  try {
    const salt = newId();
    const user = { id: newId(), name, email, salt, passwordHash: await hashPassword(pw, salt), point: 0, totalPaid: 0, joinedAt: new Date().toISOString() };
    db.addUser(user);
    changePoint(user, SIGNUP_POINT, "가입 축하");
    startSession(user);
    go(afterLogin || "#/mypage");
    toast(`반가워요. ${pt(SIGNUP_POINT)}를 넣어 드렸어요`);
  } catch (err) { fail(err.message); }
  button.disabled = false;
});

$("#login-form").addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target, error = $("#login-error"), button = f.querySelector("[type=submit]");
  const user = db.getUserByEmail(f.email.value.trim().toLowerCase());
  button.disabled = true;
  try {
    if (!user || await hashPassword(f.password.value, user.salt) !== user.passwordHash) {
      error.textContent = "이메일이나 비밀번호가 맞지 않아요.";
    } else {
      startSession(user);
      go(afterLogin || "#/mypage");
      toast(`${user.name}님, 어서 오세요`);
    }
  } catch (err) { error.textContent = err.message; }
  button.disabled = false;
});

$("#co-point").addEventListener("input", updateCheckout);
$("#co-point").addEventListener("change", () => { $("#co-point").value = readPoint(cartTotal(cartItems()), currentUser()); });
$("#co-point-all").addEventListener("click", () => {
  const user = currentUser();
  $("#co-point").value = Math.min(user.point, cartTotal(cartItems()));
  updateCheckout();
});
$("#checkout-form").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target;
  const fail = (msg, input) => { $("#checkout-error").textContent = msg; input.focus(); };
  if (!currentUser() || !cartItems().length) return render();
  if (!f.name.value.trim()) return fail("받는 분 이름을 적어 주세요.", f.name);
  if (!/^0\d{1,2}-?\d{3,4}-?\d{4}$/.test(f.phone.value.trim())) return fail("연락처를 010-0000-0000 처럼 적어 주세요.", f.phone);
  if (f.address.value.trim().length < 5) return fail("주소를 동, 호수까지 적어 주세요.", f.address);
  placeOrder(f);
});

/* =========================================================
   첫 화면 슬라이드 : 6초마다 교차
   ========================================================= */
(function startSlider() {
  const slides = [...document.querySelectorAll(".slide")];
  const dots = $("#slider-dots"), pause = $("#slider-pause");
  let now = 0, timer = null;
  dots.innerHTML = slides.map((_, i) => `<button type="button" aria-label="${i + 1}번째 사진"></button>`).join("");
  const show = i => {
    now = i % slides.length;
    slides.forEach((s, n) => s.classList.toggle("is-on", n === now));
    [...dots.children].forEach((d, n) => n === now ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current"));
  };
  const play = () => { clearInterval(timer); timer = setInterval(() => show(now + 1), SLIDE_SECONDS * 1000); };
  dots.onclick = e => { const i = [...dots.children].indexOf(e.target); if (i >= 0) { show(i); if (timer) play(); } };
  pause.onclick = () => {
    if (timer) { clearInterval(timer); timer = null; pause.textContent = "재생"; }
    else { play(); pause.textContent = "멈춤"; }
  };
  show(0);
  play();
})();

$(".skip").addEventListener("click", e => { e.preventDefault(); $("#main").focus(); });
window.addEventListener("hashchange", () => render());
render();
