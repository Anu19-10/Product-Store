// Expanded product data
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "electronics",
    price: 199,
    rating: 4.5,
    image: "https://www.leafstudios.in/cdn/shop/files/1_a43c5e0b-3a47-497d-acec-b4764259b10e_1024x1024.png?v=1750486829",
  },
  {
    id: 2,
    name: "Men's T-Shirt",
    category: "clothing",
    price: 29,
    rating: 4.0,
    image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSQ9kTEVzusBS2k3JrtKTe9HFuean7fHgFma1Z1YUmOCLn4rXkbp6B1655I57erzgMJ6REQHyjSGEMU0zHY7adUgKsq93zYVEZ_cYuHZK0ZAYBhW76H8YavHdQfVTUyGV4z0Z8r1PRE&usqp=CAc",
  },
  {
    id: 3,
    name: "Laptop",
    category: "electronics",
    price: 899,
    rating: 4.8,
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSraKusMnq1s9fok5XWyFa9vCxgdZQJohYhj_MtjH5oxcw5XbU1pT6Nq1hN4ZB086IauKIO87j8JkjhxWgztu7Bk52waN__G4FmytAicDL03K1ikoCFMM6phw&usqp=CAc",
  },
  {
    id: 4,
    name: "Novel Book",
    category: "books",
    price: 15,
    rating: 3.9,
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcR51a8vZGFz__7XBADJDmLh-I8VYqJ1_lcKwzzuxMl6LrUkYwLizl7c_QkdOs-mQTp1zEXr4DOCoqskzqvRRW40dzwVze2cI8AcU550og4zaOcpdSNlTyeAqKKQRBl5zGZbpIG2QmY&usqp=CAc",
  },
  {
    id: 5,
    name: "Women's Jacket",
    category: "clothing",
    price: 120,
    rating: 4.3,
    image: "https://littleboxindia.com/cdn/shop/files/Contrast_Collar_Solid_Drawstring_Knotted_Pocket_Oversized_Jacket_In_Apricot_720x.jpg?v=1743067093",
  },
  {
    id: 6,
    name: "E-reader",
    category: "electronics",
    price: 99,
    rating: 4.1,
    image: "https://pyxis.nymag.com/v1/imgs/eb8/4f7/4ba3b6f8b904e75b28d1109b0ced37fee4.jpg",
  },
 
  {
    id: 7,
    name: "Smartwatch Series 5",
    category: "electronics",
    price: 299,
    rating: 4.4,
    image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQLEJxHDjcMA6oZgWfp2tYS0vwS34-TlWw2Km_t-jc0RhBRSxxi54dFMFkKYKcAhzYoJp1X8Xh6CoggLOtf6po-Lh3jtunEa7c9lUWP1ySrifG9kju5-Cm_iZiH1ZEn2W1vUPmEEl8cEQ&usqp=CAc",
  },
  {
    id: 8,
    name: "Bluetooth Speaker",
    category: "electronics",
    price: 85,
    rating: 4.2,
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTLwDMl45htgGLKqRBpya6hlIPNlhgi1fbJ1EabN5hePlwZqZWhXfnEQOtCIMSzm7Ssn8MMpUspUQxYjDMoPaKZVKdDZea3UkZKOfNb9iyfkFjx2HNOwspTeOjl4vMxtehKPJq3CWrdkUg&usqp=CAc",
  },
  {
    id: 9,
    name: "Running Shoes",
    category: "clothing",
    price: 75,
    rating: 4.5,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjaWIn6gF7zEpvm9SnnncuoqCGetDLXjjaBg&s",
  },
  {
    id: 10,
    name: "Baseball Cap",
    category: "clothing",
    price: 20,
    rating: 3.8,
    image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSSxoHkuDqkBloGdL1bndt3fwb6QAwUSy6J8AfGK05472oJL3w7aIssvXT6zG-8GUY3I_v8UKDvM2kseAD1utFAk5uibfu_WHFAQPuo6INViozKNkEh6YLvEp4lfVmwtN42ms7t-w&usqp=CAc",
  },
  
 
  {
    id: 11,
    name: "Fitness Tracker",
    category: "electronics",
    price: 110,
    rating: 4.0,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBn1jpHmOaHIda8q26uU9OEDNw-1FIefAhlA&s",
  },
  {
    id: 12,
    name: "Leather Wallet",
    category: "clothing",
    price: 45,
    rating: 4.6,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvGAcIN9H__LGAMvnAAKJEnFzz4k_fvPgb0A&s",
  },
];

// DOM Elements
const productList = document.getElementById("product-list");
const categoryFilter = document.getElementById("category-filter");
const priceFilter = document.getElementById("price-filter");
const priceValue = document.getElementById("price-value");
const sortSelect = document.getElementById("sort-select");

// Update price label dynamically
priceFilter.addEventListener("input", () => {
  priceValue.textContent = `$${priceFilter.value}`;
  renderProducts();
});

// Event listeners for filters and sorting
categoryFilter.addEventListener("change", renderProducts);
sortSelect.addEventListener("change", renderProducts);

// Helper function to render star rating with half stars
function renderRating(rating) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5 ? "½" : "";
  return "★".repeat(fullStars) + halfStar;
}

// Render products based on filters and sorting
function renderProducts() {
  let filteredProducts = products;

  // Filter by category
  const selectedCategory = categoryFilter.value;
  if (selectedCategory !== "all") {
    filteredProducts = filteredProducts.filter(
      (p) => p.category === selectedCategory
    );
  }

  // Filter by price
  const maxPrice = Number(priceFilter.value);
  filteredProducts = filteredProducts.filter((p) => p.price <= maxPrice);

  // Sort by rating
  const sortOrder = sortSelect.value;
  if (sortOrder === "high-to-low") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  } else if (sortOrder === "low-to-high") {
    filteredProducts.sort((a, b) => a.rating - b.rating);
  }

  // Clear previous products
  productList.innerHTML = "";

  if (filteredProducts.length === 0) {
    productList.innerHTML = "<p>No products found.</p>";
    return;
  }

  // Create product cards
  filteredProducts.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image" />
        <div class="product-name">${product.name}</div>
        <div class="product-category">${product.category}</div>
        <div class="product-price">$${product.price}</div>
        <div class="product-rating">${renderRating(product.rating)}</div>
    `;

    productList.appendChild(card);
  });
}

// Initial render
renderProducts();
