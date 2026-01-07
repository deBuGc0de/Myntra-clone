const cartContainer = document.getElementById("cartContainer");
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {
  cartContainer.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartContainer.innerHTML = "<h3>Bag is empty 🛒</h3>";
    document.getElementById("totalPrice").innerText = "₹0";
    return;
  }

  cart.forEach((item, index) => {
    const price = parseInt(item.price.replace("₹",""));
    total += price;

    cartContainer.innerHTML += `
      <div class="cartItem">
        <img src="${item.img}">
        <div>
          <h4>${item.brand}</h4>
          <p>${item.desc}</p>
          <p>${item.price}</p>
          <button onclick="removeItem(${index})">Remove</button>
        </div>
      </div>
    `;
  });

  document.getElementById("totalPrice").innerText = `₹${total}`;
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

document.getElementById("checkoutBtn").onclick = () => {
  alert("Order Placed Successfully 🎉");
  localStorage.removeItem("cart");
  renderCart();
};

renderCart();
