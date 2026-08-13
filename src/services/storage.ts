import { Meal, MealReview, Order, AdminSecurityConfig, PromoBannerConfig, OperatingConfig, FulfillmentDetails, CartItem, DeliveryConfig } from '../types';
import { isOrderExpiredAfterStoreClose } from '../utils/operatingUtils';
import {
  INITIAL_MEALS,
  INITIAL_CATEGORIES,
  INITIAL_REVIEWS,
  INITIAL_SECURITY_CONFIG,
  INITIAL_PROMO_BANNER,
  INITIAL_OPERATING_CONFIG,
  INITIAL_ORDERS,
  INITIAL_DELIVERY_CONFIG
} from '../data/initialData';

const KEYS = {
  MEALS: 'durra_meals_v2',
  CATEGORIES: 'durra_categories_v2',
  REVIEWS: 'durra_reviews_v1',
  ORDERS: 'durra_orders_v1',
  SECURITY: 'durra_security_v1',
  PROMO: 'durra_promo_v2',
  OPERATING: 'durra_operating_v1',
  DELIVERY: 'durra_delivery_v1',
  FULFILLMENT: 'durra_fulfillment_v1',
  CART: 'durra_cart_v1'
};

export const storage = {
  getMeals(): Meal[] {
    const data = localStorage.getItem(KEYS.MEALS);
    if (!data) {
      localStorage.setItem(KEYS.MEALS, JSON.stringify(INITIAL_MEALS));
      return INITIAL_MEALS;
    }
    try {
      return JSON.parse(data);
    } catch {
      return INITIAL_MEALS;
    }
  },

  saveMeals(meals: Meal[]): void {
    localStorage.setItem(KEYS.MEALS, JSON.stringify(meals));
    window.dispatchEvent(new Event('durra_storage_update'));
  },

  getCategories(): string[] {
    const data = localStorage.getItem(KEYS.CATEGORIES);
    if (!data) {
      localStorage.setItem(KEYS.CATEGORIES, JSON.stringify(INITIAL_CATEGORIES));
      return INITIAL_CATEGORIES;
    }
    try {
      const parsed = JSON.parse(data);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_CATEGORIES;
    } catch {
      return INITIAL_CATEGORIES;
    }
  },

  saveCategories(categories: string[]): void {
    localStorage.setItem(KEYS.CATEGORIES, JSON.stringify(categories));
    window.dispatchEvent(new Event('durra_storage_update'));
  },

  getReviews(): MealReview[] {
    const data = localStorage.getItem(KEYS.REVIEWS);
    if (!data) {
      localStorage.setItem(KEYS.REVIEWS, JSON.stringify(INITIAL_REVIEWS));
      return INITIAL_REVIEWS;
    }
    try {
      return JSON.parse(data);
    } catch {
      return INITIAL_REVIEWS;
    }
  },

  addReview(review: Omit<MealReview, 'id' | 'date'>): MealReview {
    const reviews = this.getReviews();
    const newReview: MealReview = {
      ...review,
      id: 'rev_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      date: new Date().toISOString().split('T')[0]
    };
    const updated = [newReview, ...reviews];
    localStorage.setItem(KEYS.REVIEWS, JSON.stringify(updated));
    window.dispatchEvent(new Event('durra_storage_update'));
    return newReview;
  },

  deleteReview(reviewId: string): void {
    const reviews = this.getReviews();
    const updated = reviews.filter(r => r.id !== reviewId);
    localStorage.setItem(KEYS.REVIEWS, JSON.stringify(updated));
    window.dispatchEvent(new Event('durra_storage_update'));
  },

  getOrders(): Order[] {
    const data = localStorage.getItem(KEYS.ORDERS);
    let orders: Order[] = [];
    if (!data) {
      orders = INITIAL_ORDERS;
    } else {
      try {
        orders = JSON.parse(data);
      } catch {
        orders = INITIAL_ORDERS;
      }
    }

    // Auto-delete orders 1 hour after store closing time (or emergency close)
    const operatingConfig = this.getOperatingConfig();
    const nowMs = Date.now();
    const validOrders = orders.filter(o => !isOrderExpiredAfterStoreClose(o, operatingConfig, nowMs));

    // If any expired orders were auto-deleted, update localStorage
    if (validOrders.length !== orders.length || !data) {
      localStorage.setItem(KEYS.ORDERS, JSON.stringify(validOrders));
    }

    return validOrders;
  },

  addOrder(orderData: Omit<Order, 'id' | 'createdAt'>): Order {
    const orders = this.getOrders();
    const newOrder: Order = {
      ...orderData,
      id: 'ORD-' + Math.floor(1000 + Math.random() * 9000),
      createdAt: new Date().toISOString()
    };
    const updated = [newOrder, ...orders];
    localStorage.setItem(KEYS.ORDERS, JSON.stringify(updated));
    window.dispatchEvent(new Event('durra_storage_update'));
    return newOrder;
  },

  updateOrderStatus(orderId: string, status: Order['status']): void {
    const orders = this.getOrders();
    const updated = orders.map(o => o.id === orderId ? { ...o, status } : o);
    localStorage.setItem(KEYS.ORDERS, JSON.stringify(updated));
    window.dispatchEvent(new Event('durra_storage_update'));
  },

  deleteOrder(orderId: string): void {
    const orders = this.getOrders();
    const updated = orders.filter(o => o.id !== orderId);
    localStorage.setItem(KEYS.ORDERS, JSON.stringify(updated));
    window.dispatchEvent(new Event('durra_storage_update'));
  },

  clearAllOrders(): void {
    localStorage.setItem(KEYS.ORDERS, JSON.stringify([]));
    window.dispatchEvent(new Event('durra_storage_update'));
  },

  getSecurityConfig(): AdminSecurityConfig {
    const data = localStorage.getItem(KEYS.SECURITY);
    if (!data) {
      localStorage.setItem(KEYS.SECURITY, JSON.stringify(INITIAL_SECURITY_CONFIG));
      return INITIAL_SECURITY_CONFIG;
    }
    try {
      const parsed = JSON.parse(data);
      return {
        ...INITIAL_SECURITY_CONFIG,
        ...parsed,
        notificationPhones: parsed.notificationPhones || [parsed.authorizedPhones?.[0] || '0551565085']
      };
    } catch {
      return INITIAL_SECURITY_CONFIG;
    }
  },

  saveSecurityConfig(config: AdminSecurityConfig): void {
    localStorage.setItem(KEYS.SECURITY, JSON.stringify(config));
    window.dispatchEvent(new Event('durra_storage_update'));
  },

  getPromoBanner(): PromoBannerConfig {
    const data = localStorage.getItem(KEYS.PROMO);
    if (!data) {
      localStorage.setItem(KEYS.PROMO, JSON.stringify(INITIAL_PROMO_BANNER));
      return INITIAL_PROMO_BANNER;
    }
    try {
      return JSON.parse(data);
    } catch {
      return INITIAL_PROMO_BANNER;
    }
  },

  savePromoBanner(promo: PromoBannerConfig): void {
    localStorage.setItem(KEYS.PROMO, JSON.stringify(promo));
    window.dispatchEvent(new Event('durra_storage_update'));
  },

  getOperatingConfig(): OperatingConfig {
    const data = localStorage.getItem(KEYS.OPERATING);
    if (!data) {
      localStorage.setItem(KEYS.OPERATING, JSON.stringify(INITIAL_OPERATING_CONFIG));
      return INITIAL_OPERATING_CONFIG;
    }
    try {
      return JSON.parse(data);
    } catch {
      return INITIAL_OPERATING_CONFIG;
    }
  },

  saveOperatingConfig(config: OperatingConfig): void {
    localStorage.setItem(KEYS.OPERATING, JSON.stringify(config));
    window.dispatchEvent(new Event('durra_storage_update'));
  },

  getDeliveryConfig(): DeliveryConfig {
    const data = localStorage.getItem(KEYS.DELIVERY);
    if (!data) {
      localStorage.setItem(KEYS.DELIVERY, JSON.stringify(INITIAL_DELIVERY_CONFIG));
      return INITIAL_DELIVERY_CONFIG;
    }
    try {
      const parsed = JSON.parse(data);
      return {
        ...INITIAL_DELIVERY_CONFIG,
        ...parsed,
        freeDeliveryThreshold: typeof parsed.freeDeliveryThreshold === 'number' ? parsed.freeDeliveryThreshold : INITIAL_DELIVERY_CONFIG.freeDeliveryThreshold
      };
    } catch {
      return INITIAL_DELIVERY_CONFIG;
    }
  },

  saveDeliveryConfig(config: DeliveryConfig): void {
    localStorage.setItem(KEYS.DELIVERY, JSON.stringify(config));
    window.dispatchEvent(new Event('durra_storage_update'));
  },

  getFulfillmentDetails(): FulfillmentDetails | null {
    const data = localStorage.getItem(KEYS.FULFILLMENT);
    if (!data) return null;
    try {
      return JSON.parse(data);
    } catch {
      return null;
    }
  },

  saveFulfillmentDetails(details: FulfillmentDetails): void {
    localStorage.setItem(KEYS.FULFILLMENT, JSON.stringify(details));
    window.dispatchEvent(new Event('durra_storage_update'));
  },

  getCart(): CartItem[] {
    const data = localStorage.getItem(KEYS.CART);
    if (!data) return [];
    try {
      return JSON.parse(data);
    } catch {
      return [];
    }
  },

  saveCart(cart: CartItem[]): void {
    localStorage.setItem(KEYS.CART, JSON.stringify(cart));
    window.dispatchEvent(new Event('durra_storage_update'));
  },

  clearCart(): void {
    localStorage.removeItem(KEYS.CART);
    window.dispatchEvent(new Event('durra_storage_update'));
  }
};
