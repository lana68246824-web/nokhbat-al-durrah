export type FulfillmentType = 'delivery' | 'pickup';

export interface FulfillmentDetails {
  type: FulfillmentType;
  phone: string;
  neighborhood?: string; // Text Input for Delivery (حقل كتابة نصي)
  recipientName?: string; // Input for Branch Pickup (اسم المستلم)
}

export interface MealReview {
  id: string;
  mealId: string;
  userName: string;
  rating: number; // 1 to 5
  comment: string;
  date: string;
}

export interface Meal {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  isAvailable: boolean;
}

export interface CartItem {
  meal: Meal;
  quantity: number;
}

export type OrderStatus = 'pending' | 'preparing' | 'ready_for_pickup' | 'ready_for_delivery' | 'completed' | 'cancelled';

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  fulfillmentType: FulfillmentType;
  neighborhood?: string;
  recipientName?: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
  notes?: string;
}

export interface DaySchedule {
  dayName: string;
  isOpen: boolean;
  openTime: string; // e.g. "12:00"
  closeTime: string; // e.g. "23:59"
}

export interface PromoBannerConfig {
  isEnabled: boolean;
  title: string;
  subtitle: string;
  bgColor: 'amber' | 'emerald' | 'rose' | 'indigo' | 'amber-gold';
  imageUrl?: string;
}

export interface AdminSecurityConfig {
  password: string; // Default: "6824"
  authorizedPhones: string[]; // جوالات الإدارة (دخول ولوحة تحكم فقط)
  notificationPhones: string[]; // جوالات استقبال إشعارات الطلبات الجديدة (واتساب وتنبيهات)
}

export interface OperatingConfig {
  isEmergencyClosed: boolean; // زر إغلاق طوارئ فوري
  emergencyClosedAt?: string; // وقت تفعيل إغلاق الطوارئ
  schedules: Record<string, DaySchedule>;
}

export interface NeighborhoodRule {
  id: string;
  neighborhoodName: string; // اسم الحي (مثل: حي الياسمين، حي النفل)
  minOrder: number; // الحد الأدنى للطلب (مثل: 50 ر.س)
  deliveryFee: number; // رسوم التوصيل للحي (مثل: 15 ر.س)
  isDeliveryAvailable: boolean; // إمكانية التوصيل لهذا الحي
}

export interface DeliveryConfig {
  defaultMinOrder: number; // الحد الأدنى الافتراضي للطلب
  freeDeliveryThreshold: number; // حد التوصيل المجاني (إذا تجاوز الطلب هذا المبلغ يكون التوصيل مجانياً)
  defaultDeliveryFee: number; // رسوم التوصيل الافتراضية عند عدم الوصول للتوصيل المجاني
  neighborhoodRules: NeighborhoodRule[]; // قواعد الأحياء الخاصة المحددات من المدير
}

