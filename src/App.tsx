/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Meal,
  MealReview,
  Order,
  AdminSecurityConfig,
  PromoBannerConfig,
  OperatingConfig,
  FulfillmentDetails,
  CartItem,
  OrderStatus,
  DeliveryConfig
} from './types';

import { storage } from './services/storage';
import { isRestaurantOpen } from './utils/operatingUtils';
import { getNeighborhoodRule, calculateEffectiveDeliveryFee } from './utils/deliveryUtils';
import { getAdminWhatsAppUrl } from './utils/notificationUtils';

import { Header } from './components/Header';
import { CustomerView } from './components/CustomerView';
import { FulfillmentModal } from './components/FulfillmentModal';
import { CartDrawer } from './components/CartDrawer';
import { MealRatingModal } from './components/MealRatingModal';
import { ClosedNoticeModal } from './components/ClosedNoticeModal';
import { CustomerOrdersModal } from './components/CustomerOrdersModal';
import { AdminLoginModal } from './components/AdminLoginModal';
import { AdminDashboard } from './components/AdminDashboard';

export default function App() {
  // Application Data States
  const [meals, setMeals] = useState<Meal[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [reviews, setReviews] = useState<MealReview[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [securityConfig, setSecurityConfig] = useState<AdminSecurityConfig>(storage.getSecurityConfig());
  const [promoBanner, setPromoBanner] = useState<PromoBannerConfig>(storage.getPromoBanner());
  const [operatingConfig, setOperatingConfig] = useState<OperatingConfig>(storage.getOperatingConfig());
  const [deliveryConfig, setDeliveryConfig] = useState<DeliveryConfig>(storage.getDeliveryConfig());
  const [fulfillment, setFulfillment] = useState<FulfillmentDetails | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);

  // Navigation & Modal States
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(false);
  const [isAdminLoginModalOpen, setIsAdminLoginModalOpen] = useState<boolean>(false);
  const [isFulfillmentModalOpen, setIsFulfillmentModalOpen] = useState<boolean>(false);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isClosedNoticeOpen, setIsClosedNoticeOpen] = useState<boolean>(false);
  const [isCustomerOrdersOpen, setIsCustomerOrdersOpen] = useState<boolean>(false);
  const [ratingMealTarget, setRatingMealTarget] = useState<Meal | null>(null);

  // Load state from local storage on mount and set up listener
  const reloadData = () => {
    setMeals(storage.getMeals());
    setCategories(storage.getCategories());
    setReviews(storage.getReviews());
    setOrders(storage.getOrders());
    setSecurityConfig(storage.getSecurityConfig());
    setPromoBanner(storage.getPromoBanner());
    setOperatingConfig(storage.getOperatingConfig());
    setDeliveryConfig(storage.getDeliveryConfig());
    setFulfillment(storage.getFulfillmentDetails());
    setCart(storage.getCart());
  };

  useEffect(() => {
    reloadData();

    // Check on startup if fulfillment is missing -> open modal if customer hasn't set it yet
    const existingFulfillment = storage.getFulfillmentDetails();
    if (!existingFulfillment) {
      setIsFulfillmentModalOpen(true);
    }

    // Check operating hours on startup
    const status = isRestaurantOpen(storage.getOperatingConfig());
    if (!status.isOpen) {
      setIsClosedNoticeOpen(true);
    }

    const intervalId = setInterval(() => {
      setOrders(storage.getOrders());
    }, 15000);

    const handleStorageEvent = () => reloadData();
    window.addEventListener('durra_storage_update', handleStorageEvent);
    return () => {
      clearInterval(intervalId);
      window.removeEventListener('durra_storage_update', handleStorageEvent);
    };
  }, []);

  const openStatus = isRestaurantOpen(operatingConfig);

  // Handlers for Customer Cart & Fulfillment
  const handleSaveFulfillment = (details: FulfillmentDetails) => {
    storage.saveFulfillmentDetails(details);
    setFulfillment(details);
  };

  const handleAddToCart = (meal: Meal) => {
    const existingIndex = cart.findIndex(i => i.meal.id === meal.id);
    let updatedCart: CartItem[];

    if (existingIndex > -1) {
      updatedCart = cart.map((item, idx) =>
        idx === existingIndex ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      updatedCart = [...cart, { meal, quantity: 1 }];
    }

    setCart(updatedCart);
    storage.saveCart(updatedCart);
  };

  const handleUpdateCartQuantity = (mealId: string, quantity: number) => {
    let updatedCart: CartItem[];
    if (quantity <= 0) {
      updatedCart = cart.filter(i => i.meal.id !== mealId);
    } else {
      updatedCart = cart.map(i => i.meal.id === mealId ? { ...i, quantity } : i);
    }
    setCart(updatedCart);
    storage.saveCart(updatedCart);
  };

  const handleClearCart = () => {
    setCart([]);
    storage.clearCart();
  };

  const handleCheckout = (notes: string) => {
    if (!fulfillment) {
      setIsFulfillmentModalOpen(true);
      return;
    }

    const rule = getNeighborhoodRule(fulfillment.neighborhood, deliveryConfig);
    const subtotal = cart.reduce((s, i) => s + i.meal.price * i.quantity, 0);
    const { fee: deliveryFee } = calculateEffectiveDeliveryFee(subtotal, fulfillment.type, rule.deliveryFee, deliveryConfig);
    const total = subtotal + deliveryFee;

    const newOrder = storage.addOrder({
      customerName: fulfillment.recipientName || fulfillment.neighborhood || 'زبون نخبة الدرة',
      phone: fulfillment.phone,
      fulfillmentType: fulfillment.type,
      neighborhood: fulfillment.neighborhood,
      recipientName: fulfillment.recipientName,
      items: cart,
      subtotal,
      deliveryFee,
      total,
      status: 'pending',
      notes
    });

    // Auto-open WhatsApp notification link for Notification Phone
    const primaryNotificationPhone = securityConfig.notificationPhones?.[0] || securityConfig.authorizedPhones[0] || '0551565085';
    const waUrl = getAdminWhatsAppUrl(newOrder, primaryNotificationPhone);
    try {
      window.open(waUrl, '_blank');
    } catch (e) {
      console.warn('Could not auto open WhatsApp:', e);
    }

    handleClearCart();
    setIsCartOpen(false);
    setIsCustomerOrdersOpen(true);
  };

  // Review Submission
  const handleSubmitReview = (reviewData: { mealId: string; userName: string; rating: number; comment: string }) => {
    storage.addReview(reviewData);
    setReviews(storage.getReviews());
  };

  // Admin Handlers
  const handleAdminLoginSuccess = () => {
    setIsAdminLoginModalOpen(false);
    setIsAdminLoggedIn(true);
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    storage.updateOrderStatus(orderId, status);
    setOrders(storage.getOrders());
  };

  const handleSaveMeals = (updatedMeals: Meal[]) => {
    storage.saveMeals(updatedMeals);
    setMeals(updatedMeals);
  };

  const handleSaveCategories = (updatedCategories: string[]) => {
    storage.saveCategories(updatedCategories);
    setCategories(updatedCategories);
  };

  const handleDeleteReview = (reviewId: string) => {
    storage.deleteReview(reviewId);
    setReviews(storage.getReviews());
  };

  const handleSaveSecurityConfig = (config: AdminSecurityConfig) => {
    storage.saveSecurityConfig(config);
    setSecurityConfig(config);
  };

  const handleSavePromoBanner = (promo: PromoBannerConfig) => {
    storage.savePromoBanner(promo);
    setPromoBanner(promo);
  };

  const handleSaveOperatingConfig = (operating: OperatingConfig) => {
    storage.saveOperatingConfig(operating);
    setOperatingConfig(operating);
  };

  const handleSaveDeliveryConfig = (delivery: DeliveryConfig) => {
    storage.saveDeliveryConfig(delivery);
    setDeliveryConfig(delivery);
  };

  // Render Admin View if logged in
  if (isAdminLoggedIn) {
    return (
      <AdminDashboard
        orders={orders}
        meals={meals}
        categories={categories}
        reviews={reviews}
        securityConfig={securityConfig}
        promoBanner={promoBanner}
        operatingConfig={operatingConfig}
        deliveryConfig={deliveryConfig}
        onUpdateOrderStatus={handleUpdateOrderStatus}
        onDeleteOrder={(orderId) => {
          storage.deleteOrder(orderId);
          setOrders(storage.getOrders());
        }}
        onClearAllOrders={() => {
          storage.clearAllOrders();
          setOrders(storage.getOrders());
        }}
        onSaveMeals={handleSaveMeals}
        onSaveCategories={handleSaveCategories}
        onDeleteReview={handleDeleteReview}
        onSaveSecurityConfig={handleSaveSecurityConfig}
        onSavePromoBanner={handleSavePromoBanner}
        onSaveOperatingConfig={handleSaveOperatingConfig}
        onSaveDeliveryConfig={handleSaveDeliveryConfig}
        onLogout={() => setIsAdminLoggedIn(false)}
      />
    );
  }

  // Otherwise render Customer View
  return (
    <div className="min-h-screen bg-amber-50/40 text-slate-800 font-['Cairo',sans-serif] selection:bg-amber-200 selection:text-amber-900">
      {/* Header */}
      <Header
        fulfillment={fulfillment}
        onOpenFulfillmentModal={() => setIsFulfillmentModalOpen(true)}
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAdminLogin={() => setIsAdminLoginModalOpen(true)}
        onOpenOrdersHistory={() => setIsCustomerOrdersOpen(true)}
        orderCount={orders.length}
        isOpenStatus={openStatus}
      />

      {/* Main Customer View */}
      <CustomerView
        meals={meals}
        categories={categories}
        reviews={reviews}
        cart={cart}
        fulfillment={fulfillment}
        promoBanner={promoBanner}
        isOpenStatus={openStatus}
        onAddToCart={handleAddToCart}
        onUpdateCartQuantity={handleUpdateCartQuantity}
        onOpenReviews={(meal) => setRatingMealTarget(meal)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenFulfillmentModal={() => setIsFulfillmentModalOpen(true)}
      />

      {/* Modals & Drawers */}
      <FulfillmentModal
        isOpen={isFulfillmentModalOpen}
        onClose={() => setIsFulfillmentModalOpen(false)}
        currentDetails={fulfillment}
        onSave={handleSaveFulfillment}
        deliveryConfig={deliveryConfig}
        isMandatory={!fulfillment}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        fulfillment={fulfillment}
        deliveryConfig={deliveryConfig}
        onUpdateQuantity={handleUpdateCartQuantity}
        onClearCart={handleClearCart}
        onOpenFulfillmentModal={() => {
          setIsCartOpen(false);
          setIsFulfillmentModalOpen(true);
        }}
        onCheckout={handleCheckout}
        isOpenStatus={openStatus}
      />

      <MealRatingModal
        meal={ratingMealTarget}
        reviews={reviews}
        isOpen={!!ratingMealTarget}
        onClose={() => setRatingMealTarget(null)}
        onSubmitReview={handleSubmitReview}
      />

      <ClosedNoticeModal
        isOpen={isClosedNoticeOpen}
        onClose={() => setIsClosedNoticeOpen(false)}
        reason={openStatus.reason}
        config={operatingConfig}
      />

      <CustomerOrdersModal
        isOpen={isCustomerOrdersOpen}
        onClose={() => setIsCustomerOrdersOpen(false)}
        orders={orders}
        adminPhone={securityConfig.notificationPhones?.[0] || securityConfig.authorizedPhones[0] || '0551565085'}
      />

      <AdminLoginModal
        isOpen={isAdminLoginModalOpen}
        onClose={() => setIsAdminLoginModalOpen(false)}
        config={securityConfig}
        onSuccessLogin={handleAdminLoginSuccess}
      />
    </div>
  );
}
