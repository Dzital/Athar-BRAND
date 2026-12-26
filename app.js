document.body.insertAdjacentHTML("afterbegin", `<header><a href="./"><img id="logo" alt="" src="data:image/png;base64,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"></a></header>
<div class="demo" id="demo" hidden>وضع التجربة: الطلبيات لا تُسجَّل (ضع رابط Google Script في scriptUrl)</div>
<main class="wrap" id="app"></main>
<footer>Powered by: <a href="https://DZirital.top" target="_blank" rel="noopener">DZirital</a></footer>`);

const WILAYAS = "أدرار|الشلف|الأغواط|أم البواقي|باتنة|بجاية|بسكرة|بشار|البليدة|البويرة|تمنراست|تبسة|تلمسان|تيارت|تيزي وزو|الجزائر|الجلفة|جيجل|سطيف|سعيدة|سكيكدة|سيدي بلعباس|عنابة|قالمة|قسنطينة|المدية|مستغانم|المسيلة|معسكر|ورقلة|وهران|البيض|إليزي|برج بوعريريج|بومرداس|الطارف|تندوف|تيسمسيلت|الوادي|خنشلة|سوق أهراس|تيبازة|ميلة|عين الدفلى|النعامة|عين تموشنت|غرداية|غليزان|تيميمون|برج باجي مختار|أولاد جلال|بني عباس|عين صالح|عين قزام|توقرت|جانت|المغير|المنيعة|آفلو|بريكة|القنطرة|بئر العاتر|العريشة|قصر الشلالة|عين وسارة|مسعد|قصر البخاري|بوسعادة|الأبيض سيدي الشيخ".split("|");

