import { Meal, MealReview, AdminSecurityConfig, PromoBannerConfig, OperatingConfig, Order, DeliveryConfig } from '../types';

export const INITIAL_CATEGORIES: string[] = [
  'الشاورما والسندوتشات',
  'مشويات ومقليات',
  'البيتزا',
  'الفطائر',
  'المقبلات',
  'العصائر والمشروبات'
];

export const INITIAL_MEALS: Meal[] = [
  // ==================== الشاورما والسندوتشات ====================
  {
    id: 'sh1',
    title: 'شاورما صاج عادي',
    description: 'شرائح شاورما الدجاج المتبلة بالبهارات الشامية مع الثومية والبطاطس والمخلل في خبز الصاج.',
    price: 6,
    category: 'الشاورما والسندوتشات',
    imageUrl: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'sh2',
    title: 'صاروخ شاورما',
    description: 'صاروخ شاورما دجاج جامبو كبير محشو بالثوم والبطاطس المحمرة.',
    price: 12,
    category: 'الشاورما والسندوتشات',
    imageUrl: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'sh3',
    title: 'جامبو شاورما',
    description: 'ساندوتش شاورما دجاج مقاس جامبو عائلي مشبع بالثومية والبطاطس.',
    price: 12,
    category: 'الشاورما والسندوتشات',
    imageUrl: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'sh4',
    title: 'وجبة شاورما عربي',
    description: 'قطع شاورما عربي مقطعة ومحمرة تقدم مع البطاطس المقلية والصلصة والمخلل.',
    price: 16,
    category: 'الشاورما والسندوتشات',
    imageUrl: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'sh5',
    title: 'وجبة شاورما عربي دبل',
    description: 'وجبة شاورما عربي مضاعفة (دبل) مع كمية وفيرة من البطاطس والمخلل والثومية.',
    price: 32,
    category: 'الشاورما والسندوتشات',
    imageUrl: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'sh6',
    title: 'وجبة شاورما عربي تريبل',
    description: 'وجبة شاورما عربي عائلية ضخمة (3 أطباق) تكفي المجموعة مع المقبلات والبطاطس.',
    price: 48,
    category: 'الشاورما والسندوتشات',
    imageUrl: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'sh7',
    title: 'همبرغر دجاج / لحم',
    description: 'برجر طازج مشوي مع الجبن والخس والطماطم والصلصة الخاصة.',
    price: 8,
    category: 'الشاورما والسندوتشات',
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'sh8',
    title: 'زنجر همبرغر',
    description: 'قطعة دجاج زنجر مقرمشة حارة مع الجبنة والخس والمايونيز الحار.',
    price: 12,
    category: 'الشاورما والسندوتشات',
    imageUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'sh9',
    title: 'زنجر صاج',
    description: 'شرائح الدجاج الزنجر الحار المقرمش ملفوفة بخبز الصاج المميز.',
    price: 12,
    category: 'الشاورما والسندوتشات',
    imageUrl: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'sh10',
    title: 'تورتيلا زنجر / دجاج',
    description: 'ساندوتش خبز التورتيلا المكسيكي المحشو بدجاج الزنجر المقرمش والجبن الذائب.',
    price: 12,
    category: 'الشاورما والسندوتشات',
    imageUrl: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'sh11',
    title: 'كودو صاج',
    description: 'قطع دجاج كودو المتبلة والمطبوخة مع الفلفل الرومي والبصل بخبز الصاج.',
    price: 12,
    category: 'الشاورما والسندوتشات',
    imageUrl: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'sh12',
    title: 'برجر سبيشيل',
    description: 'برجر اللحم أو الدجاج الخاص بالخلطة والجبن والبيض والصوص الفاخر.',
    price: 10,
    category: 'الشاورما والسندوتشات',
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'sh13',
    title: 'برجر صاج',
    description: 'برجر مشوي على الصاج بخلطة نخبة الدرة المميزة والجبن.',
    price: 12,
    category: 'الشاورما والسندوتشات',
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'sh14',
    title: 'صاروخ سمك',
    description: 'ساندوتش فيليه السمك المقلي المقرمش مع الطحينة والبطاطس.',
    price: 12,
    category: 'الشاورما والسندوتشات',
    imageUrl: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'sh15',
    title: 'بريوشة شاورما',
    description: 'خبز البريوش الفرنسي الهش المحشو بالشاورما الغنية بالثومية والجبن.',
    price: 14,
    category: 'الشاورما والسندوتشات',
    imageUrl: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'sh16',
    title: 'مثلثات شاورما',
    description: 'فطيرة شاورما محمرة ومقطعة على شكل مثلثات محشوة بالجبن.',
    price: 8,
    category: 'الشاورما والسندوتشات',
    imageUrl: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'sh17',
    title: 'صاروخ كباب دجاج',
    description: 'كباب دجاج مشوي على الفحم ملفوف بطلب الصاج الحار.',
    price: 12,
    category: 'الشاورما والسندوتشات',
    imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'sh18',
    title: 'صاروخ شيش طاووق',
    description: 'أسياخ شيش طاووق المشوية على الفحم مع الثوم والبطاطس والمخلل.',
    price: 12,
    category: 'الشاورما والسندوتشات',
    imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'sh19',
    title: 'صاروخ كباب لحم',
    description: 'كباب لحم بلدي طازج مشوي مع الطحينة والبقدونس والبصل.',
    price: 12,
    category: 'الشاورما والسندوتشات',
    imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'sh20',
    title: 'صاروخ اوصال لحم',
    description: 'قطع أوصال اللحم النعيمي المشوية على الفحم ملفوفة بخلطة البقدونس.',
    price: 12,
    category: 'الشاورما والسندوتشات',
    imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'sh21',
    title: 'ساندوتش فلافل عادي',
    description: 'حبات الفلافل الذهبية مع السلطة والطحينة والبطاطس.',
    price: 5,
    category: 'الشاورما والسندوتشات',
    imageUrl: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'sh22',
    title: 'فلافل صبة',
    description: 'ساندوتش فلافل صبة مشبع بالبيض المسلوق والباذنجان المقلي والطحينة.',
    price: 6,
    category: 'الشاورما والسندوتشات',
    imageUrl: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'sh23',
    title: 'صاروخ مسحب',
    description: 'قطع دجاج مسحب مقرمشة ومتبلة مع الصوص والبطاطس.',
    price: 12,
    category: 'الشاورما والسندوتشات',
    imageUrl: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'sh24',
    title: 'إضافة جبن لساندوتش',
    description: 'إضافة شرائح الجبن السائل الذائب لأي ساندوتش حسب الطلب.',
    price: 1,
    category: 'الشاورما والسندوتشات',
    imageUrl: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },

  // ==================== مشويات ومقليات ====================
  {
    id: 'gr1',
    title: 'وجبة بروستد دجاج (4 قطع)',
    description: '4 قطع دجاج مقرمشة بالتتبيلة الخاصة تقدم مع البطاطس المقرمشة والثوم والخبز.',
    price: 20,
    category: 'مشويات ومقليات',
    imageUrl: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'gr2',
    title: 'وجبة بروستد حراق',
    description: '4 قطع دجاج بروستد سبايسي حار جداً مع البطاطس والصلصة الحارة والثومية.',
    price: 20,
    category: 'مشويات ومقليات',
    imageUrl: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'gr3',
    title: 'وجبة بروستد سمك',
    description: 'قطع فيليه السمك المقرمشة المتبلة بالأعشاب والليمون مع البطاطس.',
    price: 20,
    category: 'مشويات ومقليات',
    imageUrl: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'gr4',
    title: 'نفر سمك مشوي',
    description: 'سمك طازج مشوي على الفحم بتتبيلة الثوم والليمون والكمون.',
    price: 25,
    category: 'مشويات ومقليات',
    imageUrl: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'gr5',
    title: 'نفر سمك فيلية',
    description: 'قطع فيليه سمك مشوية أو المقلية الذهبية مع الطحينة والليمون.',
    price: 25,
    category: 'مشويات ومقليات',
    imageUrl: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'gr6',
    title: 'نفر مسحب مقلي',
    description: 'قطع دجاج مسحب بدون عظم مقلية ومتبلة بصلصة الثوم المميزة.',
    price: 20,
    category: 'مشويات ومقليات',
    imageUrl: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'gr7',
    title: 'نفر شيش طاووق (أسياخ)',
    description: 'أسياخ شيش طاووق الدجاج المتبلة بالزبادي والأعشاب والمشوية على الفحم.',
    price: 23,
    category: 'مشويات ومقليات',
    imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'gr8',
    title: 'نفر اوصال لحم',
    description: 'قطع أوصال اللحم الطازج المشوي على الفحم مع البصل والمقدونس.',
    price: 24,
    category: 'مشويات ومقليات',
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'gr9',
    title: 'نفر ريش لحم',
    description: 'أضلاع وريش لحم مشوية طازجة بتتبيلة نخبة الدرة اللذيذة.',
    price: 25,
    category: 'مشويات ومقليات',
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'gr10',
    title: 'نفر مشاوي مشكل',
    description: 'مشويات مشكلة (كباب لحم، كباب دجاج، شيش طاووق، وأوصال) مع المقبلات.',
    price: 30,
    category: 'مشويات ومقليات',
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'gr11',
    title: 'نفر كباب دجاج',
    description: 'أسياخ كباب دجاج مفروم ومشوي على الفحم مع الثومية والخبز.',
    price: 23,
    category: 'مشويات ومقليات',
    imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'gr12',
    title: 'نفر كباب لحم',
    description: 'أسياخ كباب لحم بلدي مشوي بخلطة البقدونس والبصل والمقبلات.',
    price: 24,
    category: 'مشويات ومقليات',
    imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'gr13',
    title: 'صحن مشكل دجاج',
    description: 'تشكيلة مشويات دجاج (كباب دجاج وشيش طاووق) مع البطاطس والثوم.',
    price: 28,
    category: 'مشويات ومقليات',
    imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'gr14',
    title: 'صحن مشكل لحم',
    description: 'تشكيلة مشويات لحم (كباب لحم وأوصال لحم وريش) مع السلطة والمقبلات.',
    price: 32,
    category: 'مشويات ومقليات',
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'gr15',
    title: 'نص كيلو مشويات مشكل',
    description: 'نصف كيلو مشويات فاخرة مشكلة تقدم مع السلطات والخبز الحار والثومية.',
    price: 60,
    category: 'مشويات ومقليات',
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'gr16',
    title: 'كيلو مشويات مشكل عائلي',
    description: 'كيلو كامل من مشويات نخبة الدرة المشكلة مع السيرفيس الكامل والمقبلات والبطاطس.',
    price: 120,
    category: 'مشويات ومقليات',
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'gr17',
    title: 'صحن شاورما دجاج',
    description: 'صحن شاورما دجاج محمر مع الثومية والبطاطس المقلية والمخلل (متوفر مقاسات).',
    price: 17,
    category: 'مشويات ومقليات',
    imageUrl: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'gr18',
    title: 'صحن بطاطس مقلية',
    description: 'بطاطس مقلية ذهبية ومقرمشة مع بهارات نخبة الدرة الخاصة.',
    price: 5,
    category: 'مشويات ومقليات',
    imageUrl: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'gr19',
    title: 'صحن فلافل مشكل',
    description: 'صحن فلافل مع السلطة والباذنجان والبيض والخبز الطازج والطحينة.',
    price: 10,
    category: 'مشويات ومقليات',
    imageUrl: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'gr20',
    title: 'صحن فلافل عائلي',
    description: 'صحن فلافل كبير عائلي يضم جميع المكونات والسلطات والمقبلات والخبز.',
    price: 40,
    category: 'مشويات ومقليات',
    imageUrl: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },

  // ==================== البيتزا ====================
  {
    id: 'pz1',
    title: 'بيتزا خضار عادي',
    description: 'صلصة طماطم مع الفلفل الرومي والزيتون والمشروم وجبنة الموزاريلا.',
    price: 10,
    category: 'البيتزا',
    imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pz2',
    title: 'بيتزا خضار سبيشل',
    description: 'بيتزا خضار مميزة بصلصة الأعشاب الإيطالية ومزيج الأجبان الأربعة.',
    price: 13,
    category: 'البيتزا',
    imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pz3',
    title: 'بيتزا دجاج وخضار',
    description: 'قطع صدور الدجاج المتبلة مع الخضار المشكلة وجبنة الموزاريلا الذائبة.',
    price: 13,
    category: 'البيتزا',
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pz4',
    title: 'بيتزا لحم وخضار',
    description: 'لحم مفروم بلدي متبل مع الخضار الطازجة وجبنة الموزاريلا.',
    price: 13,
    category: 'البيتزا',
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pz5',
    title: 'بيتزا تونة وخضار',
    description: 'قطع التونة الفاخرة مع البصل والزيتون والفلفل وجبنة الموزاريلا.',
    price: 13,
    category: 'البيتزا',
    imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pz6',
    title: 'بيتزا ببروني',
    description: 'شرائح الببروني البقري المقرمش مع صلصة البيتزا والموزاريلا الغزيرة.',
    price: 13,
    category: 'البيتزا',
    imageUrl: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pz7',
    title: 'بيتزا نقانق',
    description: 'قطع النقانق الشهية مع الزيتون والمشروم وجبنة الموزاريلا.',
    price: 13,
    category: 'البيتزا',
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pz8',
    title: 'بيتزا شاورما',
    description: 'قطع شاورما الدجاج المحمرة فوق عجينة البيتزا مع الثومية والموزاريلا.',
    price: 13,
    category: 'البيتزا',
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pz9',
    title: 'بيتزا مرجريتا Classic',
    description: 'بيتزا إيطالية كلاسيكية بصلصة الطماطم الغنية وجبنة الموزاريلا والريحان.',
    price: 10,
    category: 'البيتزا',
    imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pz10',
    title: 'عش البلبل عادي',
    description: 'عجينة بيتزا هشة مغطاة باللبنة والعسل الصافي والموزاريلا.',
    price: 10,
    category: 'البيتزا',
    imageUrl: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pz11',
    title: 'عش البلبل سبيشل',
    description: 'عش البلبل الفاخر باللبنة التركية والعسل الطبيعي والقشطة والمكسرات.',
    price: 13,
    category: 'البيتزا',
    imageUrl: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pz12',
    title: 'بيتزا زعتر سبيشل',
    description: 'زعتر بري فاخر مع زيت الزيتون الصافي ومزيج الأجبان.',
    price: 8,
    category: 'البيتزا',
    imageUrl: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pz13',
    title: 'بيتزا باربيكيو دجاج',
    description: 'دجاج متبل بصلصة الباربيكيو المدخنة مع البصل والجبنة.',
    price: 13,
    category: 'البيتزا',
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pz14',
    title: 'بيتزا رانش دجاج',
    description: 'قطع الدجاج مع صلصة الرانش الغنية بالمذاق والكريمية.',
    price: 13,
    category: 'البيتزا',
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pz15',
    title: 'محمرة سبيشل',
    description: 'فطيرة المحمرة الحارة الشامية مع الزيت والبهارات الشامية.',
    price: 8,
    category: 'البيتزا',
    imageUrl: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pz16',
    title: 'قرموشة شاورما',
    description: 'فطيرة قرموشة سميكة مقرمشة محشوة بالشاورما والجبنة.',
    price: 17,
    category: 'البيتزا',
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pz17',
    title: 'قرموشة كودو',
    description: 'فطيرة محشوة بقطع دجاج الكودو المحمر والجبن الذائب.',
    price: 17,
    category: 'البيتزا',
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pz18',
    title: 'فطيرة بيتزا فلافل',
    description: 'فطيرة محشوة بحبات الفلافل واللبنة والزيتون والموزاريلا.',
    price: 12,
    category: 'البيتزا',
    imageUrl: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pz19',
    title: 'قرموشة زنجر حار',
    description: 'فطيرة زنجر الدجاج الحار المحشوة بالجبنة المقرمشة.',
    price: 17,
    category: 'البيتزا',
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pz20',
    title: 'قرموشة برجر',
    description: 'فطيرة قرموشة بحشوة البرجر والجبن الذائب.',
    price: 17,
    category: 'البيتزا',
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pz21',
    title: 'بيتزا داينمت الحارة',
    description: 'بيتزا بصلصة الداينمايت الحارة والقطع المقرمشة والموزاريلا.',
    price: 13,
    category: 'البيتزا',
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pz22',
    title: 'نص كيلو فطائر بيتي',
    description: 'تشكيلة فطائر منزلية طازجة ومشكلة منوعة بحشوات مختلفة.',
    price: 30,
    category: 'البيتزا',
    imageUrl: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pz23',
    title: 'كيلو فطائر بيتي عائلي',
    description: 'طبق عائلي سعة 1 كيلو يضم جميع أنواع الفطائر المشكلة بالفرن.',
    price: 60,
    category: 'البيتزا',
    imageUrl: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },

  // ==================== الفطائر ====================
  {
    id: 'pt1',
    title: 'فطيرة جبن',
    description: 'فطيرة فرن طازجة محشوة بالجبن السائل الذائب.',
    price: 6,
    category: 'الفطائر',
    imageUrl: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pt2',
    title: 'فطيرة جبنة وعسل',
    description: 'فطيرة ساخنة تجمع بين الجبن الذائب والعسل الطبيعي.',
    price: 6,
    category: 'الفطائر',
    imageUrl: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pt3',
    title: 'فطيرة لبنة',
    description: 'فطيرة باللبنة التركية الطازجة والناعمة.',
    price: 6,
    category: 'الفطائر',
    imageUrl: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pt4',
    title: 'فطيرة جبن عكاوي',
    description: 'جبن عكاوي بلدي مميز ومحمر بالفرن.',
    price: 6,
    category: 'الفطائر',
    imageUrl: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pt5',
    title: 'فطيرة لبنة بالزعتر',
    description: 'مزيج اللبنة الطازجة مع الزعتر البري وزيت الزيتون.',
    price: 6,
    category: 'الفطائر',
    imageUrl: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pt6',
    title: 'فطيرة لبنة بالزيتون',
    description: 'لبنة ناعمة مع شرائح الزيتون الأخضر والأسود.',
    price: 6,
    category: 'الفطائر',
    imageUrl: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pt7',
    title: 'فطيرة لبنة بالفلافل',
    description: 'لبنة مع قطع الفلافل المقرمشة والدريسنج.',
    price: 7,
    category: 'الفطائر',
    imageUrl: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pt8',
    title: 'فطيرة سبانخ',
    description: 'سبانخ طازجة مطبوخة بالبصل والسماق ولدغة الليمون.',
    price: 6,
    category: 'الفطائر',
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pt9',
    title: 'فطيرة لبنة سبانخ',
    description: 'خلطة السبانخ اللذيذة مع اللبنة الناعمة.',
    price: 7,
    category: 'الفطائر',
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pt10',
    title: 'فطيرة جبن سبانخ',
    description: 'سبانخ بالحامض والسماق مع الجبن الذائب.',
    price: 7,
    category: 'الفطائر',
    imageUrl: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pt11',
    title: 'فطيرة تونة',
    description: 'حشوة التونة المتبلة بالفلفل والبصل والليمون.',
    price: 6,
    category: 'الفطائر',
    imageUrl: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pt12',
    title: 'فطيرة دجاج',
    description: 'قطع دجاج متبلة بالفرن مع البصل والبهارات.',
    price: 6,
    category: 'الفطائر',
    imageUrl: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pt13',
    title: 'فطيرة لحم',
    description: 'لحم بلدي مفروم ومطبوخ بالبهارات الشامية.',
    price: 6,
    category: 'الفطائر',
    imageUrl: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pt14',
    title: 'فطيرة محمرة',
    description: 'خلطة المحمرة الشامية الحارة والمحمرة بالفرن.',
    price: 6,
    category: 'الفطائر',
    imageUrl: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pt15',
    title: 'فطيرة زعتر',
    description: 'زعتر بري وزيت زيتون صافي.',
    price: 6,
    category: 'الفطائر',
    imageUrl: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pt16',
    title: 'فطيرة البيض',
    description: 'بيض مخفوق طازج بالفرن.',
    price: 6,
    category: 'الفطائر',
    imageUrl: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pt17',
    title: 'فطيرة بيض بالجبن',
    description: 'بيض مع الجبنة السائلة الذائبة.',
    price: 7,
    category: 'الفطائر',
    imageUrl: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pt18',
    title: 'عرايس لحم',
    description: 'لحم بلدي مفروم ومتبل بالخبز المحمص على الفحم.',
    price: 8,
    category: 'الفطائر',
    imageUrl: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pt19',
    title: 'عرايس جبن',
    description: 'خبز محمص محشوة بجبنة الموزاريلا والجبن العكاوي.',
    price: 8,
    category: 'الفطائر',
    imageUrl: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pt20',
    title: 'عرايس لبنة',
    description: 'خبز عرايس محمص باللبنة والنعناع.',
    price: 8,
    category: 'الفطائر',
    imageUrl: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pt21',
    title: 'عرايس جبن وعسل',
    description: 'عرايس مقرمشة بالجبن السائل ومسقية بالعسل الصافي.',
    price: 8,
    category: 'الفطائر',
    imageUrl: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pt22',
    title: 'عرايس دجاج',
    description: 'خبز عرايس محمص بدجاج متبل بالفرن.',
    price: 8,
    category: 'الفطائر',
    imageUrl: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pt23',
    title: 'فطاير مشكل صغير',
    description: 'طبق فطائر مشكلة منوعة (جبن، زعتر، سبانخ، لحم).',
    price: 30,
    category: 'الفطائر',
    imageUrl: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'pt24',
    title: 'فطاير مشكل كبير',
    description: 'طبق فطائر كبير عائلي يضم كافة الأنواع والحشوات.',
    price: 60,
    category: 'الفطائر',
    imageUrl: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },

  // ==================== المقبلات ====================
  {
    id: 'ap1',
    title: 'ورق عنب حامض',
    description: 'ورق عنب محشو بالأرز والخضار وزيت الزيتون ودبس الرمان.',
    price: 8,
    category: 'المقبلات',
    imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'ap2',
    title: 'حمص ناعم بالزيت',
    description: 'حمص ناعم على الطريقة الشامية مع زيت الزيتون والبابريكا.',
    price: 7,
    category: 'المقبلات',
    imageUrl: 'https://images.unsplash.com/photo-1541518763669-27fef04b14da?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'ap3',
    title: 'متبل باذنجان',
    description: 'باذنجان مشوي بالفرن ناعم مع الطحينة والليمون وزيت الزيتون.',
    price: 7,
    category: 'المقبلات',
    imageUrl: 'https://images.unsplash.com/photo-1541518763669-27fef04b14da?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'ap4',
    title: 'تبولة طازجة',
    description: 'بقدونس مفروم مع الطماطم والبرغل ودبس الرمان والليمون.',
    price: 7,
    category: 'المقبلات',
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'ap5',
    title: 'سلطة زيتون',
    description: 'زيتون أخضر وأسود مقطع مع الخضار والدريسنج المميز.',
    price: 7,
    category: 'المقبلات',
    imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'ap6',
    title: 'مشكل مقبلات نخبة الدرة',
    description: 'صحن مقبلات مشكل يجمع الحمص، المتبل، التبولة، ورق العنب، وسلطة الزيتون.',
    price: 10,
    category: 'المقبلات',
    imageUrl: 'https://images.unsplash.com/photo-1541518763669-27fef04b14da?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'ap7',
    title: 'كبة لحم بالسنوبر (حبة)',
    description: 'حبة كبة مقرمشة محشوة باللحم المفروم والمكسرات.',
    price: 3,
    category: 'المقبلات',
    imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },

  // ==================== العصائر والمشروبات ====================
  {
    id: 'dr1',
    title: 'عصير جوافة طازج',
    description: 'عصير جوافة طبيعي معصور عند الطلب.',
    price: 7,
    category: 'العصائر والمشروبات',
    imageUrl: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'dr2',
    title: 'عصير مانجو طازج',
    description: 'عصير مانجو طبيعي مكثف غني بالطعم الفاخر.',
    price: 7,
    category: 'العصائر والمشروبات',
    imageUrl: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'dr3',
    title: 'عصير فراولة طازج',
    description: 'عصير فراولة طبيعي مثلج منعش.',
    price: 7,
    category: 'العصائر والمشروبات',
    imageUrl: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'dr4',
    title: 'عصير ليمون طازج',
    description: 'عصير ليمون منعش بالنعناع أو العادي.',
    price: 7,
    category: 'العصائر والمشروبات',
    imageUrl: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'dr5',
    title: 'عصير برتقال كبس',
    description: 'عصير برتقال طازج معصور كبس بدون إضافة سكر.',
    price: 9,
    category: 'العصائر والمشروبات',
    imageUrl: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'dr6',
    title: 'جك عصير كبس عائلي',
    description: 'جك عصير برتقال كبس طازج مقاس عائلي كبير.',
    price: 30,
    category: 'العصائر والمشروبات',
    imageUrl: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'dr7',
    title: 'جك عصير مشكل',
    description: 'جك عصير كوكتيل مشكل طازج عائلي.',
    price: 22,
    category: 'العصائر والمشروبات',
    imageUrl: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'dr8',
    title: 'عصير برتقال خلاط',
    description: 'عصير برتقال خلاط منعش بالثلج.',
    price: 7,
    category: 'العصائر والمشروبات',
    imageUrl: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'dr9',
    title: 'عصير كوكتيل طازج',
    description: 'كوكتيل الفواكه الطبيعية المشكلة.',
    price: 7,
    category: 'العصائر والمشروبات',
    imageUrl: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'dr10',
    title: 'عصير رمان طازج',
    description: 'عصير حبات الرمان الطبيعي الغني بالمذاق.',
    price: 7,
    category: 'العصائر والمشروبات',
    imageUrl: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'dr11',
    title: 'عصير موز بالحليب',
    description: 'موز طازج مخفوق بالحليب البارد والعسل.',
    price: 7,
    category: 'العصائر والمشروبات',
    imageUrl: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'dr12',
    title: 'عصير تفاح طازج',
    description: 'عصير تفاح طبيعي معصور طازجاً.',
    price: 7,
    category: 'العصائر والمشروبات',
    imageUrl: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'dr13',
    title: 'عصير شمام طازج',
    description: 'عصير الشمام البارد والمنعش.',
    price: 7,
    category: 'العصائر والمشروبات',
    imageUrl: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'dr14',
    title: 'بيبسي بارد (علبة)',
    description: 'مشروب غازي بيبسي بارد.',
    price: 3,
    category: 'العصائر والمشروبات',
    imageUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'dr15',
    title: 'بيبسي عائلي (لتر ونص)',
    description: 'مشروب غازي بيبسي مقاس عائلي كبير.',
    price: 9,
    category: 'العصائر والمشروبات',
    imageUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  },
  {
    id: 'dr16',
    title: 'عصير ربيع',
    description: 'عصير ربيع مشكل عبوة صغيرة.',
    price: 2,
    category: 'العصائر والمشروبات',
    imageUrl: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&q=80&w=800',
    isAvailable: true
  }
];

