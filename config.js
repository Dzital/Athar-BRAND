/* ============ عدّل هنا فقط ============ */
const CONFIG = {
  storeName: "ATHAR",
  scriptUrl: "",          // رابط Apps Script الذي ينتهي بـ /exec
  pixelId: "",            // رقم Meta Pixel (اختياري)
  delivery: { home: 700, desk: 450 },   // أسعار مثال! ضع أسعار شركة التوصيل
  deliveryByWilaya: {     // استثناءات حسب رقم الولاية، مثال:
    // 16: { home: 500, desk: 300 },
  },
  products: [
    {
      id: "p1",
      page: "p1.html",
      name: "سليپ",
      price: 3500,
      oldPrice: 0,        // ضع سعرا قديما حقيقيا فقط، أو 0 لإخفائه
      short: "جملة قصيرة تبين الفائدة الرئيسية",
      images: [Slip2.jpg],         // مثال: ["p1-1.jpg","p1-2.jpg"]
      features: ["يخليك الثاني"],
      variantLabel: "اللون",
      variants: ["أسود", "أبيض", "بني"]   // اتركها [] إذا لا توجد
    },
    {
      id: "p2",
      page: "p2.html",
      name: "سليپ جايح",
      price: 2900,
      oldPrice: 0,
      short: "جملة قصيرة تبين الفائدة الرئيسية",
      images: [slipjpg],
      features: ["يسرحلك العّلى"],
      variantLabel: "",
      variants: []
    }
  ]
};
/* ====================================== */

