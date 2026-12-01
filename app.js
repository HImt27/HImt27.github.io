const SUBSCRIPTION_PLANS = [
  { id: "sub-1", name: "1-Scent Discovery Box", vials: 1, price: 12.99, badge: "Starter", desc: "One 8 mL travel atomizer (~120 sprays) per month + $5 full-size credit." },
  { id: "sub-2", name: "2-Scent Duo Box", vials: 2, price: 22.99, badge: "Most Popular", desc: "Two 8 mL atomizers per month + free US shipping & priority drops." },
  { id: "sub-3", name: "3-Scent Wardrobe Box", vials: 3, price: 31.99, badge: "Best Value", desc: "Three 8 mL atomizers per month + 15% off all full-size bottles & candles." }
];

const state = {
  category: "All",
  family: "All",
  search: "",
  selectedPlanId: "sub-2",
  selectedQuizFamily: "Woody",
  cart: [],
  customer: null,
  paymentMethod: "card",
  dbEngine: "IndexedDB"
};

try {
  const savedCart = localStorage.getItem("fv_cart_v1");
  if (savedCart) state.cart = JSON.parse(savedCart);
} catch (_) {
  state.cart = [];
}

function saveCart() {
  try {
    localStorage.setItem("fv_cart_v1", JSON.stringify(state.cart));
  } catch (_) {}
}

function switchView(viewName) {
  const front = document.getElementById("frontPageView");
  const search = document.getElementById("searchPageView");
  if (!front || !search) return;
  const showSearch = viewName === "search";
  front.classList.toggle("hidden", showSearch);
  search.classList.toggle("hidden", !showSearch);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showToast(message) {
  const container = document.getElementById("toastContainer");
  if (!container) return;
  const el = document.createElement("div");
  el.className = "toast-enter bg-[#1C1F26] text-white text-sm px-4 py-3 rounded-xl shadow-lg flex items-center gap-2";
  el.innerHTML = `<span class="inline-block w-2 h-2 rounded-full bg-[#D4A373]"></span><span>${message}</span>`;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

function addToCart(item) {
  const existing = state.cart.find((c) => c.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ ...item, qty: 1 });
  }
  saveCart();
  renderCart();
  showToast(`Added "${item.name}" to your bag`);
}

function updateCartQty(id, delta) {
  const idx = state.cart.findIndex((c) => c.id === id);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }
  saveCart();
  renderCart();
}

function getCartTotals() {
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const hasSubscription = state.cart.some((item) => item.id.startsWith("sub-"));
  const shipping = subtotal === 0 || hasSubscription || subtotal >= 59 ? 0 : 8.95;
  const tax = subtotal * 0.06625; // NJ sales tax
  const total = subtotal + shipping + tax;
  return { subtotal, shipping, tax, total };
}

function renderCart() {
  const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById("cartCountBadge");
  if (badge) {
    badge.textContent = String(count);
    badge.classList.toggle("hidden", count === 0);
  }

  const listEl = document.getElementById("cartItemsList");
  const subtotalEl = document.getElementById("cartSubtotal");
  const checkoutBtn = document.getElementById("checkoutBtn");
  if (!listEl || !subtotalEl || !checkoutBtn) return;

  if (state.cart.length === 0) {
    listEl.innerHTML = `
      <div class="text-center py-12 text-[#5E6472]">
        <p class="font-medium text-[#1C1F26] mb-1">Your bag is empty</p>
        <p class="text-sm">Explore our monthly sample boxes or full-size scented goods.</p>
      </div>`;
    subtotalEl.textContent = "$0.00";
    checkoutBtn.disabled = true;
    checkoutBtn.classList.add("opacity-50", "cursor-not-allowed");
    return;
  }

  const { subtotal } = getCartTotals();
  listEl.innerHTML = state.cart
    .map((item) => `
      <div class="flex items-start justify-between gap-3 py-3 border-b border-[#E5E0D8]">
        <div>
          <p class="font-medium text-sm text-[#1C1F26]">${item.name}</p>
          <p class="text-xs text-[#5E6472]">${item.meta || ""}</p>
          <p class="text-xs font-semibold text-[#8C5E3C] mt-1">$${(item.price * item.qty).toFixed(2)}</p>
        </div>
        <div class="flex items-center gap-2">
          <button type="button" data-cart-dec="${item.id}" class="w-7 h-7 rounded-lg border border-[#E5E0D8] text-sm font-medium hover:bg-[#F8F6F2]">-</button>
          <span class="text-sm w-5 text-center">${item.qty}</span>
          <button type="button" data-cart-inc="${item.id}" class="w-7 h-7 rounded-lg border border-[#E5E0D8] text-sm font-medium hover:bg-[#F8F6F2]">+</button>
        </div>
      </div>`)
    .join("");

  subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  checkoutBtn.disabled = false;
  checkoutBtn.classList.remove("opacity-50", "cursor-not-allowed");
}

