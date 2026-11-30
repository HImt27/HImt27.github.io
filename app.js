const PRODUCTS = [
  {
    id: "fv-01",
    name: "Amber Santal Reserve",
    category: "Perfumes",
    family: "Woody",
    price: 48,
    sampleIncluded: true,
    size: "50 mL Eau de Parfum",
    rating: 4.9,
    reviewCount: 142,
    notes: ["Australian Sandalwood", "Warm Amber", "Cardamom"],
    description: "A warm, unisex skin-scent balancing creamy sandalwood with spiced cardamom and golden amber.",
    reviews: [
      { author: "Maya R.", rating: 5, text: "Got this in my first sample box and immediately ordered the full bottle." },
      { author: "Jordan T.", rating: 5, text: "Smells like a $200 designer scent for under $50." }
    ]
  },
  {
    id: "fv-02",
    name: "Bergamot Coast",
    category: "Colognes",
    family: "Citrus",
    price: 44,
    sampleIncluded: true,
    size: "50 mL Cologne",
    rating: 4.8,
    reviewCount: 98,
    notes: ["Calabrian Bergamot", "Sea Salt", "White Cedar"],
    description: "Crisp coastal citrus layered over mineral sea salt and clean white cedarwood for everyday wear.",
    reviews: [
      { author: "Devon K.", rating: 5, text: "Fresh without being overpowering. Great for class and work." }
    ]
  },
  {
    id: "fv-03",
    name: "Velvet Fig & Moss",
    category: "Perfumes",
    family: "Floral",
    price: 52,
    sampleIncluded: true,
    size: "50 mL Eau de Parfum",
    rating: 4.7,
    reviewCount: 84,
    notes: ["Black Fig", "Iris Petal", "Oakmoss"],
    description: "Lush Mediterranean fig softened by powdery iris and earthy oakmoss.",
    reviews: [
      { author: "Elena S.", rating: 5, text: "Unique, cozy, and lasts all day on my jacket." }
    ]
  },
  {
    id: "fv-04",
    name: "Smoked Vanilla & Cedar",
    category: "Scented Candles",
    family: "Gourmand",
    price: 26,
    sampleIncluded: false,
    size: "8 oz Soy-Coconut Wax",
    rating: 4.9,
    reviewCount: 115,
    notes: ["Madagascar Vanilla", "Charred Cedar", "Tonka Bean"],
    description: "Hand-poured soy-coconut blend candle with a 50-hour clean burn and warm woody-vanilla throw.",
    reviews: [
      { author: "Chris M.", rating: 5, text: "Fills my entire apartment in 15 minutes." }
    ]
  },
  {
    id: "fv-05",
    name: "Eucalyptus & Vetiver",
    category: "Deodorants",
    family: "Fresh",
    price: 16,
    sampleIncluded: false,
    size: "2.6 oz Aluminum-Free Stick",
    rating: 4.6,
    reviewCount: 67,
    notes: ["Crushed Eucalyptus", "Haitian Vetiver", "Sage"],
    description: "Baking-soda-free botanical deodorant that neutralizes odor with crisp herbal freshness.",
    reviews: [
      { author: "Samira P.", rating: 5, text: "Zero irritation and pairs cleanly with my cologne." }
    ]
  },
  {
    id: "fv-06",
    name: "Golden Neroli Elixir",
    category: "Body Oils",
    family: "Citrus",
    price: 32,
    sampleIncluded: true,
    size: "100 mL Dry Body Oil",
    rating: 4.8,
    reviewCount: 73,
    notes: ["Orange Blossom", "Sweet Almond", "White Musk"],
    description: "Fast-absorbing dry body oil that locks in moisture and leaves a subtle citrus-musk glow.",
    reviews: [
      { author: "Nadia L.", rating: 5, text: "Layers under Amber Santal like a dream." }
    ]
  },
  {
    id: "fv-07",
    name: "Oat & Honey Cashmere",
    category: "Lotions",
    family: "Gourmand",
    price: 24,
    sampleIncluded: false,
    size: "250 mL Hydrating Lotion",
    rating: 4.7,
    reviewCount: 59,
    notes: ["Colloidal Oat", "Wild Honey", "Cashmere Wood"],
    description: "Rich daily body lotion formulated with shea butter and comforting warm honey notes.",
    reviews: [
      { author: "Taylor B.", rating: 5, text: "Super moisturizing and not greasy at all." }
    ]
  },
  {
    id: "fv-08",
    name: "Rosemary & Hinoki",
    category: "Shampoos",
    family: "Woody",
    price: 22,
    sampleIncluded: false,
    size: "300 mL Sulfate-Free",
    rating: 4.8,
    reviewCount: 64,
    notes: ["Wild Rosemary", "Japanese Hinoki", "Peppermint"],
    description: "Clarifying, sulfate-free daily shampoo that leaves hair light and subtly scented with hinoki wood.",
    reviews: [
      { author: "Alex V.", rating: 5, text: "Smells like a luxury spa every morning." }
    ]
  }
];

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
  selectedQuizOccasion: "Everyday",
  cart: [],
  activeProductId: null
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

