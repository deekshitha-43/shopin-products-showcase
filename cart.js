function loadCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * (item.quantity || 1);

    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} - $${item.price} x ${item.quantity || 1} 
      <button onclick="removeFromCart(${index})">Remove</button>
    `;
    cartItems.appendChild(li);
  });

  cartTotal.innerText = total;
  updateCartCount();
}

function removeFromCart(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

function clearCart() {
  localStorage.removeItem("cart");
  loadCart();
}

function checkout() {
  alert("Checkout successful!");
  //clearCart();
}

// Run on page load
window.addEventListener("DOMContentLoaded", loadCart);
// Function to add a review
function addReview(productId) {
  const input = document.getElementById(`review-${productId}`);
  const reviewText = input.value.trim();

  if (reviewText === "") {
    alert("Please enter a review before submitting.");
    return;
  }

  // Create new list item
  const reviewList = document.getElementById(`reviews-${productId}`);
  const li = document.createElement("li");
  li.textContent = reviewText;

  // Add remove button for each review
  const removeBtn = document.createElement("button");
  removeBtn.textContent = "❌";
  removeBtn.style.marginLeft = "10px";
  removeBtn.style.background = "red";
  removeBtn.style.color = "white";
  removeBtn.style.border = "none";
  removeBtn.style.borderRadius = "4px";
  removeBtn.style.cursor = "pointer";

  removeBtn.onclick = function () {
    reviewList.removeChild(li);
  };

  li.appendChild(removeBtn);
  reviewList.appendChild(li);

  // Clear input
  input.value = "";
}