async function renderCatalog() {
  const grid = document.getElementById("catalogGrid");
  const countLabel = document.getElementById("catalogCount");
  if (!grid || !countLabel) return;

  const filtered = await FragrantVagrantsDB.searchProducts({
    query: state.search,
    category: state.category,
    family: state.family
  });

  countLabel.textContent = `${filtered.length} product${filtered.length === 1 ? "" : "s"} (from ${state.dbEngine})`;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full bg-white rounded-2xl border border-[#E5E0D8] p-10 text-center">
        <p class="font-semibold text-[#1C1F26] mb-1">No matching scents found in database</p>
        <p class="text-sm text-[#5E6472] mb-4">Try clearing your search or switching category filters.</p>
        <button type="button" id="resetFiltersBtn" class="px-4 py-2 rounded-xl bg-[#1C1F26] text-white text-sm font-medium hover:bg-[#323744]">Reset Filters</button>
      </div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((p) => `
      <article class="card-hover bg-white rounded-2xl border border-[#E5E0D8] p-5 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between gap-2 mb-3">
            <span class="text-xs font-medium px-2.5 py-1 rounded-full bg-[#F8F6F2] text-[#8C5E3C] border border-[#E5E0D8]">${p.category}</span>
            <span class="text-xs text-[#5E6472]">★ ${p.rating.toFixed(1)} (${p.reviewCount})</span>
          </div>
          <h3 class="font-serif-display text-lg font-semibold text-[#1C1F26] mb-1">${p.name}</h3>
          <p class="text-xs text-[#5E6472] mb-3">${p.size} · ${p.family}</p>
          <p class="text-sm text-[#3F4451] leading-relaxed mb-4">${p.description}</p>
          <div class="flex flex-wrap gap-1.5 mb-4">
            ${p.notes.map((n) => `<span class="text-[11px] px-2 py-0.5 rounded-md bg-[#F8F6F2] text-[#5E6472]">${n}</span>`).join("")}
          </div>
        </div>
        <div class="pt-3 border-t border-[#E5E0D8] flex items-center justify-between gap-2">
          <div>
            <span class="text-lg font-bold text-[#1C1F26]">$${p.price}</span>
            ${p.sampleIncluded ? `<span class="block text-[11px] text-[#8C5E3C]">Eligible for $12.99 sample box</span>` : `<span class="block text-[11px] text-[#5E6472]">Full-size exclusive</span>`}
          </div>
          <div class="flex items-center gap-2">
            <button type="button" data-view-product="${p.id}" class="px-3 py-2 rounded-xl border border-[#E5E0D8] text-xs font-medium text-[#1C1F26] hover:bg-[#F8F6F2]">Details</button>
            <button type="button" data-add-product="${p.id}" class="px-3.5 py-2 rounded-xl bg-[#1C1F26] text-white text-xs font-medium hover:bg-[#323744]">Add</button>
          </div>
        </div>
      </article>`)
    .join("");
}

function renderSubscriptionPlans() {
  const container = document.getElementById("subscriptionPlans");
  if (!container) return;

  container.innerHTML = SUBSCRIPTION_PLANS.map((plan) => {
    const active = plan.id === state.selectedPlanId;
    return `
      <button type="button" data-select-plan="${plan.id}" class="text-left rounded-2xl p-5 border transition ${
        active ? "border-[#8C5E3C] bg-[#FDFBF7] ring-2 ring-[#8C5E3C]/20" : "border-[#E5E0D8] bg-white hover:border-[#8C5E3C]/60"
      }">
        <div class="flex items-center justify-between gap-2 mb-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-[#8C5E3C]">${plan.badge}</span>
          <span class="text-xs font-medium px-2 py-0.5 rounded-full ${active ? "bg-[#8C5E3C] text-white" : "bg-[#F8F6F2] text-[#5E6472]"}">${plan.vials} Vial${plan.vials > 1 ? "s" : ""}/mo</span>
        </div>
        <h3 class="font-semibold text-base text-[#1C1F26]">${plan.name}</h3>
        <p class="text-2xl font-bold text-[#1C1F26] my-2">$${plan.price.toFixed(2)}<span class="text-xs font-normal text-[#5E6472]">/mo</span></p>
        <p class="text-xs text-[#5E6472] leading-relaxed">${plan.desc}</p>
      </button>`;
  }).join("");
}

async function renderRecommendations() {
  const container = document.getElementById("quizRecommendations");
  if (!container) return;

  const matches = (await FragrantVagrantsDB.searchProducts({ family: state.selectedQuizFamily })).slice(0, 3);
  const display = matches.length > 0 ? matches : (await FragrantVagrantsDB.searchProducts({})).slice(0, 3);
  container.innerHTML = display
    .map((p) => `
      <div class="bg-white rounded-xl border border-[#E5E0D8] p-4 flex items-center justify-between gap-3">
        <div>
          <p class="text-xs font-medium text-[#8C5E3C]">${p.family} · ${p.category}</p>
          <p class="font-semibold text-sm text-[#1C1F26]">${p.name}</p>
          <p class="text-xs text-[#5E6472]">${p.notes.join(" · ")}</p>
        </div>
        <button type="button" data-add-product="${p.id}" class="shrink-0 px-3 py-1.5 rounded-lg bg-[#1C1F26] text-white text-xs font-medium hover:bg-[#323744]">Add ($${p.price})</button>
      </div>`)
    .join("");
}

async function openProductModal(productId) {
  const p = await FragrantVagrantsDB.getProductById(productId);
  const modal = document.getElementById("productModal");
  const body = document.getElementById("productModalBody");
  if (!p || !modal || !body) return;

  body.innerHTML = `
    <div class="flex items-center justify-between gap-2 mb-2">
      <span class="text-xs font-semibold uppercase tracking-wider text-[#8C5E3C]">${p.category} · ${p.family}</span>
      <span class="text-xs text-[#5E6472]">★ ${p.rating.toFixed(1)} (${p.reviewCount} reviews)</span>
    </div>
    <h3 class="font-serif-display text-2xl font-bold text-[#1C1F26] mb-1">${p.name}</h3>
    <p class="text-sm text-[#5E6472] mb-4">${p.size}</p>
    <p class="text-sm text-[#2C303A] leading-relaxed mb-4">${p.description}</p>
    <div class="mb-5">
      <p class="text-xs font-semibold uppercase tracking-wider text-[#5E6472] mb-2">Key Fragrance Notes</p>
      <div class="flex flex-wrap gap-2">
        ${p.notes.map((n) => `<span class="text-xs px-3 py-1 rounded-full bg-[#F8F6F2] border border-[#E5E0D8] text-[#1C1F26]">${n}</span>`).join("")}
      </div>
    </div>
    <div class="mb-5 border-t border-[#E5E0D8] pt-4">
      <p class="text-xs font-semibold uppercase tracking-wider text-[#5E6472] mb-2">Verified Customer Reviews</p>
      <div class="space-y-2.5">
        ${p.reviews.map((r) => `
          <div class="bg-[#F8F6F2] rounded-xl p-3">
            <p class="text-xs font-semibold text-[#1C1F26]">${r.author} · ${"★".repeat(r.rating)}</p>
            <p class="text-xs text-[#3F4451] mt-1">"${r.text}"</p>
          </div>`).join("")}
      </div>
    </div>
    <div class="flex items-center justify-between pt-3 border-t border-[#E5E0D8]">
      <span class="text-xl font-bold text-[#1C1F26]">$${p.price}</span>
      <button type="button" id="modalAddToCartBtn" class="px-5 py-2.5 rounded-xl bg-[#8C5E3C] text-white text-sm font-medium hover:bg-[#6D472B]">Add Full Size to Bag</button>
    </div>`;

  modal.classList.remove("hidden");
  document.getElementById("modalAddToCartBtn")?.addEventListener("click", () => {
    addToCart({ id: p.id, name: p.name, price: p.price, meta: p.size });
    modal.classList.add("hidden");
  });
}

function toggleCartDrawer(open) {
  document.getElementById("cartDrawer")?.classList.toggle("hidden", !open);
}

function updateAccountBadge() {
  const label = document.getElementById("accountBtnLabel");
  if (!label) return;
  label.textContent = state.customer ? state.customer.fullName.split(" ")[0] : "Account";
}

function openPaymentModal() {
  if (state.cart.length === 0) return;
  toggleCartDrawer(false);
  const { subtotal, shipping, tax, total } = getCartTotals();
  document.getElementById("paySubtotal").textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById("payShipping").textContent = shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`;
  document.getElementById("payTax").textContent = `$${tax.toFixed(2)}`;
  document.getElementById("payTotal").textContent = `$${total.toFixed(2)}`;

  if (state.customer) {
    document.getElementById("payName").value = state.customer.fullName || "";
    document.getElementById("payEmail").value = state.customer.email || "";
    document.getElementById("payAddress").value = state.customer.address || "";
  }
  document.getElementById("paymentModal")?.classList.remove("hidden");
}

async function openDatabaseModal() {
  const modal = document.getElementById("dbModal");
  const body = document.getElementById("dbModalBody");
  if (!modal || !body) return;
  const snap = await FragrantVagrantsDB.getSnapshot();
  body.innerHTML = `
    <div class="flex items-center justify-between bg-[#F8F6F2] rounded-xl p-3 mb-4 text-xs">
      <span class="font-semibold text-[#1C1F26]">Engine: ${snap.engine}</span>
      <span class="text-[#5E6472]">${snap.products.length} Products · ${snap.customers.length} Customers · ${snap.orders.length} Orders</span>
    </div>
    <div class="space-y-4 text-xs">
      <div>
        <p class="font-semibold text-[#1C1F26] mb-1">Customers Table (${snap.customers.length})</p>
        ${snap.customers.length === 0 ? `<p class="text-[#5E6472] italic">No customers saved yet. Use Account or Checkout to add one.</p>` : `
          <div class="border border-[#E5E0D8] rounded-xl overflow-hidden">
            ${snap.customers.map((c) => `<div class="p-2.5 border-b last:border-b-0 border-[#E5E0D8] flex justify-between"><span><strong>${c.fullName}</strong> (${c.email})</span><span class="text-[#8C5E3C]">${c.preferredFamily}</span></div>`).join("")}
          </div>`}
      </div>
      <div>
        <p class="font-semibold text-[#1C1F26] mb-1">Orders &amp; Payments Table (${snap.orders.length})</p>
        ${snap.orders.length === 0 ? `<p class="text-[#5E6472] italic">No completed payments yet. Complete a checkout in your Bag.</p>` : `
          <div class="border border-[#E5E0D8] rounded-xl overflow-hidden">
            ${snap.orders.map((o) => `<div class="p-2.5 border-b last:border-b-0 border-[#E5E0D8] flex justify-between"><span><strong>${o.id}</strong> · ${o.customerEmail} (${o.paymentMethod})</span><span class="font-semibold text-[#1C1F26]">$${o.total.toFixed(2)}</span></div>`).join("")}
          </div>`}
      </div>
    </div>`;
  modal.classList.remove("hidden");
}

async function init() {
  if (document.getElementById("frontPageView") && document.getElementById("searchPageView")) {
    document.querySelectorAll("[data-nav-view]").forEach((link) => {
      link.addEventListener("click", (e) => {
        const targetView = link.getAttribute("data-nav-view");
        if (targetView === "search") {
          e.preventDefault();
          switchView("search");
          const si = document.getElementById("searchInput");
          if (si) si.focus();
        } else if (targetView === "home") {
          switchView("home");
        }
      });
    });
  }
  if (window.lucide) window.lucide.createIcons();

  const dbStatus = await FragrantVagrantsDB.init();
  state.dbEngine = dbStatus.engine;
  state.customer = await FragrantVagrantsDB.getActiveCustomer();
  updateAccountBadge();

  await renderCatalog();
  renderSubscriptionPlans();
  await renderRecommendations();
  renderCart();

  document.getElementById("categoryFilters")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (!btn) return;
    state.category = btn.getAttribute("data-category");
    document.querySelectorAll("[data-category]").forEach((el) => {
      const active = el.getAttribute("data-category") === state.category;
      el.className = active
        ? "px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#1C1F26] text-white"
        : "px-3.5 py-1.5 rounded-full text-xs font-medium bg-white border border-[#E5E0D8] text-[#5E6472] hover:text-[#1C1F26]";
    });
    renderCatalog();
  });

  document.getElementById("familySelect")?.addEventListener("change", (e) => {
    state.family = e.target.value;
    renderCatalog();
  });

  document.getElementById("searchInput")?.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderCatalog();
  });

  document.getElementById("catalogGrid")?.addEventListener("click", async (e) => {
    const viewBtn = e.target.closest("[data-view-product]");
    if (viewBtn) {
      await openProductModal(viewBtn.getAttribute("data-view-product"));
      return;
    }
    const addBtn = e.target.closest("[data-add-product]");
    if (addBtn) {
      const p = await FragrantVagrantsDB.getProductById(addBtn.getAttribute("data-add-product"));
      if (p) addToCart({ id: p.id, name: p.name, price: p.price, meta: p.size });
      return;
    }
    if (e.target.id === "resetFiltersBtn") {
      state.category = "All";
      state.family = "All";
      state.search = "";
      document.getElementById("searchInput").value = "";
      document.getElementById("familySelect").value = "All";
      document.querySelectorAll("[data-category]").forEach((el) => {
        const active = el.getAttribute("data-category") === "All";
        el.className = active
          ? "px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#1C1F26] text-white"
          : "px-3.5 py-1.5 rounded-full text-xs font-medium bg-white border border-[#E5E0D8] text-[#5E6472] hover:text-[#1C1F26]";
      });
      renderCatalog();
    }
  });

  document.getElementById("subscriptionPlans")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-select-plan]");
    if (!btn) return;
    state.selectedPlanId = btn.getAttribute("data-select-plan");
    renderSubscriptionPlans();
  });

  document.getElementById("addSubscriptionBtn")?.addEventListener("click", () => {
    const plan = SUBSCRIPTION_PLANS.find((pl) => pl.id === state.selectedPlanId);
    if (plan) {
      addToCart({
        id: plan.id,
        name: `${plan.name} (Monthly)`,
        price: plan.price,
        meta: `${plan.vials} sample vial${plan.vials > 1 ? "s" : ""} / month`
      });
    }
  });

  document.getElementById("quizFamilySelect")?.addEventListener("change", (e) => {
    state.selectedQuizFamily = e.target.value;
    renderRecommendations();
  });

  document.getElementById("quizRecommendations")?.addEventListener("click", async (e) => {
    const addBtn = e.target.closest("[data-add-product]");
    if (!addBtn) return;
    const p = await FragrantVagrantsDB.getProductById(addBtn.getAttribute("data-add-product"));
    if (p) addToCart({ id: p.id, name: p.name, price: p.price, meta: p.size });
  });

  // Cart & Payment
  document.getElementById("openCartBtn")?.addEventListener("click", () => toggleCartDrawer(true));
  document.getElementById("closeCartBtn")?.addEventListener("click", () => toggleCartDrawer(false));
  document.getElementById("cartBackdrop")?.addEventListener("click", () => toggleCartDrawer(false));

  document.getElementById("cartItemsList")?.addEventListener("click", (e) => {
    const dec = e.target.closest("[data-cart-dec]");
    if (dec) updateCartQty(dec.getAttribute("data-cart-dec"), -1);
    const inc = e.target.closest("[data-cart-inc]");
    if (inc) updateCartQty(inc.getAttribute("data-cart-inc"), 1);
  });

  document.getElementById("checkoutBtn")?.addEventListener("click", openPaymentModal);
  document.getElementById("closePaymentModal")?.addEventListener("click", () => {
    document.getElementById("paymentModal")?.classList.add("hidden");
  });

  document.querySelectorAll("[data-pay-method]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.paymentMethod = btn.getAttribute("data-pay-method");
      document.querySelectorAll("[data-pay-method]").forEach((b) => {
        const active = b.getAttribute("data-pay-method") === state.paymentMethod;
        b.className = active
          ? "flex-1 py-2 rounded-xl text-xs font-semibold bg-[#1C1F26] text-white"
          : "flex-1 py-2 rounded-xl text-xs font-semibold bg-[#F8F6F2] text-[#5E6472] border border-[#E5E0D8]";
      });
      document.getElementById("cardFields")?.classList.toggle("hidden", state.paymentMethod !== "card");
    });
  });

  document.getElementById("paymentForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fullName = document.getElementById("payName").value.trim();
    const email = document.getElementById("payEmail").value.trim();
    const address = document.getElementById("payAddress").value.trim();
    const cardNum = document.getElementById("payCardNumber").value.replace(/\s+/g, "");

    if (state.paymentMethod === "card" && cardNum.length < 12) {
      showToast("Please enter a valid 12–16 digit test card number.");
      return;
    }

    const customer = await FragrantVagrantsDB.saveCustomer({
      fullName,
      email,
      address,
      preferredFamily: state.selectedQuizFamily,
      ageVerified: true
    });
    state.customer = customer;
    updateAccountBadge();

    const { subtotal, tax, total } = getCartTotals();
    const order = await FragrantVagrantsDB.createOrder({
      customerEmail: email,
      customerName: fullName,
      shippingAddress: address,
      paymentMethod: state.paymentMethod === "card" ? `Card •••• ${cardNum.slice(-4)}` : "Shop Pay / Apple Pay",
      subtotal,
      tax,
      total,
      items: [...state.cart]
    });

    state.cart = [];
    saveCart();
    renderCart();
    document.getElementById("paymentModal")?.classList.add("hidden");
    showToast(`Payment approved! Order ${order.id} saved to database.`);
  });

  // Customer Account Modal
  document.getElementById("openAccountBtn")?.addEventListener("click", () => {
    if (state.customer) {
      document.getElementById("accName").value = state.customer.fullName || "";
      document.getElementById("accEmail").value = state.customer.email || "";
      document.getElementById("accAddress").value = state.customer.address || "";
      document.getElementById("accFamily").value = state.customer.preferredFamily || "Woody";
    }
    document.getElementById("accountModal")?.classList.remove("hidden");
  });
  document.getElementById("closeAccountModal")?.addEventListener("click", () => {
    document.getElementById("accountModal")?.classList.add("hidden");
  });
  document.getElementById("accountForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const saved = await FragrantVagrantsDB.saveCustomer({
      fullName: document.getElementById("accName").value.trim(),
      email: document.getElementById("accEmail").value.trim(),
      address: document.getElementById("accAddress").value.trim(),
      preferredFamily: document.getElementById("accFamily").value,
      ageVerified: true
    });
    state.customer = saved;
    state.selectedQuizFamily = saved.preferredFamily;
    document.getElementById("quizFamilySelect").value = saved.preferredFamily;
    updateAccountBadge();
    await renderRecommendations();
    document.getElementById("accountModal")?.classList.add("hidden");
    showToast(`Customer profile for ${saved.fullName} saved to database.`);
  });

  // DB Inspector & Legal & Product Modals
  document.getElementById("openDbBtn")?.addEventListener("click", openDatabaseModal);
  document.getElementById("openDbFooterBtn")?.addEventListener("click", openDatabaseModal);
  document.getElementById("closeDbModal")?.addEventListener("click", () => {
    document.getElementById("dbModal")?.classList.add("hidden");
  });
  document.getElementById("closeProductModal")?.addEventListener("click", () => {
    document.getElementById("productModal")?.classList.add("hidden");
  });
  function selectLegalTab(target) {
    document.querySelectorAll("[data-legal-tab]").forEach((el) => {
      const active = el.getAttribute("data-legal-tab") === target;
      el.className = active
        ? "px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#1C1F26] text-white cursor-pointer"
        : "px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#F8F6F2] text-[#5E6472] hover:text-[#1C1F26] cursor-pointer";
    });
    document.querySelectorAll("[data-legal-panel]").forEach((panel) => {
      const show = panel.getAttribute("data-legal-panel") === target;
      panel.classList.toggle("hidden", !show);
      panel.style.display = show ? "block" : "none";
    });
  }

  document.getElementById("openLegalModal")?.addEventListener("click", () => {
    selectLegalTab("tos");
    document.getElementById("legalModal")?.classList.remove("hidden");
  });
  document.getElementById("closeLegalModal")?.addEventListener("click", () => {
    document.getElementById("legalModal")?.classList.add("hidden");
  });
  document.querySelectorAll("[data-legal-tab]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      selectLegalTab(btn.getAttribute("data-legal-tab"));
    });
  });

  document.getElementById("newsletterForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("newsletterEmail");
    if (input && input.value.trim()) {
      showToast(`Subscribed ${input.value.trim()} to scent drops & promos!`);
      input.value = "";
    }
  });
}

if (document.readyState === "loading") {
  window.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
