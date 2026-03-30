// ============================================================
// QuickMart Store Information
// ============================================================

export const STORE_INFO = {
  name: 'QuickMart',
  tagline: 'Fresh. Fast. Friendly.',
  hours: '7:00 AM – 10:00 PM (Daily)',
  phone: '1800-123-4567',
  address: '12, Main Market Road, Chennai',
  currency: '₹',
  gst: 5, // percent
};

export const CURRENT_OFFERS = [
  { id: 'o1', text: 'Buy 2 get 1 FREE on all rice varieties (5kg+)', emoji: '🌾' },
  { id: 'o2', text: '20% OFF on all dairy products',                  emoji: '🥛' },
  { id: 'o3', text: 'Fresh vegetables: 10% OFF every Wednesday',      emoji: '🥦' },
  { id: 'o4', text: 'Buy 3 snacks, get 1 beverage FREE',             emoji: '🍿' },
  { id: 'o5', text: '₹50 OFF on cleaning items above ₹500',          emoji: '🧹' },
];

// Aisle layout for the AI to reference
export const STORE_LAYOUT = `
Floor 1:
  A1-A10: Rice & Grains
  B1-B10: Flour & Baking
  C1-C10: Dairy (Refrigerated)
  D1-D16: Fruits & Vegetables (Fresh)
  E1-E11: Snacks & Beverages
  F1-F5:  Cleaning Supplies
Floor 2:
  G1-G5:  Personal Care
  H1-H5:  Baby Care
  I1-I4:  Frozen Foods (Freezer)
  J1-J4:  Bakery
`;
