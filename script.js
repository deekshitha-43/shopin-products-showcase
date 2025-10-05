const products = [
  { id: 1, name: "Smartphone", price: 499, description: "Latest Android smartphone", img: "images/mobiles.jpg" },
  { id: 2, name: "Headphones", price: 99, description: "Noise-cancelling headphones", img: "images/Headphones.jpg" },
  { id: 3, name: "Laptop", price: 899, description: "Powerful laptop for work", img: "images/Laptop.jpg" },
  { id: 4, name: "Watch", price: 259, description: "Stylish smartwatch", img: "images/Watches.jpg" },
  { id: 5, name: "Camera", price: 899, description: "DSLR camera", img: "images/camera.jpg" },
  { id: 6, name: "iPhone", price: 999, description: "Experience innovation and power", img: "images/Iphone.jpg" },
  { id: 7, name: "Bag", price: 399, description: "Stylish backpack", img: "images/Bag.jpg" },
  { id: 8, name: "Shoes", price: 129, description: "Comfortable running shoes", img: "images/Shoes.jpg" },
  { id: 9, name: "Sunglasses", price: 59, description: "Comfortable styling", img: "images/Sunglasses.jpg" },
  { id: 10, name: "Books", price: 55, description: "Discover stories and knowledge", img: "images/Books.jpg" },
  { id: 11, name: "Skateboard", price: 699, description: "Ride smoothly and show off skills", img: "images/Skateboard.jpg" },
  { id: 12, name: "Charger", price: 120, description: "Fast charging USB-C charger", img: "images/Charger.jpg" }
];

const productList = document.getElementById("product-list");

products.forEach(product => {
  const card = document.createElement("div");
  card.classList.add("product-card");
  card.innerHTML = `
    <img src="${product.img}" alt="${product.name}">
    <h3>${product.name}</h3>
    <p class="description">${product.description}</p>
    <p>$${product.price}</p>
    <button onclick="addToCart(${product.id})">Add to Cart</button>
  `;
  productList.appendChild(card);
});


function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const product = products.find(p => p.id === id);
  const existing = cart.find(p => p.id === id);
  if (existing) {
    existing.quantity = (existing.quantity || 1) + 1;
  } else {
    cart.push({...product, quantity: 1});
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
 // alert(`${product.name} added to cart!`);
}

function addReview(id) {
  const input = document.getElementById(`review-${id}`);
  const reviewText = input.value.trim();
  if (!reviewText) return;
  let reviews = JSON.parse(localStorage.getItem(`reviews-${id}`)) || [];
  reviews.push(reviewText);
  localStorage.setItem(`reviews-${id}`, JSON.stringify(reviews));
  input.value = "";
  renderReviews(id);
}

function renderReviews(id) {
  const reviewsList = document.getElementById(`reviews-${id}`);
  const reviews = JSON.parse(localStorage.getItem(`reviews-${id}`)) || [];
  reviewsList.innerHTML = "";
  reviews.forEach(r => {
    const li = document.createElement("li");
    li.innerText = r;
    reviewsList.appendChild(li);
  });
}

// Render all reviews on load
products.forEach(p => renderReviews(p.id));
