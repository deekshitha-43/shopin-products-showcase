function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartSpans = document.querySelectorAll("#cart-count");
  cartSpans.forEach(span => span.innerText = cart.length);
}

window.addEventListener("DOMContentLoaded", updateCartCount);
