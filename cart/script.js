const cartContainer = document.getElementById("cartContainer");
const totalItems = document.getElementById("totalItems");
const totalPrice = document.getElementById("totalPrice");
const checkoutBtn = document.getElementById("checkoutBtn");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

displayCart();

function displayCart() {
  cartContainer.innerHTML = "";
  let total = 0;
  let count = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;
    count += item.quantity;

    const div = document.createElement("div");
    div.classList.add("cart-item");

    div.innerHTML = `
      <img src="${item.image}" />
      <div>
        <h3>${item.title}</h3>
        <p>Price: ₹${item.price}</p>
        <p>Qty: ${item.quantity}</p>
        <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
      </div>
    `;

    cartContainer.appendChild(div);
  });

  totalItems.textContent = count;
  totalPrice.textContent = total.toFixed(2);
}

function removeItem(i) {
  cart.splice(i, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) return alert("Your cart is empty!");

  const amount = Number(totalPrice.textContent) * 100; // convert to paise

  const options = {
     key: "rzp_test_PV1oQ0oMtgXOsq",
    amount: amount,
    currency: "INR",
    name: "MeShop Checkout",
    description: "Payment for your order",
    image: "https://yourlogo.png",
    handler: function () {
      alert("Payment Successful!");
      localStorage.removeItem("cart");
      window.location.href = "/shop/index.html";

    },
    theme: { color: "#000000" }
  };

  const rzp = new Razorpay(options);
  rzp.open();
});
