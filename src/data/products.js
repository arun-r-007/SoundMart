// ============================================================
// QuickMart Product Catalog
// 60+ products across 10 categories
// ============================================================

export const CATEGORIES = [
  { id: 'all',        label: 'All',           emoji: '🛒' },
  { id: 'grains',     label: 'Rice & Grains', emoji: '🌾' },
  { id: 'dairy',      label: 'Dairy',         emoji: '🥛' },
  { id: 'vegetables', label: 'Vegetables',    emoji: '🥦' },
  { id: 'fruits',     label: 'Fruits',        emoji: '🍎' },
  { id: 'snacks',     label: 'Snacks',        emoji: '🍿' },
  { id: 'beverages',  label: 'Beverages',     emoji: '🧃' },
  { id: 'bakery',     label: 'Bakery',        emoji: '🍞' },
  { id: 'cleaning',   label: 'Cleaning',      emoji: '🧹' },
  { id: 'personal',   label: 'Personal Care', emoji: '🧴' },
  { id: 'frozen',     label: 'Frozen',        emoji: '🧊' },
];

export const PRODUCTS = [
  // ── Rice & Grains ──────────────────────────────────────────
  { id: 'p001', name: 'Basmati Rice',        category: 'grains',     price: 120, unit: '1kg',   emoji: '🌾', aisle: 'A1', aliases: ['rice', 'basmati', 'chawal'] },
  { id: 'p002', name: 'Sona Masoori Rice',   category: 'grains',     price: 85,  unit: '1kg',   emoji: '🌾', aisle: 'A2', aliases: ['sona masoori', 'sona masuri'] },
  { id: 'p003', name: 'Wheat Flour (Atta)',  category: 'grains',     price: 60,  unit: '1kg',   emoji: '🌾', aisle: 'B1', aliases: ['atta', 'flour', 'wheat flour', 'maida'] },
  { id: 'p004', name: 'Sooji (Semolina)',    category: 'grains',     price: 45,  unit: '500g',  emoji: '🌾', aisle: 'B2', aliases: ['sooji', 'semolina', 'rava'] },
  { id: 'p005', name: 'Poha (Flattened Rice)',category:'grains',     price: 55,  unit: '500g',  emoji: '🌾', aisle: 'B3', aliases: ['poha', 'flattened rice'] },
  { id: 'p006', name: 'Toor Dal',            category: 'grains',     price: 140, unit: '1kg',   emoji: '🫘', aisle: 'A5', aliases: ['toor dal', 'arhar dal', 'dal', 'lentils'] },
  { id: 'p007', name: 'Moong Dal',           category: 'grains',     price: 130, unit: '1kg',   emoji: '🫘', aisle: 'A6', aliases: ['moong dal', 'moong', 'green gram'] },
  { id: 'p008', name: 'Chana Dal',           category: 'grains',     price: 110, unit: '1kg',   emoji: '🫘', aisle: 'A7', aliases: ['chana dal', 'chickpeas', 'chhole'] },

  // ── Dairy ──────────────────────────────────────────────────
  { id: 'p009', name: 'Full Cream Milk',     category: 'dairy',      price: 62,  unit: '1L',    emoji: '🥛', aisle: 'C1', aliases: ['milk', 'full cream milk', 'pal', 'dudh'] },
  { id: 'p010', name: 'Toned Milk',          category: 'dairy',      price: 52,  unit: '1L',    emoji: '🥛', aisle: 'C1', aliases: ['toned milk', 'low fat milk'] },
  { id: 'p011', name: 'Curd / Yogurt',       category: 'dairy',      price: 35,  unit: '400g',  emoji: '🥣', aisle: 'C2', aliases: ['curd', 'yogurt', 'dahi', 'thayir'] },
  { id: 'p012', name: 'Paneer',              category: 'dairy',      price: 85,  unit: '200g',  emoji: '🧀', aisle: 'C3', aliases: ['paneer', 'cottage cheese', 'cheese'] },
  { id: 'p013', name: 'Butter',              category: 'dairy',      price: 55,  unit: '100g',  emoji: '🧈', aisle: 'C4', aliases: ['butter', 'makhan'] },
  { id: 'p014', name: 'Ghee',               category: 'dairy',      price: 180, unit: '500ml', emoji: '🫙', aisle: 'C5', aliases: ['ghee', 'clarified butter', 'nei'] },
  { id: 'p015', name: 'Amul Cheese Slices', category: 'dairy',      price: 90,  unit: '200g',  emoji: '🧀', aisle: 'C6', aliases: ['cheese slices', 'processed cheese'] },

  // ── Vegetables ─────────────────────────────────────────────
  { id: 'p016', name: 'Tomatoes',            category: 'vegetables', price: 30,  unit: '500g',  emoji: '🍅', aisle: 'D1', aliases: ['tomato', 'tomatoes', 'tamatar'] },
  { id: 'p017', name: 'Onions',              category: 'vegetables', price: 25,  unit: '1kg',   emoji: '🧅', aisle: 'D2', aliases: ['onion', 'onions', 'pyaaz', 'vengayam'] },
  { id: 'p018', name: 'Potatoes',            category: 'vegetables', price: 30,  unit: '1kg',   emoji: '🥔', aisle: 'D3', aliases: ['potato', 'potatoes', 'aloo', 'urulaikillangu'] },
  { id: 'p019', name: 'Carrots',             category: 'vegetables', price: 40,  unit: '500g',  emoji: '🥕', aisle: 'D4', aliases: ['carrot', 'carrots', 'gajar'] },
  { id: 'p020', name: 'Spinach (Palak)',     category: 'vegetables', price: 25,  unit: '250g',  emoji: '🥬', aisle: 'D5', aliases: ['spinach', 'palak', 'keerai'] },
  { id: 'p021', name: 'Capsicum',            category: 'vegetables', price: 45,  unit: '250g',  emoji: '🫑', aisle: 'D6', aliases: ['capsicum', 'bell pepper', 'shimla mirch'] },
  { id: 'p022', name: 'Broccoli',            category: 'vegetables', price: 60,  unit: '250g',  emoji: '🥦', aisle: 'D7', aliases: ['broccoli'] },
  { id: 'p023', name: 'Cauliflower',         category: 'vegetables', price: 40,  unit: '1 head',emoji: '🥦', aisle: 'D8', aliases: ['cauliflower', 'gobi', 'phool gobi'] },
  { id: 'p024', name: 'Green Chillies',      category: 'vegetables', price: 15,  unit: '100g',  emoji: '🌶️', aisle: 'D9', aliases: ['chilli', 'chillies', 'green chilli', 'mirchi'] },
  { id: 'p025', name: 'Ginger-Garlic Paste', category: 'vegetables', price: 35,  unit: '200g',  emoji: '🧄', aisle: 'D9', aliases: ['ginger garlic', 'ginger', 'garlic', 'adrak'] },

  // ── Fruits ─────────────────────────────────────────────────
  { id: 'p026', name: 'Bananas',             category: 'fruits',     price: 40,  unit: '1 dozen',emoji: '🍌', aisle: 'D10', aliases: ['banana', 'bananas', 'kela'] },
  { id: 'p027', name: 'Apples',              category: 'fruits',     price: 120, unit: '1kg',   emoji: '🍎', aisle: 'D11', aliases: ['apple', 'apples', 'seb'] },
  { id: 'p028', name: 'Mangoes',             category: 'fruits',     price: 150, unit: '1kg',   emoji: '🥭', aisle: 'D12', aliases: ['mango', 'mangoes', 'aam', 'manga'] },
  { id: 'p029', name: 'Oranges',             category: 'fruits',     price: 80,  unit: '1kg',   emoji: '🍊', aisle: 'D13', aliases: ['orange', 'oranges', 'narangi', 'santra'] },
  { id: 'p030', name: 'Grapes',              category: 'fruits',     price: 90,  unit: '500g',  emoji: '🍇', aisle: 'D14', aliases: ['grape', 'grapes', 'angur'] },
  { id: 'p031', name: 'Watermelon',          category: 'fruits',     price: 50,  unit: '1 pc',  emoji: '🍉', aisle: 'D15', aliases: ['watermelon', 'tarbuz'] },
  { id: 'p032', name: 'Lemons',              category: 'fruits',     price: 20,  unit: '4 pcs', emoji: '🍋', aisle: 'D16', aliases: ['lemon', 'lemons', 'nimbu', 'lime'] },

  // ── Snacks ─────────────────────────────────────────────────
  { id: 'p033', name: 'Lays Chips',          category: 'snacks',     price: 20,  unit: '50g',   emoji: '🥔', aisle: 'E1', aliases: ['lays', 'chips', 'crisps', 'potato chips'] },
  { id: 'p034', name: 'Kurkure',             category: 'snacks',     price: 20,  unit: '75g',   emoji: '🌽', aisle: 'E2', aliases: ['kurkure', 'puffed snack'] },
  { id: 'p035', name: 'Biscuits (Parle-G)',  category: 'snacks',     price: 10,  unit: '100g',  emoji: '🍪', aisle: 'E3', aliases: ['biscuits', 'parle g', 'cookies', 'biscuit'] },
  { id: 'p036', name: 'Namkeen Mix',         category: 'snacks',     price: 60,  unit: '200g',  emoji: '🫙', aisle: 'E4', aliases: ['namkeen', 'mixture', 'chivda'] },
  { id: 'p037', name: 'Popcorn',             category: 'snacks',     price: 30,  unit: '100g',  emoji: '🍿', aisle: 'E5', aliases: ['popcorn', 'pop corn'] },

  // ── Beverages ──────────────────────────────────────────────
  { id: 'p038', name: 'Mineral Water',       category: 'beverages',  price: 20,  unit: '1L',    emoji: '💧', aisle: 'E6', aliases: ['water', 'mineral water', 'bottle water'] },
  { id: 'p039', name: 'Coca-Cola',           category: 'beverages',  price: 40,  unit: '500ml', emoji: '🥤', aisle: 'E7', aliases: ['cola', 'coke', 'coca cola', 'pepsi', 'cold drink'] },
  { id: 'p040', name: 'Orange Juice',        category: 'beverages',  price: 80,  unit: '1L',    emoji: '🧃', aisle: 'E8', aliases: ['juice', 'orange juice', 'fruit juice'] },
  { id: 'p041', name: 'Lassi (Sweet)',       category: 'beverages',  price: 35,  unit: '300ml', emoji: '🥤', aisle: 'E9', aliases: ['lassi', 'sweet lassi'] },
  { id: 'p042', name: 'Chai Masala Tea',     category: 'beverages',  price: 90,  unit: '250g',  emoji: '🫖', aisle: 'E10', aliases: ['chai', 'tea', 'masala chai', 'chaya'] },
  { id: 'p043', name: 'Coffee (Nescafe)',    category: 'beverages',  price: 120, unit: '100g',  emoji: '☕', aisle: 'E11', aliases: ['coffee', 'nescafe', 'instant coffee'] },

  // ── Bakery ─────────────────────────────────────────────────
  { id: 'p044', name: 'Bread (White)',        category: 'bakery',     price: 35,  unit: '400g',  emoji: '🍞', aisle: 'J1', aliases: ['bread', 'white bread', 'pav', 'roti'] },
  { id: 'p045', name: 'Brown Bread',          category: 'bakery',     price: 45,  unit: '400g',  emoji: '🍞', aisle: 'J1', aliases: ['brown bread', 'whole wheat bread'] },
  { id: 'p046', name: 'Cake (Chocolate)',     category: 'bakery',     price: 150, unit: '250g',  emoji: '🎂', aisle: 'J3', aliases: ['cake', 'chocolate cake'] },
  { id: 'p047', name: 'Croissant',            category: 'bakery',     price: 40,  unit: '1 pc',  emoji: '🥐', aisle: 'J4', aliases: ['croissant'] },
  { id: 'p048', name: 'Pav (Buns)',           category: 'bakery',     price: 25,  unit: '6 pcs', emoji: '🍞', aisle: 'J2', aliases: ['pav', 'bun', 'buns', 'dinner roll'] },

  // ── Cleaning ───────────────────────────────────────────────
  { id: 'p049', name: 'Surf Excel Detergent', category: 'cleaning',  price: 90,  unit: '500g',  emoji: '🧺', aisle: 'F1', aliases: ['detergent', 'surf excel', 'washing powder', 'surf'] },
  { id: 'p050', name: 'Vim Dish Wash Bar',    category: 'cleaning',  price: 25,  unit: '200g',  emoji: '🧼', aisle: 'F2', aliases: ['vim', 'dish wash', 'dishwash', 'utensil cleaner'] },
  { id: 'p051', name: 'Colin Glass Cleaner',  category: 'cleaning',  price: 80,  unit: '500ml', emoji: '🪟', aisle: 'F3', aliases: ['colin', 'glass cleaner', 'window cleaner'] },
  { id: 'p052', name: 'Dettol Handwash',      category: 'cleaning',  price: 60,  unit: '200ml', emoji: '🧴', aisle: 'F4', aliases: ['dettol', 'handwash', 'hand wash', 'sanitizer'] },
  { id: 'p053', name: 'Lizol Floor Cleaner',  category: 'cleaning',  price: 120, unit: '500ml', emoji: '🫧', aisle: 'F5', aliases: ['lizol', 'floor cleaner', 'phenyl'] },

  // ── Personal Care ──────────────────────────────────────────
  { id: 'p054', name: 'Colgate Toothpaste',   category: 'personal',  price: 55,  unit: '150g',  emoji: '🦷', aisle: 'G1', aliases: ['toothpaste', 'colgate', 'paste'] },
  { id: 'p055', name: 'Dove Soap',            category: 'personal',  price: 45,  unit: '100g',  emoji: '🧼', aisle: 'G2', aliases: ['soap', 'dove', 'bath soap'] },
  { id: 'p056', name: 'Clinic Plus Shampoo',  category: 'personal',  price: 90,  unit: '175ml', emoji: '🧴', aisle: 'G3', aliases: ['shampoo', 'clinic plus', 'hair wash'] },
  { id: 'p057', name: 'Vaseline Lotion',      category: 'personal',  price: 120, unit: '200ml', emoji: '🧴', aisle: 'G4', aliases: ['vaseline', 'lotion', 'moisturizer'] },
  { id: 'p058', name: 'Whisper Pads',         category: 'personal',  price: 85,  unit: '15 pcs', emoji: '🩹', aisle: 'G5', aliases: ['pads', 'sanitary pads', 'whisper'] },

  // ── Frozen ─────────────────────────────────────────────────
  { id: 'p059', name: 'Frozen Green Peas',    category: 'frozen',    price: 50,  unit: '500g',  emoji: '🫘', aisle: 'I1', aliases: ['frozen peas', 'peas', 'matar', 'green peas'] },
  { id: 'p060', name: 'Frozen French Fries',  category: 'frozen',    price: 90,  unit: '500g',  emoji: '🍟', aisle: 'I2', aliases: ['french fries', 'fries', 'frozen fries'] },
  { id: 'p061', name: 'Ice Cream (Vanilla)',  category: 'frozen',    price: 120, unit: '500ml', emoji: '🍦', aisle: 'I3', aliases: ['ice cream', 'icecream', 'vanilla ice cream'] },
  { id: 'p062', name: 'Frozen Corn',          category: 'frozen',    price: 45,  unit: '500g',  emoji: '🌽', aisle: 'I4', aliases: ['corn', 'frozen corn', 'sweet corn'] },
];