export const INITIAL_REVIEWS: MealReview[] = [
  {
    id: 'r1',
    mealId: 'sh4',
    userName: 'عبدالله العتيبي',
    rating: 5,
    comment: 'أفضل شاورما عربي بالمنطقة بلا منازع! الثومية طازجة والبطاطس مقرمشة.',
    date: '2026-08-10'
  },
  {
    id: 'r2',
    mealId: 'gr16',
    userName: 'سارة الشمري',
    rating: 5,
    comment: 'كيلو المشويات راهي جداً ونظافة الفحم والتتبيلة ممتازة والتوصيل وصل ساخن.',
    date: '2026-08-11'
  },
  {
    id: 'r3',
    mealId: 'pz3',
    userName: 'خالد المطيري',
    rating: 5,
    comment: 'بيتزا الدجاج والخضار طعمها روعة والعجينة هشة.',
    date: '2026-08-09'
  },
  {
    id: 'r4',
    mealId: 'ap6',
    userName: 'فاطمة الدوسري',
    rating: 5,
    comment: 'صحن المقبلات المشكل طازج ونظيف جداً وورق العنب حامض ولذيذ.',
    date: '2026-08-08'
  }
];

export const INITIAL_SECURITY_CONFIG: AdminSecurityConfig = {
  password: '6824',
  authorizedPhones: ['0551565085', '0566930533'],
  notificationPhones: ['0551565085']
};