const app = document.getElementById("app");
const money = n => n.toLocaleString("fr-FR") + " دج";
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const placeholder = t => "data:image/svg+xml," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><rect width="600" height="600" fill="#dfe8e3"/><text x="300" y="310" font-size="36" text-anchor="middle" fill="#0f5c46" font-family="Tahoma">صورة ${t}</text></svg>`);
const imagesOf = p => p.images.length ? p.images : [placeholder(p.name)];
const priceHTML = p => `<span class="price">${money(p.price)}</span>${p.oldPrice > p.price ? `<span class="old">${money(p.oldPrice)}</span>` : ""}`;
const track = (ev, data, opt) => window.fbq && fbq("track", ev, data, opt);

if (CONFIG.pixelId) {
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq("init", CONFIG.pixelId);
  fbq("track", "PageView");
}

document.getElementById("logo").alt = CONFIG.storeName;
document.getElementById("demo").hidden = !!CONFIG.scriptUrl;

function home() {
  app.innerHTML = `<h1>اختر المنتج</h1><p class="sub">الدفع عند الاستلام • التوصيل حسب الولاية</p>` +
    CONFIG.products.map(p => `
      <a class="card" href="${p.page}">
        <img src="${esc(imagesOf(p)[0])}" alt="${esc(p.name)}">
        <div class="body"><h2 style="margin:0">${esc(p.name)}</h2><p class="sub">${esc(p.short)}</p>${priceHTML(p)}
        <span class="btn">اطلب الآن</span></div>
      </a>`).join("");
}

function newId() { return Date.now().toString(36).toUpperCase() + "-" + Math.random().toString(36).slice(2, 6).toUpperCase(); }

function normalizePhone(v) {
  return v.replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
          .replace(/[^\d+]/g, "").replace(/^(\+213|00213)0?/, "0");
}

function product(p) {
  const imgs = imagesOf(p);
  let orderId = newId();
  app.innerHTML = `
    <a class="back" href="./">→ كل المنتجات</a>
    <img class="main-img" id="mainImg" src="${esc(imgs[0])}" alt="${esc(p.name)}">
    ${imgs.length > 1 ? `<div class="thumbs">${imgs.map(i => `<img src="${esc(i)}" alt="">`).join("")}</div>` : ""}
    <h1>${esc(p.name)}</h1><p class="sub">${esc(p.short)}</p>${priceHTML(p)}
    <h2>المميزات</h2>
    <ul class="feat">${p.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
    <h2>املأ المعلومات لتأكيد الطلب</h2>
    <form id="order" novalidate>
      <label for="name">الاسم واللقب</label>
      <input id="name" name="name" autocomplete="name" maxlength="60">
      <label for="phone">رقم الهاتف</label>
      <input id="phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="0X XX XX XX XX" dir="ltr">
      <label for="wilaya">الولاية</label>
      <select id="wilaya" name="wilaya"><option value="">اختر الولاية</option>${WILAYAS.map((w, i) => `<option value="${i + 1}">${i + 1} - ${w}</option>`).join("")}</select>
      <label for="commune">البلدية</label>
      <input id="commune" name="commune" maxlength="60">
      <label>التوصيل</label>
      <div class="choices">
        <label><input type="radio" name="mode" value="home" checked>للمنزل</label>
        <label><input type="radio" name="mode" value="desk">للمكتب</label>
      </div>
      <div id="addrBox"><label for="address">العنوان (اختياري)</label><input id="address" name="address" maxlength="120"></div>
      ${p.variants.length ? `<label for="variant">${esc(p.variantLabel)}</label>
      <select id="variant" name="variant">${p.variants.map(v => `<option>${esc(v)}</option>`).join("")}</select>` : ""}
      <label for="qty">الكمية</label>
      <div class="qty"><button type="button" data-d="-1" aria-label="إنقاص">−</button><input id="qty" name="qty" value="1" readonly><button type="button" data-d="1" aria-label="زيادة">+</button></div>
      <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
      <div class="sum">
        <div><span>المنتج</span><span id="sProd"></span></div>
        <div><span>التوصيل</span><span id="sShip"></span></div>
        <div class="total"><span>المجموع</span><span id="sTotal"></span></div>
      </div>
      <p class="err" id="err" role="alert"></p>
      <button class="btn" id="submit">تأكيد الطلب</button>
    </form>
    <div class="sticky" id="sticky"><a class="btn" id="goForm" href="#">اطلب الآن</a></div>`;

  const form = document.getElementById("order");
  const $ = id => document.getElementById(id);
  const F = n => form.elements[n];

  app.querySelectorAll(".thumbs img").forEach(t => t.onclick = () => $("mainImg").src = t.src);
  $("goForm").onclick = e => { e.preventDefault(); form.scrollIntoView({behavior: "smooth"}); };
  new IntersectionObserver(([en]) => { const s = $("sticky"); if (s) s.hidden = en.isIntersecting; }).observe(form);

  function totals() {
    const w = F("wilaya").value, mode = F("mode").value, qty = +F("qty").value;
    const rate = CONFIG.deliveryByWilaya[w] || CONFIG.delivery;
    const prod = p.price * qty, ship = w ? rate[mode] : null;
    $("sProd").textContent = money(prod);
    $("sShip").textContent = ship === null ? "اختر الولاية" : money(ship);
    $("sTotal").textContent = money(prod + (ship || 0));
    $("addrBox").hidden = mode !== "home";
    return { prod, ship, total: prod + (ship || 0), qty, mode, w };
  }
  form.addEventListener("change", totals);
  form.querySelectorAll("[data-d]").forEach(b => b.onclick = () => {
    F("qty").value = Math.min(10, Math.max(1, +F("qty").value + +b.dataset.d));
    totals();
  });
  totals();

  form.onsubmit = async e => {
    e.preventDefault();
    const t = totals(), err = $("err"), btn = $("submit");
    const name = F("name").value.trim(), phone = normalizePhone(F("phone").value), commune = F("commune").value.trim();
    err.textContent =
      name.length < 3 ? "اكتب الاسم واللقب" :
      !/^0[567]\d{8}$/.test(phone) ? "رقم الهاتف غير صحيح (10 أرقام تبدأ بـ 05 أو 06 أو 07)" :
      !t.w ? "اختر الولاية" :
      commune.length < 2 ? "اكتب البلدية" : "";
    if (err.textContent) return;

    btn.disabled = true; btn.textContent = "جاري الإرسال...";
    const data = new URLSearchParams({
      orderId, product: p.name, variant: F("variant") ? F("variant").value : "",
      qty: t.qty, name, phone, wilaya: t.w + " - " + WILAYAS[t.w - 1], commune,
      mode: t.mode === "home" ? "للمنزل" : "للمكتب",
      address: t.mode === "home" ? F("address").value.trim() : "",
      productPrice: t.prod, delivery: t.ship, total: t.total, website: F("website").value
    });
    try {
      if (CONFIG.scriptUrl) {
        const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 25000);
        const res = await fetch(CONFIG.scriptUrl, { method: "POST", body: data, signal: ctrl.signal });
        clearTimeout(timer);
        if (!(await res.json()).ok) throw new Error("rejected");
        track("Purchase", { value: t.prod, currency: "DZD", content_name: p.name }, { eventID: orderId });
      }
      app.innerHTML = `<div class="done"><div class="ok">✓</div><h1>تم تسجيل طلبك</h1>
        <p>شكرا ${esc(name)}، سنتصل بك على ${esc(phone)} لتأكيد الطلب.</p>
        <p class="sub">رقم الطلب: ${orderId}<br>المجموع: ${money(t.total)}</p>
        <a class="btn" href="./">الرجوع للمنتجات</a></div>`;
      window.scrollTo(0, 0);
    } catch (_) {
      err.textContent = "تعذر إرسال الطلب. تحقق من الأنترنت وأعد المحاولة.";
      btn.disabled = false; btn.textContent = "تأكيد الطلب";
    }
  };
  track("ViewContent", { content_name: p.name, value: p.price, currency: "DZD" });
}

// كل ملف منتج يحدد رقمه في <body data-product="...">
const current = CONFIG.products.find(x => x.id === document.body.dataset.product);
const old = CONFIG.products.find(x => "#" + x.id === location.hash); // روابط #p1 القديمة
if (old) location.replace(old.page);
else if (current) { document.title = current.name + " | " + CONFIG.storeName; product(current); }
else { document.title = CONFIG.storeName; home(); }
