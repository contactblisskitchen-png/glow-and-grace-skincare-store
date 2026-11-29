const cart = [];
const cartCount = document.getElementById("cartCount");
const drawerCount = document.getElementById("drawerCount");
const cartItems = document.getElementById("cartItems");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const toast = document.getElementById("toast");

function money(value) {
  return "Rs. " + value.toLocaleString("en-PK");
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}
function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  cartCount.textContent = count;
  drawerCount.textContent = `(${count})`;
  cartSubtotal.textContent = money(total);
  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">Your bag is waiting for something lovely.</p>';
    return;
  }
  cartItems.innerHTML = cart.map((item, index) => `
    <div class="cart-row">
      <div><strong>${item.name}</strong><small>${money(item.price)} × ${item.qty}</small></div>
      <div style="text-align:right"><strong>${money(item.price * item.qty)}</strong><br><button class="remove-item" data-remove="${index}">Remove</button></div>
    </div>`).join("");
}
function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  overlay.classList.add("show");
}
function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  overlay.classList.remove("show");
}
document.querySelectorAll(".quick-add").forEach(button => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;
    const price = Number(button.dataset.price);
    const existing = cart.find(item => item.name === name);
    if (existing) existing.qty++;
    else cart.push({ name, price, qty: 1 });
    renderCart();
    showToast(`${name} added to your bag`);
  });
});
cartItems.addEventListener("click", event => {
  const remove = event.target.closest("[data-remove]");
  if (!remove) return;
  cart.splice(Number(remove.dataset.remove), 1);
  renderCart();
});
document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.addEventListener("keydown", event => { if (event.key === "Escape") closeCart(); });

document.querySelectorAll(".filter-pill").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter-pill.active")?.classList.remove("active");
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".product-card").forEach(card => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

const searchPanel = document.getElementById("searchPanel");
document.getElementById("searchToggle").addEventListener("click", () => {
  searchPanel.classList.toggle("open");
  if (searchPanel.classList.contains("open")) document.getElementById("searchInput").focus();
});
document.getElementById("closeSearch").addEventListener("click", () => searchPanel.classList.remove("open"));
document.getElementById("searchInput").addEventListener("input", event => {
  const query = event.target.value.trim().toLowerCase();
  document.querySelectorAll(".product-card").forEach(card => {
    card.hidden = !card.textContent.toLowerCase().includes(query);
  });
  document.querySelectorAll(".filter-pill").forEach(pill => pill.classList.remove("active"));
  if (!query) document.querySelector('[data-filter="all"]').classList.add("active");
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

document.getElementById("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();
  const email = document.getElementById("emailInput").value.trim();
  if (!email) return;
  document.getElementById("newsletterMessage").textContent = "You're on the list — thanks for being here!";
  event.target.reset();
});
document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!cart.length) showToast("Your bag is empty just now");
  else showToast("Demo store: connect a checkout/payment service to accept orders");
});
renderCart();
