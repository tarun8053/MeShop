let currUser = localStorage.getItem("currUser");
const itemsContainer = document.getElementById("itemsContainer");
const men = document.getElementById("men");
const womens = document.getElementById("womens");
const jewellery = document.getElementById("jewellery");
const electronics = document.getElementById("electronics");
const all = document.getElementById("all");
const searchInput = document.getElementById("searchInput");

let products = [];
currUser = JSON.parse(currUser);


if (!currUser) window.location.href = "/login.html";

const colors = ["red", "green", "blue", "black"];
const sizes = ["xs", "sm", "md", "xl", "lg"];

loadProducts();

async function loadProducts() {
  let stored = JSON.parse(localStorage.getItem("products"));

  if (!stored) {
    const api = await fetch("https://fakestoreapi.com/products").then(r => r.json());
    stored = api.map(i => ({
      ...i,
      colors: colors.slice(0, Math.floor(Math.random() * 4) + 1),
      sizes: sizes.slice(0, Math.floor(Math.random() * 5) + 1),
    }));
    localStorage.setItem("products", JSON.stringify(stored));
  }

  products = stored;
  displayProducts(products);
}

const filters = document.querySelectorAll(".filter");
filters.forEach(f => f.addEventListener("click", () => {
  filters.forEach(x => x.classList.remove("active"));
  f.classList.add("active");
}));

all.addEventListener("click", () => displayProducts(products));
men.addEventListener("click", () => displayProducts(products.filter(i => i.category === "men's clothing")));
womens.addEventListener("click", () => displayProducts(products.filter(i => i.category === "women's clothing")));
jewellery.addEventListener("click", () => displayProducts(products.filter(i => i.category === "jewelery")));
electronics.addEventListener("click", () => displayProducts(products.filter(i => i.category === "electronics")));

searchInput.addEventListener("input", () => {
  const t = searchInput.value.toLowerCase();
  displayProducts(products.filter(i => i.title.toLowerCase().includes(t)));
});

const colorFilters = ["red","blue","green","black","white"].map(i => document.getElementById(i));
const sizeFilters = ["s","m","l","xl"].map(i => document.getElementById(i));
const ratingRange = document.getElementById("range");
const priceFilters = ["0-25","25-50","50-100","100on"].map(i => document.getElementById(i));

function applyFilters() {
  let f = [...products];

  const c = colorFilters.filter(x => x.checked).map(x => x.id);
  if (c.length) f = f.filter(i => i.colors.some(x => c.includes(x)));

  const s = sizeFilters.filter(x => x.checked).map(x => x.id);
  if (s.length) f = f.filter(i => i.sizes.some(x => s.includes(x)));

  const r = Number(ratingRange.value);
  if (r > 0) f = f.filter(i => i.rating.rate >= r);

  const p = priceFilters.filter(x => x.checked).map(x => x.id);
  if (p.length) {
    f = f.filter(i => {
      const pr = i.price;
      return (
        (p.includes("0-25") && pr <= 25) ||
        (p.includes("25-50") && pr > 25 && pr <= 50) ||
        (p.includes("50-100") && pr > 50 && pr <= 100) ||
        (p.includes("100on") && pr > 100)
      );
    });
  }

  displayProducts(f);
}

colorFilters.forEach(i => i.addEventListener("change", applyFilters));
sizeFilters.forEach(i => i.addEventListener("change", applyFilters));
ratingRange.addEventListener("input", applyFilters);
priceFilters.forEach(i => i.addEventListener("change", applyFilters));

function addToCart(item) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const exist = cart.find(p => p.id === item.id);
  if (exist) exist.quantity++;
  else cart.push({ id:item.id, title:item.title, price:item.price, image:item.image, quantity:1 });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to Cart");
}

function displayProducts(list) {
  itemsContainer.innerHTML = "";
  list.forEach(item => {
    const card = document.createElement("div");
    card.classList.add("item");

    card.innerHTML = `
      <img src="${item.image}" />
      <div class="info">
        <div class="row">
          <div class="price">$${item.price}</div>
          <div class="sized">${item.sizes.join(", ")}</div>
        </div>
        <div class="colors">
          Colors:
          <div class="row">
            ${item.colors.map(c => `<div class="circle" style="background:${c}"></div>`).join("")}
          </div>
        </div>
        <div class="row">Rating: ${item.rating.rate}</div>
      </div>
      <button class="addBtn">Add to Cart</button>
    `;

    const btn = card.querySelector(".addBtn");
    btn.addEventListener("click", () => addToCart(item));

    itemsContainer.appendChild(card);
  });
}