function showToast(message) {
  const container = document.getElementById("toastContainer");
  if (!container) return;
  const el = document.createElement("div");
  el.className = "toast-enter bg-[#1C1F26] text-white text-sm px-4 py-3 rounded-xl shadow-lg flex items-center gap-2";
  el.innerHTML = `<span class="inline-block w-2 h-2 rounded-full bg-[#D4A373]"></span><span>${message}</span>`;
  container.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 3000);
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

  let subtotal = 0;
  listEl.innerHTML = state.cart
    .map((item) => {
      subtotal += item.price * item.qty;
      return `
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
        </div>`;
    })
    .join("");

  subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  checkoutBtn.disabled = false;
  checkoutBtn.classList.remove("opacity-50", "cursor-not-allowed");
}

function renderCatalog() {
  const grid = document.getElementById("catalogGrid");
  const countLabel = document.getElementById("catalogCount");
  if (!grid || !countLabel) return;

  const q = state.search.trim().toLowerCase();
  const filtered = PRODUCTS.filter((p) => {
    const matchCat = state.category === "All" || p.category === state.category;
    const matchFam = state.family === "All" || p.family === state.family;
    const matchQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.family.toLowerCase().includes(q) ||
      p.notes.some((n) => n.toLowerCase().includes(q));
    return matchCat && matchFam && matchQuery;
  });

  countLabel.textContent = `${filtered.length} product${filtered.length === 1 ? "" : "s"}`;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full bg-white rounded-2xl border border-[#E5E0D8] p-10 text-center">
        <p class="font-semibold text-[#1C1F26] mb-1">No matching scents found</p>
        <p class="text-sm text-[#5E6472] mb-4">Try clearing your search or switching category filters.</p>
        <button type="button" id="resetFiltersBtn" class="px-4 py-2 rounded-xl bg-[#1C1F26] text-white text-sm font-medium hover:bg-[#323744]">Reset Filters</button>
      </div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (p) => `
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
      </article>`
    )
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

function renderRecommendations() {
  const container = document.getElementById("quizRecommendations");
  if (!container) return;

  const matches = PRODUCTS.filter((p) => p.family === state.selectedQuizFamily || p.sampleIncluded).slice(0, 3);
  container.innerHTML = matches
    .map(
      (p) => `
      <div class="bg-white rounded-xl border border-[#E5E0D8] p-4 flex items-center justify-between gap-3">
        <div>
          <p class="text-xs font-medium text-[#8C5E3C]">${p.family} · ${p.category}</p>
          <p class="font-semibold text-sm text-[#1C1F26]">${p.name}</p>
          <p class="text-xs text-[#5E6472]">${p.notes.join(" · ")}</p>
        </div>
        <button type="button" data-add-product="${p.id}" class="shrink-0 px-3 py-1.5 rounded-lg bg-[#1C1F26] text-white text-xs font-medium hover:bg-[#323744]">Add ($${p.price})</button>
      </div>`
    )
    .join("");
}

function openProductModal(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  const modal = document.getElementById("productModal");
  const body = document.getElementById("productModalBody");
  if (!p || !modal || !body) return;

  state.activeProductId = productId;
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
        ${p.reviews
          .map(
            (r) => `
          <div class="bg-[#F8F6F2] rounded-xl p-3">
            <p class="text-xs font-semibold text-[#1C1F26]">${r.author} · ${"★".repeat(r.rating)}</p>
            <p class="text-xs text-[#3F4451] mt-1">"${r.text}"</p>
          </div>`
          )
          .join("")}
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
  const drawer = document.getElementById("cartDrawer");
  if (!drawer) return;
  drawer.classList.toggle("hidden", !open);
}

function init() {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  renderCatalog();
  renderSubscriptionPlans();
  renderRecommendations();
  renderCart();

  // Category filter buttons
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

  // Family filter
  document.getElementById("familySelect")?.addEventListener("change", (e) => {
    state.family = e.target.value;
    renderCatalog();
  });

  // Search input
  document.getElementById("searchInput")?.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderCatalog();
  });

  // Catalog grid delegation
  document.getElementById("catalogGrid")?.addEventListener("click", (e) => {
    const viewBtn = e.target.closest("[data-view-product]");
    if (viewBtn) {
      openProductModal(viewBtn.getAttribute("data-view-product"));
      return;
    }
    const addBtn = e.target.closest("[data-add-product]");
    if (addBtn) {
      const p = PRODUCTS.find((item) => item.id === addBtn.getAttribute("data-add-product"));
      if (p) addToCart({ id: p.id, name: p.name, price: p.price, meta: p.size });
      return;
    }
    if (e.target.id === "resetFiltersBtn") {
      state.category = "All";
      state.family = "All";
      state.search = "";
      const searchInput = document.getElementById("searchInput");
      const familySelect = document.getElementById("familySelect");
      if (searchInput) searchInput.value = "";
      if (familySelect) familySelect.value = "All";
      document.querySelectorAll("[data-category]").forEach((el) => {
        const active = el.getAttribute("data-category") === "All";
        el.className = active
          ? "px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#1C1F26] text-white"
          : "px-3.5 py-1.5 rounded-full text-xs font-medium bg-white border border-[#E5E0D8] text-[#5E6472] hover:text-[#1C1F26]";
      });
      renderCatalog();
    }
  });

  // Subscription plan selection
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

  // Quiz selectors
  document.getElementById("quizFamilySelect")?.addEventListener("change", (e) => {
    state.selectedQuizFamily = e.target.value;
    renderRecommendations();
  });

  document.getElementById("quizRecommendations")?.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-product]");
    if (!addBtn) return;
    const p = PRODUCTS.find((item) => item.id === addBtn.getAttribute("data-add-product"));
    if (p) addToCart({ id: p.id, name: p.name, price: p.price, meta: p.size });
  });

  // Cart drawer & actions
  document.getElementById("openCartBtn")?.addEventListener("click", () => toggleCartDrawer(true));
  document.getElementById("closeCartBtn")?.addEventListener("click", () => toggleCartDrawer(false));
  document.getElementById("cartBackdrop")?.addEventListener("click", () => toggleCartDrawer(false));

  document.getElementById("cartItemsList")?.addEventListener("click", (e) => {
    const dec = e.target.closest("[data-cart-dec]");
    if (dec) updateCartQty(dec.getAttribute("data-cart-dec"), -1);
    const inc = e.target.closest("[data-cart-inc]");
    if (inc) updateCartQty(inc.getAttribute("data-cart-inc"), 1);
  });

  document.getElementById("checkoutBtn")?.addEventListener("click", () => {
    state.cart = [];
    saveCart();
    renderCart();
    toggleCartDrawer(false);
    showToast("Demo Shopify checkout complete! Order confirmation sent.");
  });

  // Modals
  document.getElementById("closeProductModal")?.addEventListener("click", () => {
    document.getElementById("productModal")?.classList.add("hidden");
  });
  document.getElementById("openLegalModal")?.addEventListener("click", () => {
    document.getElementById("legalModal")?.classList.remove("hidden");
  });
  document.getElementById("closeLegalModal")?.addEventListener("click", () => {
    document.getElementById("legalModal")?.classList.add("hidden");
  });

  // Newsletter form
  document.getElementById("newsletterForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("newsletterEmail");
    if (input && input.value.trim()) {
      showToast(`Subscribed ${input.value.trim()} to scent drops & promos!`);
      input.value = "";
    }
  });
}

window.addEventListener("DOMContentLoaded", init);
