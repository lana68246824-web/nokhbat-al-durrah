import React, { useState, useEffect, useRef } from 'react';
import {
  ShoppingBag,
  Clock,
  Utensils,
  Star,
  Shield,
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  AlertTriangle,
  LogOut,
  Truck,
  Store,
  Phone,
  Lock,
  Megaphone,
  CheckCircle,
  AlertCircle,
  Eye,
  EyeOff,
  MapPin,
  Sparkles,
  MessageSquare,
  Volume2,
  Bell,
  Send
} from 'lucide-react';

import {
  Order,
  OrderStatus,
  Meal,
  MealReview,
  AdminSecurityConfig,
  PromoBannerConfig,
  OperatingConfig,
  DaySchedule,
  DeliveryConfig,
  NeighborhoodRule
} from '../types';

import { formatCurrency, cleanPhoneNumber, normalizeArabicNumerals } from '../utils/numberUtils';
import { getAdminWhatsAppUrl, playOrderAlertSound, sendBrowserOrderNotification } from '../utils/notificationUtils';

interface AdminDashboardProps {
  orders: Order[];
  meals: Meal[];
  categories: string[];
  reviews: MealReview[];
  securityConfig: AdminSecurityConfig;
  promoBanner: PromoBannerConfig;
  operatingConfig: OperatingConfig;
  deliveryConfig: DeliveryConfig;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onDeleteOrder?: (orderId: string) => void;
  onClearAllOrders?: () => void;
  onSaveMeals: (meals: Meal[]) => void;
  onSaveCategories: (categories: string[]) => void;
  onDeleteReview: (reviewId: string) => void;
  onSaveSecurityConfig: (config: AdminSecurityConfig) => void;
  onSavePromoBanner: (promo: PromoBannerConfig) => void;
  onSaveOperatingConfig: (operating: OperatingConfig) => void;
  onSaveDeliveryConfig: (delivery: DeliveryConfig) => void;
  onLogout: () => void;
}

