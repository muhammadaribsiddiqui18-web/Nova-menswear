# Nova Menswear — HTML/CSS/JS Website

Pure HTML + CSS + JS. No framework, no build step. Just open and run.

## 📁 File Structure

```
nova-menswear-html/
├── index.html          ← Homepage
├── shop.html           ← Shop / product listing page
├── css/
│   └── style.css       ← All styles
└── js/
    ├── data.js         ← ⭐ Edit products & WhatsApp number here
    └── main.js         ← All interactivity
```

---

## ⚡ Run Locally

Just double-click `index.html` — it opens in any browser. No server needed.

Or use VS Code Live Server extension for hot reload.

---

## ✏️ Customization

### 1. Set Your WhatsApp Number
Open `js/data.js` and change:
```js
const WHATSAPP_NUMBER = "919876543210";
// Format: 91 + your 10-digit number
```

### 2. Update Store Info
In `js/data.js`:
```js
const STORE_INFO = {
  phone: "+91 98765 43210",
  address: "Your shop address here",
  mapsUrl: "https://maps.google.com/?q=Your+Address",
  timings: "Mon–Sat: 10AM – 9PM | Sun: 11AM – 7PM",
};
```

### 3. Add/Edit Products
In `js/data.js`, edit the `PRODUCTS` array:
```js
{
  id: 9,
  name: "My New Product",
  category: "Shirts",        // Shirts | T-Shirts | Jeans & Pants | Casual Wear
  price: 699,
  original: 999,
  tag: "new",                // new | bestseller | trending | hot
  image: "https://your-image-url.jpg",
  desc: "Short description",
  sizes: ["S","M","L","XL"],
}
```

### 4. Update Google Maps
In `index.html`, find the `<iframe>` inside `#contact` and replace the `src` with your own embed URL from Google Maps → Share → Embed.

---

## 🌐 Deploy (Free Options)

### Option A: Netlify (Easiest — Drag & Drop)
1. Go to [netlify.com](https://netlify.com) → Sign up free
2. Drag the entire `nova-menswear-html` folder onto the Netlify dashboard
3. ✅ Live in 30 seconds at `random-name.netlify.app`
4. Optional: add custom domain like `novamenswear.in`

### Option B: GitHub Pages (Free)
```bash
git init
git add .
git commit -m "Nova Menswear website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/nova-menswear.git
git push -u origin main
```
Then go to GitHub repo → Settings → Pages → Deploy from main branch ✅

### Option C: Vercel
```bash
npm install -g vercel
vercel
```

### Option D: Simply upload to any web hosting (GoDaddy, Hostinger, etc.)
Upload all files via FTP/cPanel File Manager to `public_html/`

---

## 📱 Pages

| Page | File | Description |
|------|------|-------------|
| Homepage | `index.html` | Hero, categories, featured products, about, testimonials, gallery, contact |
| Shop | `shop.html` | Full product grid with search, filter by category, sort |

---

*Built for Nova Menswear, Aurangabad, Maharashtra*
