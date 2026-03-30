// ============================================================
// Order Service — Cart Management
// ============================================================

import { PRODUCTS, findProduct } from '../data/products.js';
import { STORE_INFO } from '../data/storeInfo.js';

class OrderService {
  constructor() {
    this.cart = [];          // [{ product, quantity }]
    this.orderHistory = [];  // past orders
    this.onCartChange = null; // callback
  }

  // ── Cart Operations ─────────────────────────────────────────

  /**
   * Add item to cart by product id or name
   * @param {string} productIdOrName
   * @param {number} quantity
   * @returns {{ success, product, message }}
   */
  addItem(productIdOrName, quantity = 1) {
    const product = this._resolve(productIdOrName);
    if (!product) {
      return { success: false, message: `Product not found: "${productIdOrName}"` };
    }

    const existing = this.cart.find(i => i.product.id === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.cart.push({ product, quantity });
    }

    this._notify();
    return { success: true, product, quantity: existing?.quantity || quantity };
  }

  /**
   * Remove item from cart
   * @param {string} productIdOrName
   */
  removeItem(productIdOrName) {
    const product = this._resolve(productIdOrName);
    if (!product) return { success: false };
    const before = this.cart.length;
    this.cart = this.cart.filter(i => i.product.id !== product.id);
    this._notify();
    return { success: this.cart.length < before, product };
  }

  /**
   * Update quantity
   * @param {string} productIdOrName
   * @param {number} quantity
   */
  updateQuantity(productIdOrName, quantity) {
    const product = this._resolve(productIdOrName);
    if (!product) return { success: false };
    const item = this.cart.find(i => i.product.id === product.id);
    if (!item) return { success: false };
    if (quantity <= 0) return this.removeItem(productIdOrName);
    item.quantity = quantity;
    this._notify();
    return { success: true, product, quantity };
  }

  /**
   * Clear the cart
   */
  clearCart() {
    this.cart = [];
    this._notify();
  }

  /**
   * Get cart items (snapshot)
   */
  getCart() {
    return [...this.cart];
  }

  /**
   * Get total item count
   */
  getItemCount() {
    return this.cart.reduce((sum, i) => sum + i.quantity, 0);
  }

  /**
   * Get subtotal
   */
  getSubtotal() {
    return this.cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  }

  /**
   * Get GST amount
   */
  getGST() {
    return Math.round(this.getSubtotal() * STORE_INFO.gst / 100);
  }

  /**
   * Get grand total
   */
  getTotal() {
    return this.getSubtotal() + this.getGST();
  }

  /**
   * Place order — returns order summary
   */
  placeOrder() {
    if (this.cart.length === 0) {
      return { success: false, message: 'Cart is empty' };
    }

    const order = {
      id: `QM-${Date.now().toString(36).toUpperCase()}`,
      items: [...this.cart],
      subtotal: this.getSubtotal(),
      gst: this.getGST(),
      total: this.getTotal(),
      placedAt: new Date(),
      eta: '15–20 minutes',
      status: 'confirmed',
    };

    this.orderHistory.push(order);
    this.clearCart();
    return { success: true, order };
  }

  /**
   * Get cart as readable text for AI context
   */
  getCartText() {
    if (this.cart.length === 0) return 'Cart is empty';
    const lines = this.cart.map(i =>
      `${i.product.name} x${i.quantity} = ₹${i.product.price * i.quantity}`
    );
    lines.push(`Total: ₹${this.getTotal()}`);
    return lines.join(', ');
  }

  // ── Internals ───────────────────────────────────────────────

  _resolve(productIdOrName) {
    // Try by ID first
    const byId = PRODUCTS.find(p => p.id === productIdOrName);
    if (byId) return byId;
    // Try by name/alias
    return findProduct(productIdOrName);
  }

  _notify() {
    this.onCartChange?.(this.getCart());
  }
}

export const orderService = new OrderService();
export default OrderService;
