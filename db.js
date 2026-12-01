// Paste your groupmate's Supabase credentials from search.js below to enable live Supabase queries.
// When left empty, FragrantVagrantsDB automatically uses browser IndexedDB so the site works offline/out-of-the-box.
const SUPABASE_CONFIG = {
  url: 'https://jlewbnvfqaohvgipswbo.supabase.co/',
  anonKey: 'sb_publishable_XwXM-Uzaife7dzW262zdKA_TNsUN9GQ'
};

const SEED_PRODUCTS = [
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

const FragrantVagrantsDB = (() => {
  const DB_NAME = "FragrantVagrantsDB";
  const DB_VERSION = 1;
  let dbInstance = null;
  let supabaseClient = null;
  let memoryFallback = {
    products: [...SEED_PRODUCTS],
    customers: [],
    orders: []
  };

  function initSupabase() {
    if (
      SUPABASE_CONFIG.url &&
      SUPABASE_CONFIG.anonKey &&
      typeof window !== "undefined" &&
      window.supabase &&
      typeof window.supabase.createClient === "function"
    ) {
      try {
        supabaseClient = window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);
        return true;
      } catch (_) {
        supabaseClient = null;
      }
    }
    return false;
  }

  function openIDB() {
    return new Promise((resolve) => {
      if (typeof indexedDB === "undefined") {
        resolve(null);
        return;
      }
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains("products")) {
            const pStore = db.createObjectStore("products", { keyPath: "id" });
            pStore.createIndex("category", "category", { unique: false });
            pStore.createIndex("family", "family", { unique: false });
          }
          if (!db.objectStoreNames.contains("customers")) {
            db.createObjectStore("customers", { keyPath: "email" });
          }
          if (!db.objectStoreNames.contains("orders")) {
            db.createObjectStore("orders", { keyPath: "id" });
          }
        };
        req.onsuccess = (e) => resolve(e.target.result);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
  }

  function txAll(storeName) {
    if (!dbInstance) return Promise.resolve([...memoryFallback[storeName]]);
    return new Promise((resolve) => {
      const tx = dbInstance.transaction(storeName, "readonly");
      const req = tx.objectStore(storeName).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([...memoryFallback[storeName]]);
    });
  }

  function txPut(storeName, record) {
    const idx = memoryFallback[storeName].findIndex((r) =>
      storeName === "customers" ? r.email === record.email : r.id === record.id
    );
    if (idx >= 0) memoryFallback[storeName][idx] = record;
    else memoryFallback[storeName].push(record);

    if (!dbInstance) return Promise.resolve(record);
    return new Promise((resolve) => {
      const tx = dbInstance.transaction(storeName, "readwrite");
      tx.objectStore(storeName).put(record);
      tx.oncomplete = () => resolve(record);
      tx.onerror = () => resolve(record);
    });
  }

  async function init() {
    const hasSupabase = initSupabase();
    dbInstance = await openIDB();
    const existing = await txAll("products");
    if (existing.length === 0) {
      for (const p of SEED_PRODUCTS) {
        await txPut("products", p);
      }
    }
    return {
      engine: hasSupabase
        ? "Supabase (PostgreSQL)"
        : dbInstance
        ? "IndexedDB (Supabase-ready)"
        : "In-Memory Store"
    };
  }

  async function searchProducts({ query = "", category = "All", family = "All" } = {}) {
    if (supabaseClient) {
      try {
        let qBuilder = supabaseClient.from("products").select("*");
        if (category !== "All") qBuilder = qBuilder.eq("category", category);
        if (family !== "All") qBuilder = qBuilder.eq("family", family);
        const q = query.trim();
        if (q) {
          qBuilder = qBuilder.or(`name.ilike.%${q}%,description.ilike.%${q}%,category.ilike.%${q}%`);
        }
        const { data, error } = await qBuilder;
        if (!error && Array.isArray(data)) {
          return data.map((row) => ({
            ...row,
            notes: Array.isArray(row.notes) ? row.notes : [],
            reviews: Array.isArray(row.reviews) ? row.reviews : [],
            rating: Number(row.rating || 4.8),
            reviewCount: Number(row.review_count || row.reviewCount || 0)
          }));
        }
      } catch (_) {}
    }

    const all = await txAll("products");
    const q = query.trim().toLowerCase();
    return all.filter((p) => {
      const matchCat = category === "All" || p.category === category;
      const matchFam = family === "All" || p.family === family;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.family.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.notes.some((n) => n.toLowerCase().includes(q));
      return matchCat && matchFam && matchQuery;
    });
  }

  async function getProductById(id) {
    if (supabaseClient) {
      try {
        const { data, error } = await supabaseClient.from("products").select("*").eq("id", id).single();
        if (!error && data) return data;
      } catch (_) {}
    }
    const all = await txAll("products");
    return all.find((p) => p.id === id) || null;
  }

  async function saveCustomer(customer) {
    const record = { ...customer, updatedAt: new Date().toISOString() };
    if (supabaseClient) {
      try {
        await supabaseClient.from("customers").upsert({
          id: record.email,
          full_name: record.fullName,
          email: record.email,
          address: record.address,
          preferred_family: record.preferredFamily,
          age_verified: Boolean(record.ageVerified)
        });
      } catch (_) {}
    }
    await txPut("customers", record);
    try {
      localStorage.setItem("fv_active_customer_email", record.email);
    } catch (_) {}
    return record;
  }

  async function getActiveCustomer() {
    let email = "";
    try {
      email = localStorage.getItem("fv_active_customer_email") || "";
    } catch (_) {}
    if (!email) return null;
    const customers = await txAll("customers");
    return customers.find((c) => c.email === email) || null;
  }

  async function createOrder(order) {
    const record = {
      id: "FV-ORD-" + Math.floor(100000 + Math.random() * 900000),
      createdAt: new Date().toISOString(),
      status: "PAID",
      ...order
    };
    if (supabaseClient) {
      try {
        await supabaseClient.from("orders").insert({
          id: record.id,
          customer_email: record.customerEmail,
          payment_method: record.paymentMethod,
          subtotal: record.subtotal,
          tax: record.tax,
          total: record.total,
          items_json: JSON.stringify(record.items || []),
          status: record.status
        });
      } catch (_) {}
    }
    await txPut("orders", record);
    return record;
  }

  async function getSnapshot() {
    const [products, customers, orders] = await Promise.all([
      searchProducts({}),
      txAll("customers"),
      txAll("orders")
    ]);
    return {
      engine: supabaseClient ? "Supabase (PostgreSQL)" : dbInstance ? "IndexedDB (Supabase-ready)" : "In-Memory Fallback",
      products,
      customers,
      orders
    };
  }

  return {
    init,
    searchProducts,
    getProductById,
    saveCustomer,
    getActiveCustomer,
    createOrder,
    getSnapshot
  };
})();
