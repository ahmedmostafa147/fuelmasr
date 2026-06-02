// data/trips.ts

export interface TripRoute {
  slug: string
  from: string
  fromAr: string
  to: string
  toAr: string
  distance: number // km
  tollCost: number // EGP
  estimatedHours: number
  highlights: string[]
  faqs: { question: string; answer: string }[]
}

export const tripRoutes: TripRoute[] = [
  {
    slug: 'cairo-to-alexandria',
    from: 'Cairo', fromAr: 'القاهرة',
    to: 'Alexandria', toAr: 'الإسكندرية',
    distance: 220,
    tollCost: 48,
    estimatedHours: 2.5,
    highlights: ['طريق القاهرة–إسكندرية الصحراوي', 'محطات وقود كل 50 كم تقريباً'],
    faqs: [
      { question: 'كام لتر بنزين من القاهرة للإسكندرية؟', answer: 'بمتوسط استهلاك 7 لتر/100 كم، هتحتاج حوالي 15.4 لتر للرحلة الواحدة (220 كم).' },
      { question: 'كام ساعة من القاهرة للإسكندرية بالسيارة؟', answer: 'الرحلة بتاخد حوالي 2.5 ساعة على الطريق الصحراوي في الظروف العادية.' },
    ],
  },
  {
    slug: 'cairo-to-marsa-matrouh',
    from: 'Cairo', fromAr: 'القاهرة',
    to: 'Marsa Matrouh', toAr: 'مرسى مطروح',
    distance: 470,
    tollCost: 85,
    estimatedHours: 5,
    highlights: ['طريق الساحل الشمالي الدولي', 'مناظر البحر المتوسط'],
    faqs: [
      { question: 'كام لتر بنزين من القاهرة لمرسى مطروح؟', answer: 'بمتوسط استهلاك 7 لتر/100 كم، هتحتاج حوالي 33 لتر للرحلة (470 كم).' },
      { question: 'إيه أحسن نوع بنزين للسفر لمطروح؟', answer: 'بنزين 92 مناسب لمعظم السيارات. لو سيارتك أوروبية أو تربو استخدم 95.' },
    ],
  },
  {
    slug: 'cairo-to-hurghada',
    from: 'Cairo', fromAr: 'القاهرة',
    to: 'Hurghada', toAr: 'الغردقة',
    distance: 460,
    tollCost: 60,
    estimatedHours: 5,
    highlights: ['طريق الجلالة الجديد', 'مناظر جبلية خلابة'],
    faqs: [
      { question: 'كام ساعة من القاهرة للغردقة؟', answer: 'حوالي 5 ساعات عبر طريق الجلالة الجديد.' },
      { question: 'هل طريق الجلالة فيه محطات بنزين؟', answer: 'نعم، في محطات على الطريق لكن يفضّل تملأ التانك قبل السفر.' },
    ],
  },
  {
    slug: 'cairo-to-sharm-el-sheikh',
    from: 'Cairo', fromAr: 'القاهرة',
    to: 'Sharm El Sheikh', toAr: 'شرم الشيخ',
    distance: 500,
    tollCost: 100,
    estimatedHours: 6,
    highlights: ['نفق أحمد حمدي', 'طريق شرم الشيخ الساحلي'],
    faqs: [
      { question: 'تكلفة البنزين من القاهرة لشرم الشيخ؟', answer: 'بمتوسط 7 لتر/100 كم وبنزين 92، التكلفة حوالي 778 جنيه رايح بس.' },
      { question: 'كام نفق في الطريق لشرم؟', answer: 'هتعدي نفق أحمد حمدي تحت قناة السويس، رسومه حوالي 30 جنيه.' },
    ],
  },
  {
    slug: 'cairo-to-ain-sokhna',
    from: 'Cairo', fromAr: 'القاهرة',
    to: 'Ain Sokhna', toAr: 'العين السخنة',
    distance: 130,
    tollCost: 32,
    estimatedHours: 1.5,
    highlights: ['طريق السويس–العين السخنة', 'أقرب شاطئ للقاهرة'],
    faqs: [
      { question: 'كام كيلو من القاهرة للسخنة؟', answer: 'المسافة حوالي 130 كم، يعني حوالي ساعة ونص.' },
      { question: 'كام لتر بنزين للسخنة ورجوع؟', answer: 'الرحلة رايح جاي (260 كم) بمتوسط 7 لتر/100 كم = حوالي 18.2 لتر.' },
    ],
  },
  {
    slug: 'cairo-to-north-coast',
    from: 'Cairo', fromAr: 'القاهرة',
    to: 'North Coast', toAr: 'الساحل الشمالي',
    distance: 300,
    tollCost: 60,
    estimatedHours: 3,
    highlights: ['طريق الفوكا الجديد', 'أشهر وجهة صيفية في مصر'],
    faqs: [
      { question: 'كام كيلو من القاهرة للساحل؟', answer: 'المسافة بتتراوح بين 250-350 كم حسب القرية، المتوسط حوالي 300 كم.' },
      { question: 'إيه أوفر طريق للساحل؟', answer: 'طريق الفوكا الجديد أسرع لكن فيه رسوم. الصحراوي أوفر لكن أبطأ.' },
    ],
  },
  {
    slug: 'cairo-to-fayoum',
    from: 'Cairo', fromAr: 'القاهرة',
    to: 'Fayoum', toAr: 'الفيوم',
    distance: 100,
    tollCost: 15,
    estimatedHours: 1.5,
    highlights: ['بحيرة قارون', 'وادي الريان', 'أقرب واحة للقاهرة'],
    faqs: [
      { question: 'كام ساعة من القاهرة للفيوم؟', answer: 'حوالي ساعة ونص في الظروف العادية.' },
      { question: 'هل الطريق للفيوم كويس؟', answer: 'الطريق ممهد وفي حالة جيدة، ومحطات البنزين متوفرة.' },
    ],
  },
  {
    slug: 'cairo-to-ismailia',
    from: 'Cairo', fromAr: 'القاهرة',
    to: 'Ismailia', toAr: 'الإسماعيلية',
    distance: 130,
    tollCost: 25,
    estimatedHours: 1.5,
    highlights: ['طريق القاهرة–الإسماعيلية الصحراوي', 'قناة السويس'],
    faqs: [
      { question: 'كام كيلو من القاهرة للإسماعيلية؟', answer: 'حوالي 130 كم على الطريق الصحراوي.' },
      { question: 'كام لتر بنزين للإسماعيلية؟', answer: 'بمتوسط 7 لتر/100 كم، هتحتاج حوالي 9 لتر للرحلة.' },
    ],
  },
]

export const getTripBySlug = (slug: string) =>
  tripRoutes.find(t => t.slug === slug)

export const getRelatedTrips = (currentSlug: string, count = 3) =>
  tripRoutes.filter(t => t.slug !== currentSlug).slice(0, count)
