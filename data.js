// ============================================================
// NOVA MENSWEAR — PRODUCT DATA
// Edit this file to add, remove, or update products
// ============================================================

const WHATSAPP_NUMBER = "919876543210"; // 91 + your 10-digit number

const STORE_INFO = {
  name: "Nova Menswear",
  phone: "+91 98765 43210",
  address: "Shop No. 12, Nirala Bazar, Aurangabad, Maharashtra 431001",
  mapsUrl: "https://maps.google.com/?q=Nirala+Bazar+Aurangabad+Maharashtra",
  instagram: "https://instagram.com/novamenswear",
  timings: "Mon–Sat: 10AM – 9PM &nbsp;|&nbsp; Sun: 11AM – 7PM",
};

const PRODUCTS = [
  {
    id: 1,
    name: "Urban Oversized Tee",
    category: "T-Shirts",
    price: 549,
    original: 799,
    tag: "bestseller",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
    desc: "Premium cotton oversized tee with dropped shoulders. Perfect for streetwear layering.",
    sizes: ["S","M","L","XL","XXL"],
  },
  {
    id: 2,
    name: "Slim Fit Oxford Shirt",
    category: "Shirts",
    price: 899,
    original: 1299,
    tag: "new",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80",
    desc: "Classic Oxford weave shirt with modern slim fit. Office to evening, effortlessly.",
    sizes: ["S","M","L","XL"],
  },
  {
    id: 3,
    name: "Cargo Jogger Pants",
    category: "Jeans & Pants",
    price: 1199,
    original: 1699,
    tag: "trending",
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80",
    desc: "Multi-pocket cargo joggers with tapered fit. The ultimate utility streetwear piece.",
    sizes: ["28","30","32","34","36"],
  },
  {
    id: 4,
    name: "Washed Denim Jacket",
    category: "Casual Wear",
    price: 1599,
    original: 2199,
    tag: "new",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80",
    desc: "Vintage washed denim jacket with custom distressing. Instant style upgrade.",
    sizes: ["S","M","L","XL"],
  },
  {
    id: 5,
    name: "Slim Stretch Jeans",
    category: "Jeans & Pants",
    price: 999,
    original: 1499,
    tag: "bestseller",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80",
    desc: "4-way stretch slim jeans. Looks sharp, feels like joggers all day.",
    sizes: ["28","30","32","34","36"],
  },
  {
    id: 6,
    name: "Printed Graphic Tee",
    category: "T-Shirts",
    price: 449,
    original: 699,
    tag: "trending",
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600&q=80",
    desc: "Bold graphic print tee inspired by street art. Express yourself loud.",
    sizes: ["S","M","L","XL","XXL"],
  },
  {
    id: 7,
    name: "Linen Summer Shirt",
    category: "Shirts",
    price: 799,
    original: 1199,
    tag: "new",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80",
    desc: "Breathable linen shirt perfect for Aurangabad summers. Light, breezy, stylish.",
    sizes: ["S","M","L","XL"],
  },
  {
    id: 8,
    name: "Tracksuit Co-ord Set",
    category: "Casual Wear",
    price: 1799,
    original: 2499,
    tag: "hot",
    image: "https://images.unsplash.com/photo-1556906781-9a412961a28e?w=600&q=80",
    desc: "Matching jacket + jogger co-ord set. Street-ready for the confident man.",
    sizes: ["S","M","L","XL"],
  },
];

function waLink(productName) {
  const msg = productName
    ? `Hi, I want to order *${productName}* from Nova Menswear. Please share more details. 🙏`
    : "Hi! I'd like to know more about Nova Menswear collections.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}