// Build a search-friendly product map
export const PRODUCT_MAP = {};
PRODUCTS.forEach(p => {
  PRODUCT_MAP[p.id] = p;
  p.aliases.forEach(alias => {
    if (!PRODUCT_MAP[alias.toLowerCase()]) {
      PRODUCT_MAP[alias.toLowerCase()] = p;
    }
  });
});

// Get product by fuzzy name match
export function findProduct(query) {
  if (!query) return null;
  const q = query.toLowerCase().trim();
  // Direct match
  if (PRODUCT_MAP[q]) return PRODUCT_MAP[q];
  // Partial match
  return PRODUCTS.find(p =>
    p.name.toLowerCase().includes(q) ||
    p.aliases.some(a => a.toLowerCase().includes(q) || q.includes(a.toLowerCase()))
  ) || null;
}

// Format catalog for AI system prompt (condensed)
export function getCatalogText() {
  const byCategory = {};
  PRODUCTS.forEach(p => {
    if (!byCategory[p.category]) byCategory[p.category] = [];
    byCategory[p.category].push(`${p.name} (₹${p.price}/${p.unit}, aisle ${p.aisle})`);
  });
  return Object.entries(byCategory)
    .map(([cat, items]) => `${cat.toUpperCase()}: ${items.join(', ')}`)
    .join('\n');
}