type TabType = 'orders' | 'menu' | 'delivery' | 'hours' | 'reviews' | 'security';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  orders,
  meals,
  categories,
  reviews,
  securityConfig,
  promoBanner,
  operatingConfig,
  deliveryConfig,
  onUpdateOrderStatus,
  onDeleteOrder,
  onClearAllOrders,
  onSaveMeals,
  onSaveCategories,
  onDeleteReview,
  onSaveSecurityConfig,
  onSavePromoBanner,
  onSaveOperatingConfig,
  onSaveDeliveryConfig,
  onLogout
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('orders');
  const [orderFilter, setOrderFilter] = useState<string>('all');
  const [deletingOrderTarget, setDeletingOrderTarget] = useState<string | null>(null);
  const [isConfirmingClearAllOrders, setIsConfirmingClearAllOrders] = useState<boolean>(false);
  const [newOrderAlert, setNewOrderAlert] = useState<Order | null>(null);
  const prevOrdersCountRef = useRef<number>(orders.length);

  // Trigger sound chime & notification when a new order arrives
  useEffect(() => {
    if (orders.length > prevOrdersCountRef.current) {
      const newestOrder = orders[0];
      if (newestOrder) {
        setNewOrderAlert(newestOrder);
        playOrderAlertSound();
        sendBrowserOrderNotification(newestOrder);
      }
    }
    prevOrdersCountRef.current = orders.length;
  }, [orders]);

  // Security tab state
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [securityMessage, setSecurityMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [phonesList, setPhonesList] = useState<string[]>(securityConfig.authorizedPhones);
  const [newPhoneInput, setNewPhoneInput] = useState('');

  // Category management local state
  const [newCategoryInput, setNewCategoryInput] = useState('');
  const [editingCategoryOldName, setEditingCategoryOldName] = useState<string | null>(null);
  const [editingCategoryNewName, setEditingCategoryNewName] = useState('');
  const [categoryMessage, setCategoryMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [deletingCategoryTarget, setDeletingCategoryTarget] = useState<string | null>(null);

  // Operating state
  const [emergencyClosed, setEmergencyClosed] = useState(operatingConfig.isEmergencyClosed);
  const [schedules, setSchedules] = useState(operatingConfig.schedules);
  const [operatingMessage, setOperatingMessage] = useState<string>('');

  // Promo Banner local state
  const [promoForm, setPromoForm] = useState<PromoBannerConfig>(promoBanner);
  const [promoMessage, setPromoMessage] = useState<string>('');

  // Menu Form Modal state
  const [isMealModalOpen, setIsMealModalOpen] = useState(false);
  const [editingMeal, setEditingMeal] = useState<Meal | null>(null);
  const [mealForm, setMealForm] = useState<Omit<Meal, 'id'>>({
    title: '',
    description: '',
    price: 35,
    category: 'الوجبات الرئيسية',
    imageUrl: '',
    isAvailable: true
  });

  // Deleting Meal state (replaces native window.confirm)
  const [deletingMealTarget, setDeletingMealTarget] = useState<Meal | null>(null);

  // Delivery Rules local state
  const [deliveryForm, setDeliveryForm] = useState<DeliveryConfig>(deliveryConfig);
  const [deliveryMessage, setDeliveryMessage] = useState<string>('');
  const [isNeighborhoodModalOpen, setIsNeighborhoodModalOpen] = useState(false);
  const [editingRule, setEditingRule] = useState<NeighborhoodRule | null>(null);
  const [ruleForm, setRuleForm] = useState<Omit<NeighborhoodRule, 'id'>>({
    neighborhoodName: '',
    minOrder: 40,
    deliveryFee: 15,
    isDeliveryAvailable: true
  });

  // Filtered orders
  const filteredOrders = orders.filter(o => {
    if (orderFilter === 'all') return true;
    return o.status === orderFilter;
  });

  // Security: Save Password
  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setSecurityMessage(null);

    const normPass = normalizeArabicNumerals(newPassword);
    const normConf = normalizeArabicNumerals(confirmPassword);

    if (!normPass || normPass.length < 4) {
      setSecurityMessage({ type: 'error', text: 'كلمة المرور يجب أن تتكون من 4 خانات على الأقل' });
      return;
    }
    if (normPass !== normConf) {
      setSecurityMessage({ type: 'error', text: 'كلمتا المرور غير متطابقتين' });
      return;
    }

    onSaveSecurityConfig({
      ...securityConfig,
      password: normPass,
      authorizedPhones: phonesList
    });

    setSecurityMessage({ type: 'success', text: 'تم تحديث كلمة المرور بنجاح!' });
    setNewPassword('');
    setConfirmPassword('');
  };

  // Security: Add Phone
  const handleAddPhone = () => {
    setSecurityMessage(null);
    const cleaned = cleanPhoneNumber(newPhoneInput);

    if (!cleaned || cleaned.length < 8) {
      setSecurityMessage({ type: 'error', text: 'يرجى إدخال رقم جوال صحيح' });
      return;
    }

    if (phonesList.length >= 5) {
      setSecurityMessage({ type: 'error', text: 'تم الوصول للحد الأقصى المسموح به (5 أرقام مدراء كحد أقصى)' });
      return;
    }

    if (phonesList.includes(cleaned)) {
      setSecurityMessage({ type: 'error', text: 'هذا الرقم مضاف بالفعل ضمن قائمة المدراء' });
      return;
    }

    const updated = [...phonesList, cleaned];
    setPhonesList(updated);
    onSaveSecurityConfig({ ...securityConfig, authorizedPhones: updated });
    setNewPhoneInput('');
    setSecurityMessage({ type: 'success', text: 'تمت إضافة رقم المدير بنجاح' });
  };

  // Security: Remove Phone
  const handleRemovePhone = (phoneToRemove: string) => {
    if (phonesList.length <= 1) {
      setSecurityMessage({ type: 'error', text: 'يجب الإبقاء على رقم مدير واحد على الأقل بالنظام' });
      return;
    }
    const updated = phonesList.filter(p => p !== phoneToRemove);
    setPhonesList(updated);
    onSaveSecurityConfig({ ...securityConfig, authorizedPhones: updated });
    setSecurityMessage({ type: 'success', text: 'تم حذف الرقم من قائمة المدراء' });
  };

  // Category Handlers
  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    setCategoryMessage(null);
    const trimmed = newCategoryInput.trim();
    if (!trimmed) return;
    if (categories.includes(trimmed)) {
      setCategoryMessage({ type: 'error', text: 'هذه الفئة موجودة بالفعل في المنيو' });
      return;
    }
    const updated = [...categories, trimmed];
    onSaveCategories(updated);
    setNewCategoryInput('');
    setCategoryMessage({ type: 'success', text: `تمت إضافة فئة "${trimmed}" بنجاح!` });
    setTimeout(() => setCategoryMessage(null), 3000);
  };

  const handleStartRenameCategory = (catName: string) => {
    setCategoryMessage(null);
    setEditingCategoryOldName(catName);
    setEditingCategoryNewName(catName);
  };

  const handleConfirmRenameCategory = () => {
    if (!editingCategoryOldName) return;
    setCategoryMessage(null);
    const trimmed = editingCategoryNewName.trim();
    if (!trimmed || trimmed === editingCategoryOldName) {
      setEditingCategoryOldName(null);
      return;
    }
    if (categories.includes(trimmed)) {
      setCategoryMessage({ type: 'error', text: 'اسم الفئة الجديد مكرر وموجود بالفعل' });
      return;
    }

    // Update categories array
    const updatedCategories = categories.map(c => c === editingCategoryOldName ? trimmed : c);
    onSaveCategories(updatedCategories);

    // Update meals that belong to this category
    const updatedMeals = meals.map(m => m.category === editingCategoryOldName ? { ...m, category: trimmed } : m);
    onSaveMeals(updatedMeals);

    setEditingCategoryOldName(null);
    setCategoryMessage({ type: 'success', text: `تم تعديل الفئة إلى "${trimmed}" بنجاح` });
    setTimeout(() => setCategoryMessage(null), 3000);
  };

  const handleDeleteCategoryRequest = (catToDelete: string) => {
    setCategoryMessage(null);
    if (categories.length <= 1) {
      setCategoryMessage({ type: 'error', text: 'يجب الإبقاء على فئة واحدة على الأقل في المنيو' });
      return;
    }
    setDeletingCategoryTarget(catToDelete);
  };

  const handleConfirmDeleteCategory = () => {
    if (!deletingCategoryTarget) return;
    const catToDelete = deletingCategoryTarget;

    if (categories.length <= 1) {
      setCategoryMessage({ type: 'error', text: 'يجب الإبقاء على فئة واحدة على الأقل في المنيو' });
      setDeletingCategoryTarget(null);
      return;
    }

    const remainingCategories = categories.filter(c => c !== catToDelete);
    onSaveCategories(remainingCategories);

    const fallbackCat = remainingCategories[0] || 'الوجبات الرئيسية';
    const updatedMeals = meals.map(m => m.category === catToDelete ? { ...m, category: fallbackCat } : m);
    onSaveMeals(updatedMeals);

    setDeletingCategoryTarget(null);
    setCategoryMessage({ type: 'success', text: `تم حذف فئة "${catToDelete}" ونقل وجباتها إلى "${fallbackCat}" بنجاح` });
    setTimeout(() => setCategoryMessage(null), 3000);
  };

  // Operating Hours: Toggle emergency
  const handleToggleEmergency = () => {
    const newStatus = !emergencyClosed;
    setEmergencyClosed(newStatus);
    const updated = { ...operatingConfig, isEmergencyClosed: newStatus, schedules };
    onSaveOperatingConfig(updated);
    setOperatingMessage(newStatus ? 'تم تفعيل إغلاق الطوارئ الفوري بنجاح' : 'تم إلغاء إغلاق الطوارئ وإعادة الفتح');
    setTimeout(() => setOperatingMessage(''), 3000);
  };

  // Save schedules
  const handleSaveSchedules = () => {
    const updated = { isEmergencyClosed: emergencyClosed, schedules };
    onSaveOperatingConfig(updated);
    setOperatingMessage('تم حفظ جدول أوقات العمل بنجاح');
    setTimeout(() => setOperatingMessage(''), 3000);
  };

  // Save Promo Banner
  const handleSavePromoBanner = (e: React.FormEvent) => {
    e.preventDefault();
    onSavePromoBanner(promoForm);
    setPromoMessage('تم تحديث بنر العروض بنجاح!');
    setTimeout(() => setPromoMessage(''), 3000);
  };

  // Save Meal
  const handleSaveMeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mealForm.title.trim()) return;

    let updatedMeals: Meal[];
    if (editingMeal) {
      updatedMeals = meals.map(m => m.id === editingMeal.id ? { ...m, ...mealForm } : m);
    } else {
      const newMeal: Meal = {
        ...mealForm,
        id: 'meal_' + Date.now(),
        imageUrl: mealForm.imageUrl.trim() || 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800'
      };
      updatedMeals = [newMeal, ...meals];
    }

    onSaveMeals(updatedMeals);
    setIsMealModalOpen(false);
    setEditingMeal(null);
  };

  // Delete Meal Confirmation Action
  const handleConfirmDeleteMeal = () => {
    if (deletingMealTarget) {
      const updated = meals.filter(m => m.id !== deletingMealTarget.id);
      onSaveMeals(updated);
      setDeletingMealTarget(null);
    }
  };

  // Toggle meal availability
  const handleToggleMealAvailable = (mealId: string) => {
    const updated = meals.map(m => m.id === mealId ? { ...m, isAvailable: !m.isAvailable } : m);
    onSaveMeals(updated);
  };

  // Save Default Delivery Config
  const handleSaveDefaultDelivery = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveDeliveryConfig(deliveryForm);
    setDeliveryMessage('تم حفظ الإعدادات العامة لرسوم وحدود التوصيل بنجاح!');
    setTimeout(() => setDeliveryMessage(''), 3000);
  };

  // Save Neighborhood Rule (Add/Edit)
  const handleSaveNeighborhoodRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ruleForm.neighborhoodName.trim()) return;

    let updatedRules: NeighborhoodRule[];
    if (editingRule) {
      updatedRules = deliveryForm.neighborhoodRules.map(r => r.id === editingRule.id ? { ...r, ...ruleForm } : r);
    } else {
      const newRule: NeighborhoodRule = {
        ...ruleForm,
        id: 'nr_' + Date.now()
      };
      updatedRules = [newRule, ...deliveryForm.neighborhoodRules];
    }

    const updatedConfig: DeliveryConfig = {
      ...deliveryForm,
      neighborhoodRules: updatedRules
    };

    setDeliveryForm(updatedConfig);
    onSaveDeliveryConfig(updatedConfig);
    setIsNeighborhoodModalOpen(false);
    setEditingRule(null);
    setDeliveryMessage('تم حفظ قاعدة الحي بنجاح!');
    setTimeout(() => setDeliveryMessage(''), 3000);
  };

  // Delete Neighborhood Rule
  const handleDeleteNeighborhoodRule = (ruleId: string) => {
    const updatedRules = deliveryForm.neighborhoodRules.filter(r => r.id !== ruleId);
    const updatedConfig: DeliveryConfig = {
      ...deliveryForm,
      neighborhoodRules: updatedRules
    };
    setDeliveryForm(updatedConfig);
    onSaveDeliveryConfig(updatedConfig);
    setDeliveryMessage('تم حذف قاعدة الحي المحددة');
    setTimeout(() => setDeliveryMessage(''), 3000);
  };

  // Toggle Neighborhood Delivery Availability
  const handleToggleNeighborhoodAvailable = (ruleId: string) => {
    const updatedRules = deliveryForm.neighborhoodRules.map(r =>
      r.id === ruleId ? { ...r, isDeliveryAvailable: !r.isDeliveryAvailable } : r
    );
    const updatedConfig: DeliveryConfig = {
      ...deliveryForm,
      neighborhoodRules: updatedRules
    };
    setDeliveryForm(updatedConfig);
    onSaveDeliveryConfig(updatedConfig);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 font-['Cairo',sans-serif] dir-rtl text-right pb-12">
      {/* Top Navbar */}
      <header className="bg-amber-950 text-amber-50 shadow-md border-b border-amber-800">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-amber-950 font-bold flex items-center justify-center">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold font-['Tajawal',sans-serif]">لوحة تحكم إدارة "مطعم نخبة الدرة"</h1>
              <span className="text-xs text-amber-300">مرحباً بك، النظام متصل وجاهز</span>
            </div>
          </div>

          <button
            onClick={onLogout}
            className="flex items-center gap-1.5 bg-rose-900/80 hover:bg-rose-800 text-rose-100 px-3 py-1.5 rounded-xl border border-rose-700 transition-colors text-xs font-bold cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>خروج الإدارة</span>
          </button>
        </div>
      </header>

      {/* Main Tabs Header */}
      <div className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-2 overflow-x-auto py-2 scrollbar-none">
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'orders'
                ? 'bg-amber-900 text-amber-100 shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>إدارة الطلبات ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('menu')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'menu'
                ? 'bg-amber-900 text-amber-100 shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Utensils className="w-4 h-4" />
            <span>المنيو والعروض</span>
          </button>

          <button
            onClick={() => setActiveTab('delivery')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'delivery'
                ? 'bg-amber-900 text-amber-100 shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Truck className="w-4 h-4" />
            <span>رسوم وحدود الأحياء ({deliveryConfig.neighborhoodRules.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('hours')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'hours'
                ? 'bg-amber-900 text-amber-100 shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>أوقات العمل والطوارئ</span>
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'reviews'
                ? 'bg-amber-900 text-amber-100 shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Star className="w-4 h-4" />
            <span>إدارة التقييمات ({reviews.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('security')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'security'
                ? 'bg-amber-900 text-amber-100 shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Lock className="w-4 h-4" />
            <span>إعدادات الأمان والمدراء</span>
          </button>
        </div>
      </div>

      {/* Main Tab Views Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* ==================== TAB 1: ORDER MANAGEMENT ==================== */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            {/* New Incoming Order Alert Popup Banner */}
            {newOrderAlert && (
              <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white p-4 rounded-2xl shadow-xl flex flex-wrap items-center justify-between gap-3 animate-bounce-short border-2 border-emerald-300">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white text-emerald-700 flex items-center justify-center font-bold shrink-0 shadow-md">
                    <Bell className="w-6 h-6 animate-spin" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm sm:text-base">🔔 وصل طلب جديد الآن #{newOrderAlert.id}!</h3>
                    <p className="text-xs text-emerald-100 font-semibold">
                      من العميل: {newOrderAlert.customerName} | الإجمالي: {formatCurrency(newOrderAlert.total)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={getAdminWhatsAppUrl(newOrderAlert, phonesList[0] || '0551565085')}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-2 bg-emerald-900 hover:bg-emerald-950 text-emerald-100 rounded-xl font-bold text-xs transition-colors shadow-sm flex items-center gap-1.5"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-400" />
                    <span>إرسال إشعار الواتساب للجهة</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setNewOrderAlert(null)}
                    className="p-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                  >
                    موافق
                  </button>
                </div>
              </div>
            )}

            {/* Auto-cleanup notification banner */}
            <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-2xl flex flex-wrap items-center justify-between gap-3 text-xs text-amber-950 font-bold">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-800 shrink-0 animate-pulse" />
                <span>تنظيف تلقائي: تنحذف الطلبات تلقائياً من قائمة المدراء بعد مرور 1 ساعة على إغلاق المطعم.</span>
              </div>
              {orders.length > 0 && onClearAllOrders && (
                <button
                  type="button"
                  onClick={() => setIsConfirmingClearAllOrders(true)}
                  className="px-3 py-1.5 bg-rose-100 hover:bg-rose-200 text-rose-900 border border-rose-300 rounded-xl font-bold transition-all cursor-pointer flex items-center gap-1 shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5 text-rose-700" />
                  <span>مسح جميع الطلبات الآن</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
              <div>
                <h2 className="text-lg font-bold text-slate-800">إدارة الطلبات الواردة</h2>
                <p className="text-xs text-slate-500">متابعة حالة الطلبات، والموافقة على جاهزية التوصيل أو الاستلام</p>
              </div>

              {/* Filter */}
              <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl text-xs font-bold overflow-x-auto">
                {['all', 'pending', 'preparing', 'ready_for_delivery', 'ready_for_pickup', 'completed', 'cancelled'].map((f) => (
                  <button
                    key={f}
                    onClick={() => setOrderFilter(f)}
                    className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                      orderFilter === f
                        ? 'bg-amber-600 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {f === 'all' && 'الكل'}
                    {f === 'pending' && 'بانتظار التأكيد'}
                    {f === 'preparing' && 'قيد التحضير'}
                    {f === 'ready_for_delivery' && 'جاهز للتوصيل'}
                    {f === 'ready_for_pickup' && 'جاهز للاستلام'}
                    {f === 'completed' && 'مكتمل'}
                    {f === 'cancelled' && 'ملغي'}
                  </button>
                ))}
              </div>
            </div>

            {filteredOrders.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-sm space-y-2">
                <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto" />
                <p className="font-bold text-slate-600 text-sm">لا توجد طلبات متطابقة مع التصفية الحالية</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredOrders.map((ord) => (
                  <div key={ord.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow p-5 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                        <div className="flex items-center gap-2">
                          <div>
                            <span className="font-mono font-bold text-amber-950 text-base">{ord.id}</span>
                            <span className="text-[11px] text-slate-400 block font-mono">
                              {new Date(ord.createdAt).toLocaleTimeString('ar-SA')} - {new Date(ord.createdAt).toLocaleDateString('ar-SA')}
                            </span>
                          </div>
                          {onDeleteOrder && (
                            <button
                              type="button"
                              onClick={() => setDeletingOrderTarget(ord.id)}
                              className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer mr-1"
                              title="حذف الطلب"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                          {ord.fulfillmentType === 'delivery' ? 'توصيل للحي' : 'استلام من الفرع'}
                        </span>
                      </div>

                      {/* Customer Info */}
                      <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1 text-xs">
                        <div className="flex items-center justify-between text-slate-800">
                          <span className="font-bold">اسم العميل:</span>
                          <span className="font-semibold">{ord.customerName || ord.recipientName || 'عميل نخبة الدرة'}</span>
                        </div>
                        <div className="flex items-center justify-between text-slate-800">
                          <span className="font-bold">الجوال:</span>
                          <span className="font-mono font-bold text-amber-900" dir="ltr">{ord.phone}</span>
                        </div>
                        {ord.fulfillmentType === 'delivery' && (
                          <div className="flex items-center justify-between text-slate-800">
                            <span className="font-bold text-emerald-700">اسم الحي:</span>
                            <span className="font-bold text-emerald-800">{ord.neighborhood}</span>
                          </div>
                        )}
                        {ord.fulfillmentType === 'pickup' && (
                          <div className="flex items-center justify-between text-slate-800">
                            <span className="font-bold text-amber-700">اسم المستلم:</span>
                            <span className="font-bold text-amber-800">{ord.recipientName}</span>
                          </div>
                        )}
                      </div>

                      {/* Meal Items */}
                      <div className="space-y-1 bg-amber-50/40 p-2.5 rounded-xl border border-amber-100 text-xs">
                        {ord.items.map((it, idx) => (
                          <div key={idx} className="flex justify-between text-slate-700">
                            <span>{it.meal.title} x{it.quantity}</span>
                            <span className="font-mono font-bold">{formatCurrency(it.meal.price * it.quantity)}</span>
                          </div>
                        ))}
                      </div>

                      {ord.notes && (
                        <p className="text-[11px] text-slate-600 bg-amber-50 p-2 rounded-lg border border-amber-200">
                          <strong>ملاحظة العميل:</strong> {ord.notes}
                        </p>
                      )}

                      <div className="flex justify-between items-center text-sm font-extrabold text-slate-900 pt-1">
                        <span>إجمالي المجموع:</span>
                        <span className="font-mono text-amber-800 text-base">{formatCurrency(ord.total)}</span>
                      </div>

                      {/* WhatsApp Phone Notification Button */}
                      <a
                        href={getAdminWhatsAppUrl(ord, phonesList[0] || '0551565085')}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <MessageSquare className="w-4 h-4 text-emerald-600" />
                        <span>إرسال تفاصيل الطلب للجوال عبر الواتساب</span>
                      </a>
                    </div>

                    {/* Explicit Action Control Buttons required by User Prompt */}
                    <div className="space-y-2 border-t border-slate-100 pt-3">
                      <span className="text-[11px] text-slate-500 font-bold block mb-1">
                        حالة الطلب الحالية: {ord.status} - تحديث الحالة:
                      </span>

                      <div className="grid grid-cols-2 gap-2 text-xs font-bold">
                        {/* Preparation button */}
                        <button
                          onClick={() => onUpdateOrderStatus(ord.id, 'preparing')}
                          className={`p-2 rounded-xl border transition-all cursor-pointer ${
                            ord.status === 'preparing'
                              ? 'bg-blue-600 text-white border-blue-700 shadow-sm'
                              : 'bg-blue-50 text-blue-800 border-blue-200 hover:bg-blue-100'
                          }`}
                        >
                          قيد التحضير
                        </button>

                        {/* Explicit Buttons based on fulfillment type */}
                        {ord.fulfillmentType === 'delivery' ? (
                          <button
                            onClick={() => onUpdateOrderStatus(ord.id, 'ready_for_delivery')}
                            className={`p-2 rounded-xl border transition-all cursor-pointer ${
                              ord.status === 'ready_for_delivery'
                                ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                                : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                            }`}
                          >
                            🚚 جاهز للتوصيل
                          </button>
                        ) : (
                          <button
                            onClick={() => onUpdateOrderStatus(ord.id, 'ready_for_pickup')}
                            className={`p-2 rounded-xl border transition-all cursor-pointer ${
                              ord.status === 'ready_for_pickup'
                                ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                                : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                            }`}
                          >
                            🛍️ جاهز للاستلام
                          </button>
                        )}

                        <button
                          onClick={() => onUpdateOrderStatus(ord.id, 'completed')}
                          className={`p-2 rounded-xl border transition-all cursor-pointer ${
                            ord.status === 'completed'
                              ? 'bg-slate-800 text-white border-slate-900'
                              : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                          }`}
                        >
                          تم التسليم (مكتمل)
                        </button>

                        <button
                          onClick={() => onUpdateOrderStatus(ord.id, 'cancelled')}
                          className={`p-2 rounded-xl border transition-all cursor-pointer ${
                            ord.status === 'cancelled'
                              ? 'bg-rose-600 text-white border-rose-700'
                              : 'bg-rose-50 text-rose-800 border-rose-200 hover:bg-rose-100'
                          }`}
                        >
                          إلغاء الطلب
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 2: MENU & PROMO BANNER MANAGEMENT ==================== */}
        {activeTab === 'menu' && (
          <div className="space-y-8">
            {/* Section 1: Promo Banner Settings */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <Megaphone className="w-5 h-5 text-amber-600" />
                  <h2 className="text-base font-bold text-slate-800">إدارة بنر العروض الترويجي (Promo Banner)</h2>
                </div>
                <span className="text-xs text-slate-500">يظهر أعلى الواجهة للزبائن عند التفعيل</span>
              </div>

              {promoMessage && (
                <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 p-3 rounded-xl text-xs font-bold">
                  {promoMessage}
                </div>
              )}

              <form onSubmit={handleSavePromoBanner} className="space-y-4">
                <div className="flex items-center gap-3">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={promoForm.isEnabled}
                      onChange={(e) => setPromoForm({ ...promoForm, isEnabled: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-600"></div>
                  </label>
                  <span className="text-sm font-bold text-slate-800">
                    {promoForm.isEnabled ? 'البنر الترويجي مفعل ومظهر للزبائن' : 'البنر الترويجي مخفي الآن'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">عنوان العرض الرئيسي</label>
                    <input
                      type="text"
                      value={promoForm.title}
                      onChange={(e) => setPromoForm({ ...promoForm, title: e.target.value })}
                      placeholder="مثال: 🔥 خصم 20% على المشويات"
                      className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">تفاصيل العرض التوضيحية</label>
                    <input
                      type="text"
                      value={promoForm.subtitle}
                      onChange={(e) => setPromoForm({ ...promoForm, subtitle: e.target.value })}
                      placeholder="مثال: لفترة محدودة لجميع الأحياء!"
                      className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs font-bold text-slate-700">رابط صورة العرض الترويجي (اختياري)</label>
                      {promoForm.imageUrl && (
                        <button
                          type="button"
                          onClick={() => setPromoForm({ ...promoForm, imageUrl: '' })}
                          className="text-[11px] text-rose-600 hover:text-rose-800 font-bold cursor-pointer"
                        >
                          إزالة الصورة
                        </button>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <input
                        type="text"
                        value={promoForm.imageUrl || ''}
                        onChange={(e) => setPromoForm({ ...promoForm, imageUrl: e.target.value })}
                        placeholder="https://..."
                        className="flex-1 px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-mono"
                      />
                      {promoForm.imageUrl && (
                        <div className="w-12 h-12 rounded-xl overflow-hidden border border-amber-300 shrink-0 bg-slate-100">
                          <img
                            src={promoForm.imageUrl}
                            alt="معاينة العرض"
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">يمكنك إدخال رابط صورة مباشرة لتظهر بجانب بنر العرض الترويجي للعملاء.</p>
                  </div>
                </div>

                <button
                  type="submit"
                  className="bg-amber-700 hover:bg-amber-800 text-white font-bold py-2 px-4 rounded-xl text-xs transition-colors cursor-pointer"
                >
                  حفظ إعدادات العرض
                </button>
              </form>
            </div>

            {/* Section 2: Category Management */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
                  <Utensils className="w-5 h-5 text-amber-700" />
                  <span>إدارة فئات وأقسام القائمة ({categories.length})</span>
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  يمكنك إضافة فئات جديدة للمنيو، أو إعادة تسمية الفئات الحالية (سيتم تحديث الوجبات تلقائياً)، أو حذف أي فئة.
                </p>
              </div>

              {categoryMessage && (
                <div className={`p-3 rounded-xl border text-xs font-bold ${
                  categoryMessage.type === 'success'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-rose-50 border-rose-200 text-rose-800'
                }`}>
                  {categoryMessage.text}
                </div>
              )}

              {/* Add New Category Form */}
              <form onSubmit={handleAddCategory} className="flex items-center gap-2 max-w-md">
                <input
                  type="text"
                  value={newCategoryInput}
                  onChange={(e) => setNewCategoryInput(e.target.value)}
                  placeholder="أدخل اسم فئة جديدة (مثال: الحلويات الشرقية)"
                  className="flex-1 px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800"
                />
                <button
                  type="submit"
                  className="bg-amber-700 hover:bg-amber-800 text-white font-bold px-4 py-2 rounded-xl text-xs transition-colors cursor-pointer shrink-0 shadow-sm flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" />
                  <span>إضافة الفئة</span>
                </button>
              </form>

              {/* Categories Pills Grid */}
              <div className="flex flex-wrap gap-2.5 pt-2">
                {categories.map((cat) => {
                  const mealCount = meals.filter(m => m.category === cat).length;
                  const isEditingThis = editingCategoryOldName === cat;

                  return (
                    <div
                      key={cat}
                      className="bg-slate-50 border border-slate-200 hover:border-amber-300 rounded-xl px-3 py-2 flex items-center gap-2 shadow-2xs transition-all"
                    >
                      {isEditingThis ? (
                        <div className="flex items-center gap-1">
                          <input
                            type="text"
                            value={editingCategoryNewName}
                            onChange={(e) => setEditingCategoryNewName(e.target.value)}
                            className="px-2 py-1 bg-white border border-amber-400 rounded-lg text-xs font-bold w-32"
                            autoFocus
                          />
                          <button
                            type="button"
                            onClick={handleConfirmRenameCategory}
                            className="p-1 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 cursor-pointer"
                            title="حفظ الاسم الجديد"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingCategoryOldName(null)}
                            className="p-1 bg-slate-200 text-slate-600 rounded-md hover:bg-slate-300 cursor-pointer"
                            title="إلغاء"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <>
                          <span className="text-xs font-bold text-slate-800">{cat}</span>
                          <span className="bg-amber-100 text-amber-900 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full">
                            {mealCount} وجبات
                          </span>

                          <div className="flex items-center gap-1 border-r border-slate-200 pr-1.5 mr-1">
                            <button
                              type="button"
                              onClick={() => handleStartRenameCategory(cat)}
                              className="p-1 text-slate-500 hover:text-amber-700 hover:bg-amber-50 rounded cursor-pointer"
                              title="تعديل اسم الفئة"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDeleteCategoryRequest(cat)}
                              className="p-1 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded cursor-pointer"
                              title="حذف الفئة"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Section 3: Meal Management */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h2 className="text-base font-bold text-slate-800">قائمة الوجبات والمأكولات ({meals.length})</h2>
                  <p className="text-xs text-slate-500">إضافة وجبة جديدة، تعديل الأسعار والصور أو إيقاف التوفر</p>
                </div>

                <button
                  onClick={() => {
                    setEditingMeal(null);
                    setMealForm({
                      title: '',
                      description: '',
                      price: 45,
                      category: 'الوجبات الرئيسية',
                      imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800',
                      isAvailable: true
                    });
                    setIsMealModalOpen(true);
                  }}
                  className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-3.5 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>إضافة وجبة جديدة</span>
                </button>
              </div>

              {/* Meals Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {meals.map((meal) => (
                  <div key={meal.id} className="border border-slate-200 rounded-xl p-3 bg-slate-50 flex items-center justify-between gap-3">
                    <img src={meal.imageUrl} alt={meal.title} className="w-16 h-16 rounded-xl object-cover shrink-0 border" />

                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-xs text-slate-800 truncate">{meal.title}</h4>
                      <p className="text-[11px] text-slate-500 font-semibold">{meal.category}</p>
                      <span className="text-xs font-mono font-bold text-amber-900">{formatCurrency(meal.price)}</span>
                    </div>

                    <div className="flex flex-col items-end gap-1.5 shrink-0">
                      <button
                        onClick={() => handleToggleMealAvailable(meal.id)}
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-md cursor-pointer ${
                          meal.isAvailable ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {meal.isAvailable ? 'متاح' : 'غير متاح'}
                      </button>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => {
                            setEditingMeal(meal);
                            setMealForm({
                              title: meal.title,
                              description: meal.description,
                              price: meal.price,
                              category: meal.category,
                              imageUrl: meal.imageUrl,
                              isAvailable: meal.isAvailable
                            });
                            setIsMealModalOpen(true);
                          }}
                          className="p-1 bg-white border border-slate-300 rounded text-slate-700 hover:bg-slate-100 cursor-pointer"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => setDeletingMealTarget(meal)}
                          className="p-1 bg-white border border-rose-300 rounded text-rose-600 hover:bg-rose-50 cursor-pointer"
                          title="حذف الوجبة"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 3: DELIVERY & NEIGHBORHOOD RULES ==================== */}
        {activeTab === 'delivery' && (
          <div className="space-y-8">
            {/* Section 1: Default Delivery Config */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <Truck className="w-5 h-5 text-amber-600" />
                  <h2 className="text-base font-bold text-slate-800">الإعدادات العامة لرسوم والحد الأدنى للتوصيل</h2>
                </div>
                <span className="text-xs text-slate-500">تطبق تلقائياً على الأحياء التي ليس لها قاعدة مخصصة</span>
              </div>

              {deliveryMessage && (
                <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 p-3 rounded-xl text-xs font-bold">
                  {deliveryMessage}
                </div>
              )}

              <form onSubmit={handleSaveDefaultDelivery} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">الحد الأدنى الافتراضي للطلب (ر.س)</label>
                  <input
                    type="number"
                    min="0"
                    value={deliveryForm.defaultMinOrder}
                    onChange={(e) => setDeliveryForm({ ...deliveryForm, defaultMinOrder: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800 font-mono"
                    required
                  />
                  <p className="text-[11px] text-slate-500 mt-1">أي حي غير مضاف له حد مخصص سيتطبق عليه هذا المبلغ كحد أدنى للطلب.</p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">رسوم التوصيل الافتراضية (ر.س)</label>
                  <input
                    type="number"
                    min="0"
                    value={deliveryForm.defaultDeliveryFee}
                    onChange={(e) => setDeliveryForm({ ...deliveryForm, defaultDeliveryFee: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800 font-mono"
                    required
                  />
                  <p className="text-[11px] text-slate-500 mt-1">رسوم التوصيل العادية لجميع الأحياء.</p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1 text-emerald-900 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    حد التوصيل المجاني (ر.س)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={deliveryForm.freeDeliveryThreshold ?? 0}
                    onChange={(e) => setDeliveryForm({ ...deliveryForm, freeDeliveryThreshold: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 bg-emerald-50/60 border border-emerald-300 rounded-xl text-xs font-bold text-emerald-900 font-mono"
                    required
                  />
                  <p className="text-[11px] text-emerald-800 mt-1 font-semibold">إذا تجاوز الطلب هذا المبلغ يكون التوصيل مجانياً (أدخل 0 للتعطيل).</p>
                </div>

                <div className="md:col-span-3 pt-2">
                  <button
                    type="submit"
                    className="bg-amber-700 hover:bg-amber-800 text-white font-bold py-2.5 px-5 rounded-xl text-xs transition-colors cursor-pointer shadow-sm"
                  >
                    حفظ إعدادات وحدود التوصيل
                  </button>
                </div>
              </form>
            </div>

            {/* Section 2: Custom Neighborhood Rules */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-amber-600" />
                    <span>قواعد وحدود الأحياء المخصصة ({deliveryForm.neighborhoodRules.length})</span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    تستطيع هنا تحديد حد أدنى مخصص لحي معين (مثلاً: جعل حي الياسمين حده الأدنى 50 ر.س بدلاً من 35 ر.س)، أو تعديل رسوم التوصيل للحي، أو إيقاف التوصيل له بالكامل.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setEditingRule(null);
                    setRuleForm({
                      neighborhoodName: '',
                      minOrder: deliveryForm.defaultMinOrder,
                      deliveryFee: deliveryForm.defaultDeliveryFee,
                      isDeliveryAvailable: true
                    });
                    setIsNeighborhoodModalOpen(true);
                  }}
                  className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-3.5 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>إضافة حي مخصص جديد</span>
                </button>
              </div>

              {deliveryForm.neighborhoodRules.length === 0 ? (
                <div className="text-center py-8 text-slate-500 text-xs font-semibold bg-slate-50 rounded-xl border border-dashed border-slate-200">
                  لا توجد أية أحياء مخصصة حالياً. يتم تطبيق الحد الأدنى الافتراضي ({deliveryForm.defaultMinOrder} ر.س) على جميع الأحياء.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {deliveryForm.neighborhoodRules.map((rule) => (
                    <div
                      key={rule.id}
                      className={`p-4 rounded-xl border transition-all ${
                        rule.isDeliveryAvailable
                          ? 'bg-white border-slate-200 shadow-sm'
                          : 'bg-rose-50/50 border-rose-200'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div>
                          <h4 className="font-bold text-sm text-slate-800 flex items-center gap-1.5">
                            <MapPin className="w-4 h-4 text-amber-600 shrink-0" />
                            <span>{rule.neighborhoodName}</span>
                          </h4>
                          <span
                            className={`inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              rule.isDeliveryAvailable
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {rule.isDeliveryAvailable ? 'التوصيل متاح' : 'التوصيل متوقف'}
                          </span>
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => {
                              setEditingRule(rule);
                              setRuleForm({
                                neighborhoodName: rule.neighborhoodName,
                                minOrder: rule.minOrder,
                                deliveryFee: rule.deliveryFee,
                                isDeliveryAvailable: rule.isDeliveryAvailable
                              });
                              setIsNeighborhoodModalOpen(true);
                            }}
                            className="p-1.5 bg-slate-100 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-200 cursor-pointer"
                            title="تعديل"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => handleDeleteNeighborhoodRule(rule.id)}
                            className="p-1.5 bg-rose-50 border border-rose-200 rounded-lg text-rose-600 hover:bg-rose-100 cursor-pointer"
                            title="حذف"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs">
                        <div className="flex justify-between text-slate-600">
                          <span>الحد الأدنى للطلب:</span>
                          <span className="font-mono font-bold text-amber-900">{formatCurrency(rule.minOrder)}</span>
                        </div>
                        <div className="flex justify-between text-slate-600">
                          <span>رسوم التوصيل:</span>
                          <span className="font-mono font-bold text-slate-800">{formatCurrency(rule.deliveryFee)}</span>
                        </div>
                      </div>

                      <div className="mt-3 pt-2">
                        <button
                          onClick={() => handleToggleNeighborhoodAvailable(rule.id)}
                          className={`w-full py-1.5 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                            rule.isDeliveryAvailable
                              ? 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                              : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                          }`}
                        >
                          {rule.isDeliveryAvailable ? 'توقيف التوصيل لـ هذا الحي' : 'تفعيل التوصيل لـ هذا الحي'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Meal Create/Edit Modal */}
        {isMealModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-amber-950/70 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl border border-amber-200 max-w-lg w-full p-6 text-right relative space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="font-bold text-base text-slate-800">
                  {editingMeal ? 'تعديل بيانات الوجبة' : 'إضافة وجبة جديدة'}
                </h3>
                <button onClick={() => setIsMealModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveMeal} className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">اسم الوجبة</label>
                  <input
                    type="text"
                    value={mealForm.title}
                    onChange={(e) => setMealForm({ ...mealForm, title: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs font-bold"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">السعر (ر.س)</label>
                    <input
                      type="number"
                      value={mealForm.price}
                      onChange={(e) => setMealForm({ ...mealForm, price: parseFloat(e.target.value) || 0 })}
                      className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs font-mono font-bold"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">القسم</label>
                    <select
                      value={mealForm.category}
                      onChange={(e) => setMealForm({ ...mealForm, category: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs font-bold text-slate-800"
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">الوصف والمكونات</label>
                  <textarea
                    value={mealForm.description}
                    onChange={(e) => setMealForm({ ...mealForm, description: e.target.value })}
                    rows={2}
                    className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">رابط صورة الوجبة (URL)</label>
                  <input
                    type="text"
                    value={mealForm.imageUrl}
                    onChange={(e) => setMealForm({ ...mealForm, imageUrl: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-700 hover:bg-amber-800 text-white font-bold py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
                >
                  حفظ الوجبة
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ==================== TAB 3: OPERATING HOURS & EMERGENCY ==================== */}
        {activeTab === 'hours' && (
          <div className="space-y-6">
            {/* Emergency Shutdown Button Card */}
            <div className="bg-rose-50 rounded-2xl p-6 border-2 border-rose-300 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-rose-600 text-white rounded-xl shadow-md">
                    <AlertTriangle className="w-6 h-6 animate-pulse" />
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold text-rose-900">زر إغلاق الطوارئ الفوري</h2>
                    <p className="text-xs text-rose-700">عند التفعيل، يتم إيقاف استقبال جميع الطلبات فوراً ويظهر التنبيه للعملاء</p>
                  </div>
                </div>

                <button
                  onClick={handleToggleEmergency}
                  className={`px-5 py-3 rounded-xl font-extrabold text-sm shadow-md transition-all cursor-pointer ${
                    emergencyClosed
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                      : 'bg-rose-600 hover:bg-rose-700 text-white animate-bounce'
                  }`}
                >
                  {emergencyClosed ? 'إلغاء الطوارئ وإعادة الفتح الآن' : 'إغلاق طوارئ فوري الآن ⛔'}
                </button>
              </div>
            </div>

            {operatingMessage && (
              <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 p-3 rounded-xl text-xs font-bold">
                {operatingMessage}
              </div>
            )}

            {/* Daily Schedule Table */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
              <h2 className="text-base font-bold text-slate-800">تحديد أوقات الفتح والإغلاق الأسبوعية</h2>

              <div className="space-y-3">
                {Object.keys(schedules).map((dayKey) => {
                  const sch = schedules[dayKey];
                  return (
                    <div key={dayKey} className="flex flex-wrap items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-200 gap-3">
                      <div className="flex items-center gap-3 min-w-[120px]">
                        <input
                          type="checkbox"
                          checked={sch.isOpen}
                          onChange={(e) => {
                            setSchedules({
                              ...schedules,
                              [dayKey]: { ...sch, isOpen: e.target.checked }
                            });
                          }}
                          className="w-4 h-4 text-amber-600 rounded"
                        />
                        <span className="font-bold text-sm text-slate-800">{sch.dayName}</span>
                      </div>

                      {sch.isOpen ? (
                        <div className="flex items-center gap-2 text-xs font-mono dir-ltr">
                          <span>من:</span>
                          <input
                            type="time"
                            value={sch.openTime}
                            onChange={(e) => {
                              setSchedules({
                                ...schedules,
                                [dayKey]: { ...sch, openTime: e.target.value }
                              });
                            }}
                            className="px-2 py-1 bg-white border rounded"
                          />
                          <span>إلى:</span>
                          <input
                            type="time"
                            value={sch.closeTime}
                            onChange={(e) => {
                              setSchedules({
                                ...schedules,
                                [dayKey]: { ...sch, closeTime: e.target.value }
                              });
                            }}
                            className="px-2 py-1 bg-white border rounded"
                          />
                        </div>
                      ) : (
                        <span className="text-xs text-rose-600 font-bold">مغلق طوال اليوم</span>
                      )}
                    </div>
                  );
                })}
              </div>

              <button
                onClick={handleSaveSchedules}
                className="bg-amber-700 hover:bg-amber-800 text-white font-bold py-2.5 px-5 rounded-xl text-xs transition-colors cursor-pointer"
              >
                حفظ تعديلات أوقات العمل
              </button>
            </div>
          </div>
        )}

        {/* ==================== TAB 4: REVIEWS MANAGEMENT ==================== */}
        {activeTab === 'reviews' && (
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-slate-800">إدارة تقييمات ومراجعات العملاء ({reviews.length})</h2>
            <p className="text-xs text-slate-500">الاطلاع على آراء العملاء وحذف المراجعات غير المناسبة</p>

            {reviews.length === 0 ? (
              <p className="text-xs text-slate-400 py-8 text-center">لا توجد تقييمات مسجلة حالياً</p>
            ) : (
              <div className="space-y-3">
                {reviews.map((rev) => {
                  const meal = meals.find(m => m.id === rev.mealId);
                  return (
                    <div key={rev.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-slate-800">{rev.userName}</span>
                          <span className="text-xs text-amber-700 font-semibold">({meal?.title || 'وجبة غير معروفة'})</span>
                        </div>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star key={s} className={`w-3.5 h-3.5 ${s <= rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} />
                          ))}
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed font-normal">{rev.comment}</p>
                        <span className="text-[10px] text-slate-400 block font-mono">{rev.date}</span>
                      </div>

                      <button
                        onClick={() => onDeleteReview(rev.id)}
                        className="p-2 bg-rose-100 text-rose-700 hover:bg-rose-200 rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0"
                      >
                        حذف المراجعة
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 5: SECURITY & MANAGERS ==================== */}
        {activeTab === 'security' && (
          <div className="space-y-8">
            {securityMessage && (
              <div className={`p-4 rounded-xl text-xs font-bold border ${
                securityMessage.type === 'success' ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-rose-50 border-rose-300 text-rose-800'
              }`}>
                {securityMessage.text}
              </div>
            )}

            {/* Password Change Section */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
                    <Lock className="w-5 h-5 text-amber-700" />
                    <span>تغيير كلمة مرور لوحة الإدارة</span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    يمكنك تغيير كلمة المرور الافتراضية (6824) إلى أية كلمة مرور جديدة من اختيارك.
                  </p>
                </div>

                {/* Current Active Password Badge */}
                <div className="bg-amber-50 border border-amber-200 rounded-xl px-3 py-1.5 flex items-center gap-2 text-xs">
                  <span className="text-slate-600 font-bold">كلمة المرور الحالية:</span>
                  <span className="font-mono font-extrabold text-amber-950">
                    {showCurrentPassword ? securityConfig.password : '••••••••'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="p-1 text-amber-800 hover:text-amber-950 cursor-pointer"
                    title={showCurrentPassword ? "إخفاء" : "إظهار"}
                  >
                    {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">كلمة المرور الجديدة</label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="أدخل كلمة المرور الجديدة"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">تأكيد كلمة المرور الجديدة</label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="أعيد كتابة كلمة المرور للتأكيد"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-mono"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="bg-amber-700 hover:bg-amber-800 text-white font-bold py-2.5 px-5 rounded-xl text-xs transition-colors cursor-pointer shadow-sm"
                >
                  حفظ وتأكيد كلمة المرور الجديدة
                </button>
              </form>
            </div>

            {/* Authorized Admin Phones Section */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <div>
                  <h2 className="text-base font-bold text-slate-800">إدارة أرقام جوالات المدراء المصرح لهم ({phonesList.length} / 5)</h2>
                  <p className="text-xs text-slate-500">يمكنك إضافة حتى 5 أرقام جوالات كحد أقصى لدخول لوحة التحكم</p>
                </div>
              </div>

              {/* Add Phone Form */}
              {phonesList.length < 5 && (
                <div className="flex items-center gap-2 max-w-md">
                  <input
                    type="text"
                    value={newPhoneInput}
                    onChange={(e) => setNewPhoneInput(normalizeArabicNumerals(e.target.value))}
                    placeholder=""
                    className="flex-1 px-3.5 py-2 bg-slate-50 border rounded-xl text-xs font-mono"
                  />
                  <button
                    type="button"
                    onClick={handleAddPhone}
                    className="bg-amber-700 hover:bg-amber-800 text-white font-bold px-4 py-2 rounded-xl text-xs transition-colors cursor-pointer"
                  >
                    إضافة رقم
                  </button>
                </div>
              )}

              {/* Phones List */}
              <div className="space-y-2 max-w-md">
                {phonesList.map((ph, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                    <span className="font-mono font-bold text-slate-800" dir="ltr">{ph}</span>
                    <button
                      onClick={() => handleRemovePhone(ph)}
                      className="text-rose-600 hover:text-rose-800 font-bold p-1 hover:bg-rose-50 rounded transition-colors cursor-pointer"
                    >
                      حذف
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile & WhatsApp Notification Test & Configuration Section */}
            <div className="bg-gradient-to-br from-emerald-900 to-teal-950 text-white rounded-2xl p-6 border border-emerald-700 shadow-md space-y-4">
              <div className="flex items-center gap-3 border-b border-emerald-800 pb-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center font-bold border border-emerald-600">
                  <Bell className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-emerald-100">نظام إشعارات الجوال والواتساب للطلبات الجديدة</h2>
                  <p className="text-xs text-emerald-300">
                    عند وصول أي طلب جديد، يتم إرسال إشعار فوري يحتوي كافة البيانات لجوال الإدارة مع تشغيل جرس التنبيه.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {/* WhatsApp Test Alert */}
                <div className="bg-emerald-950/80 p-4 rounded-xl border border-emerald-800 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-200 font-bold text-xs">
                    <MessageSquare className="w-4 h-4 text-emerald-400" />
                    <span>إشعارات رسائل الواتساب (WhatsApp Alerts)</span>
                  </div>
                  <p className="text-[11px] text-emerald-300/80 leading-relaxed font-normal">
                    يتم تحضير رسالة الواتساب آلياً بصيغة منسقة برقم الطلب واسم العميل والحي أو المستلم والوجبات والإجمالي لإرسالها فوراً لرقم المدير (<strong className="font-mono text-emerald-200" dir="ltr">{phonesList[0] || '0551565085'}</strong>).
                  </p>
                  <a
                    href={`https://wa.me/966${(phonesList[0] || '0551565085').replace(/^0/, '')}?text=${encodeURIComponent('🚨 *اختبار نظام إشعارات مطعم نخبة الدرة* 🚨\nتم تفعيل نظام إشعارات الواتساب بنجاح لجميع الطلبات القادمة!')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer shadow-sm mt-1"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>تجربة إرسال إشعار الواتساب للجوال الآن</span>
                  </a>
                </div>

                {/* Ringtone / Audio & Browser Push Test */}
                <div className="bg-emerald-950/80 p-4 rounded-xl border border-emerald-800 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-200 font-bold text-xs">
                    <Volume2 className="w-4 h-4 text-emerald-400" />
                    <span>جرس التنبيه الصوتي وإشعارات الشاشة</span>
                  </div>
                  <p className="text-[11px] text-emerald-300/80 leading-relaxed font-normal">
                    عندما تكون لوحة التحكم مفتوحة على جوالك، يصدر النظام صوت جرس قوي (Ring Chime) ويظهر إشعار بوب آب علوي فور دخول أي طلب.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      playOrderAlertSound();
                      if ('Notification' in window && Notification.permission !== 'granted') {
                        Notification.requestPermission();
                      }
                    }}
                    className="inline-flex items-center gap-2 px-3.5 py-2 bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer shadow-sm mt-1"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>تشغيل تجربة جرس الصوت والاهتزاز</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Custom Safe Meal Delete Modal (replaces window.confirm) */}
        {deletingMealTarget && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-amber-950/70 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl border border-rose-200 max-w-md w-full p-6 text-right space-y-4">
              <div className="flex items-center gap-3 text-rose-600 border-b pb-3 border-slate-100">
                <AlertTriangle className="w-6 h-6 shrink-0" />
                <h3 className="font-bold text-base text-slate-800">تأكيد حذف الوجبة نهائياً</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-bold">
                هل أنت متأكد من رغبتك بحذف وجبة <span className="text-amber-900 font-extrabold">"{deletingMealTarget.title}"</span> من المنيو؟ هذا الإجراء لا يمكن التراجع عنه.
              </p>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setDeletingMealTarget(null)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-colors cursor-pointer"
                >
                  إلغاء
                </button>
                <button
                  type="button"
                  onClick={handleConfirmDeleteMeal}
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer shadow-sm"
                >
                  حذف الوجبة الآن
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Custom Safe Category Delete Modal */}
        {deletingCategoryTarget && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-amber-950/70 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl border border-rose-200 max-w-md w-full p-6 text-right space-y-4">
              <div className="flex items-center gap-3 text-rose-600 border-b pb-3 border-slate-100">
                <AlertTriangle className="w-6 h-6 shrink-0" />
                <h3 className="font-bold text-base text-slate-800">تأكيد حذف الفئة</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-bold">
                هل أنت متأكد من حذف فئة <span className="text-amber-900 font-extrabold">"{deletingCategoryTarget}"</span>؟
                جميع الوجبات التابعة لهذه الفئة سينتقلون تلقائياً إلى الفئة المتاحة الأولى.
              </p>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setDeletingCategoryTarget(null)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-colors cursor-pointer"
                >
                  إلغاء
                </button>
                <button
                  type="button"
                  onClick={handleConfirmDeleteCategory}
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer shadow-sm"
                >
                  تأكيد حذف الفئة
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Neighborhood Rule Add/Edit Modal */}
        {isNeighborhoodModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-amber-950/70 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl border border-amber-200 max-w-md w-full p-6 text-right relative space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="font-bold text-base text-slate-800">
                  {editingRule ? `تعديل قاعدة (${editingRule.neighborhoodName})` : 'إضافة قاعدة حي مخصص جديد'}
                </h3>
                <button onClick={() => setIsNeighborhoodModalOpen(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveNeighborhoodRule} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">اسم الحي (كتابة نصية)</label>
                  <input
                    type="text"
                    value={ruleForm.neighborhoodName}
                    onChange={(e) => setRuleForm({ ...ruleForm, neighborhoodName: e.target.value })}
                    placeholder="مثال: حي الياسمين، حي النفل، حي الملقا"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800"
                    required
                  />
                  <p className="text-[11px] text-slate-500 mt-1">سيتعرف النظام على الحي تلقائياً عند كتابة الزبون لاسم الحي.</p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">الحد الأدنى لطلب التوصيل لـ هذا الحي (ر.س)</label>
                  <input
                    type="number"
                    min="0"
                    value={ruleForm.minOrder}
                    onChange={(e) => setRuleForm({ ...ruleForm, minOrder: Number(e.target.value) })}
                    placeholder="مثال: 50"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800 font-mono"
                    required
                  />
                  <p className="text-[11px] text-amber-800 font-semibold mt-1">إذا كان طلب الزبون أقل من هذا المبلغ، سينبهه النظام برفض الطلب وإكمال المبلغ.</p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">رسوم التوصيل لـ هذا الحي (ر.س)</label>
                  <input
                    type="number"
                    min="0"
                    value={ruleForm.deliveryFee}
                    onChange={(e) => setRuleForm({ ...ruleForm, deliveryFee: Number(e.target.value) })}
                    placeholder="مثال: 15"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800 font-mono"
                    required
                  />
                </div>

                <div className="pt-2 flex items-center gap-3">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={ruleForm.isDeliveryAvailable}
                      onChange={(e) => setRuleForm({ ...ruleForm, isDeliveryAvailable: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                  </label>
                  <span className="text-xs font-bold text-slate-800">
                    {ruleForm.isDeliveryAvailable ? 'التوصيل متاح لهذا الحي' : 'إيقاف التوصيل لهذا الحي'}
                  </span>
                </div>

                <div className="flex items-center justify-end gap-2 pt-4 border-t">
                  <button
                    type="button"
                    onClick={() => setIsNeighborhoodModalOpen(false)}
                    className="px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-xl text-xs font-bold cursor-pointer"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold cursor-pointer shadow-sm"
                  >
                    {editingRule ? 'حفظ التعديلات' : 'إضافة القاعدة'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Delete Single Order Confirmation Modal */}
        {deletingOrderTarget && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-amber-950/70 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl border border-rose-200 max-w-md w-full p-6 text-right space-y-4">
              <div className="flex items-center gap-3 text-rose-600 border-b pb-3 border-slate-100">
                <AlertTriangle className="w-6 h-6 shrink-0" />
                <h3 className="font-bold text-base text-slate-800">تأكيد حذف الطلب</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-bold">
                هل أنت متأكد من حذف الطلب رقم <span className="font-mono text-amber-950 font-extrabold">{deletingOrderTarget}</span> من القائمة؟
              </p>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setDeletingOrderTarget(null)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-colors cursor-pointer"
                >
                  إلغاء
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (onDeleteOrder && deletingOrderTarget) {
                      onDeleteOrder(deletingOrderTarget);
                    }
                    setDeletingOrderTarget(null);
                  }}
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer shadow-sm"
                >
                  تأكيد حذف الطلب
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Clear All Orders Confirmation Modal */}
        {isConfirmingClearAllOrders && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-amber-950/70 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl border border-rose-200 max-w-md w-full p-6 text-right space-y-4">
              <div className="flex items-center gap-3 text-rose-600 border-b pb-3 border-slate-100">
                <AlertTriangle className="w-6 h-6 shrink-0" />
                <h3 className="font-bold text-base text-slate-800">حذف جميع الطلبات</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-bold">
                هل أنت متأكد من مسح جميع الطلبات من القائمة بشكل نهائي؟
              </p>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsConfirmingClearAllOrders(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-colors cursor-pointer"
                >
                  إلغاء
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (onClearAllOrders) {
                      onClearAllOrders();
                    }
                    setIsConfirmingClearAllOrders(false);
                  }}
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer shadow-sm"
                >
                  تأكيد مسح كافة الطلبات
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
