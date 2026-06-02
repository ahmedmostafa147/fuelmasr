# ⛽ FuelMasr — فيول مصر

> حاسبة البنزين الأولى في مصر — مبنية بـ Next.js 15

## 🚀 بدء التشغيل

```bash
npm install
npm run dev
```

الموقع بيشتغل على: http://localhost:3000

---

## 📁 هيكل المشروع

```
fuelmasr/
├── app/                        # Next.js App Router
│   ├── layout.tsx              # Root layout (RTL, theme, fonts, SEO)
│   ├── page.tsx                # Homepage
│   ├── globals.css             # Tailwind + Custom CSS
│   ├── sitemap.ts              # Auto-generated sitemap
│   ├── robots.ts               # robots.txt
│   ├── not-found.tsx           # 404 page
│   ├── cars/
│   │   ├── page.tsx            # /cars - كل السيارات
│   │   └── [slug]/page.tsx     # /cars/toyota-corolla-2024
│   └── fuel-price/
│       └── [type]/page.tsx     # /fuel-price/92
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Sticky navbar + dark mode
│   │   ├── Footer.tsx          # Footer with links
│   │   ├── HeroSection.tsx     # Landing hero
│   │   ├── FeaturesSection.tsx # Why FuelMasr
│   │   ├── FAQSection.tsx      # Accordion FAQ
│   │   └── ThemeProvider.tsx   # next-themes wrapper
│   ├── calculator/
│   │   ├── FuelCalculator.tsx  # Main calculator (live updates)
│   │   ├── FuelPricesSection.tsx
│   │   └── CarsSection.tsx
│   └── ads/
│       └── AdSlot.tsx          # AdSense components
│
├── data/
│   ├── fuel-prices.ts          # أسعار الوقود الحالية
│   └── cars.ts                 # قاعدة بيانات السيارات
│
├── lib/
│   ├── calculator.ts           # منطق الحساب
│   └── seo.ts                  # SEO helpers + JSON-LD
│
├── hooks/
│   └── useLocalStorage.ts      # Persistence hooks
│
├── types/
│   └── index.ts                # TypeScript types
│
└── config/
    └── site.ts                 # Site metadata config
```

---

## 🌐 النشر على Vercel

```bash
# 1. Push to GitHub
git init && git add . && git commit -m "initial"
git remote add origin https://github.com/YOUR/fuelmasr.git
git push -u origin main

# 2. Import on Vercel
# vercel.com/new → Import Repository → Deploy

# 3. Environment Variables (اختياري)
NEXT_PUBLIC_APP_URL=https://fuelmasr.com
```

---

## 💰 تفعيل Google AdSense

1. فتح `components/ads/AdSlot.tsx`
2. استبدل `ca-pub-XXXXXXXXXXXXXXXX` بـ Publisher ID بتاعك
3. في `app/layout.tsx` — فك التعليق عن سكريبت AdSense
4. الـ ad slots موجودة في:
   - فوق الـ fold في الـ homepage
   - بين الـ sections (InFeedAd)
   - في صفحات السيارات والوقود

---

## 🔧 تحديث الأسعار

افتح `data/fuel-prices.ts` وعدّل الأسعار:

```ts
{ type: '92', price: 15.00, ... }
```

---

## 📈 SEO Features

- ✅ Dynamic metadata per page
- ✅ OpenGraph + Twitter Cards
- ✅ JSON-LD (WebSite, Car, FAQ schemas)
- ✅ Auto sitemap.xml
- ✅ robots.txt
- ✅ Canonical URLs
- ✅ Arabic RTL + lang="ar"
- ✅ Static generation (ISR-ready)
- ✅ Semantic HTML

---

## 🎨 Stack

| Tech | Version |
|------|---------|
| Next.js | 15 App Router |
| TypeScript | 5 |
| TailwindCSS | 3.4 |
| Framer Motion | 11 |
| next-themes | 0.3 |
| Lucide React | 0.408 |

---

Built with ❤️ in Egypt 🇪🇬