export const INITIAL_PROMO_BANNER: PromoBannerConfig = {
  isEnabled: true,
  title: '🔥 منيو مطعم نخبة الدرة الجديد كامل بين يديك',
  subtitle: 'استمتع بأشهى الشاورما، المشويات، البيتزا، الفطائر، والمقبلات الطازجة مع توصيل سريع!',
  bgColor: 'amber-gold',
  imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800'
};

export const INITIAL_OPERATING_CONFIG: OperatingConfig = {
  isEmergencyClosed: false,
  schedules: {
    'الأحد': { dayName: 'الأحد', isOpen: true, openTime: '11:00', closeTime: '01:00' },
    'الإثنين': { dayName: 'الإثنين', isOpen: true, openTime: '11:00', closeTime: '01:00' },
    'الثلاثاء': { dayName: 'الثلاثاء', isOpen: true, openTime: '11:00', closeTime: '01:00' },
    'الأربعاء': { dayName: 'الأربعاء', isOpen: true, openTime: '11:00', closeTime: '01:00' },
    'الخميس': { dayName: 'الخميس', isOpen: true, openTime: '11:00', closeTime: '02:00' },
    'الجمعة': { dayName: 'الجمعة', isOpen: true, openTime: '12:30', closeTime: '02:00' },
    'السبت': { dayName: 'السبت', isOpen: true, openTime: '11:00', closeTime: '01:00' }
  }
};

export const INITIAL_DELIVERY_CONFIG: DeliveryConfig = {
  defaultMinOrder: 35,
  freeDeliveryThreshold: 100,
  defaultDeliveryFee: 15,
  neighborhoodRules: [
    { id: 'nr1', neighborhoodName: 'القويعية - الشارع العام', minOrder: 20, deliveryFee: 10, isDeliveryAvailable: true },
    { id: 'nr2', neighborhoodName: 'مقابل المستشفى القديم', minOrder: 20, deliveryFee: 10, isDeliveryAvailable: true },
    { id: 'nr3', neighborhoodName: 'جميع أحياء القويعية', minOrder: 35, deliveryFee: 15, isDeliveryAvailable: true }
  ]
};

export const INITIAL_ORDERS: Order[] = [];
