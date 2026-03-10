export interface Location {
  name: string;
  lat: number;
  lng: number;
  governorate: string;
  materials: string[];
  contact: string;
}

export const BAHRAIN_RECYCLING_INFO = {
  vision: "تتماشى جهودنا مع رؤية البحرين الاقتصادية 2030 لتعزيز الاستدامة البيئية وتقليل النفايات في المملكة.",
  stats: [
    { label: "النفايات اليومية", value: "1.5 كجم", desc: "متوسط إنتاج الفرد في البحرين" },
    { label: "هدف التدوير", value: "30%", desc: "بحلول عام 2035" },
    { label: "مساحة المدافن", value: "محدودة", desc: "نظراً لطبيعة البحرين الجغرافية" }
  ],
  // لإضافة موقع جديد يدوياً، قم بإضافة كائن جديد إلى هذه المصفوفة باتباع التنسيق أدناه:
  // { name: "اسم الموقع", lat: الإحداثي_الشمالي, lng: الإحداثي_الشرقي, governorate: "المحافظة", materials: ["مادة1", "مادة2"], contact: "معلومات التواصل" }
  locations: [
    { 
      name: "موقع سلماباد: (مصنع الماجد لإعادة التدوير)", 
      lat: 26.1833, 
      lng: 50.5167, 
      governorate: "مراكز متخصصة",
      materials: ["بلاستيك", "معادن"],
      contact: "مصنع الماجد لإعادة التدوير"
    },
    { 
      name: "موقع سترة: (شركة ندوكي - مجمع 604)", 
      lat: 26.1500, 
      lng: 50.6000, 
      governorate: "مراكز متخصصة",
      materials: ["بلاستيك", "ورق", "معادن", "إلكترونيات"],
      contact: "شركة ندوكي - مجمع 604"
    },
    { 
      name: "موقع الجنبية: (مجمع ميركادو - الطابق الأرضي)", 
      lat: 26.1950, 
      lng: 50.4700, 
      governorate: "الشمالية والجنوبية",
      materials: ["بلاستيك", "معادن"],
      contact: "مجمع ميركادو - الطابق الأرضي"
    },
    { 
      name: "موقع مدينة حمد: (بالقرب من مستشفى كانو)", 
      lat: 26.1150, 
      lng: 50.5050, 
      governorate: "الشمالية والجنوبية",
      materials: ["بلاستيك", "ورق", "معادن"],
      contact: "بالقرب من مستشفى كانو"
    },
    { 
      name: "موقع توبلي: (المقر الرئيسي لشركة Gulf City)", 
      lat: 26.1833, 
      lng: 50.5500, 
      governorate: "العاصمة والمحرق",
      materials: ["بلاستيك", "ورق", "زجاج", "معادن"],
      contact: "المقر الرئيسي لشركة Gulf City"
    }
  ]
};

export const WHY_RECYCLE = [
  {
    title: "حماية الموارد الطبيعية",
    desc: "إعادة التدوير تقلل الحاجة إلى استخراج مواد خام جديدة من الأرض، مما يحافظ على الغابات والمعادن والمياه.",
    icon: "TreeDeciduous"
  },
  {
    title: "توفير الطاقة",
    desc: "تصنيع المنتجات من مواد معاد تدويرها يستهلك طاقة أقل بكثير من تصنيعها من مواد خام.",
    icon: "Zap"
  },
  {
    title: "تقليل التلوث",
    desc: "إعادة التدوير تقلل من انبعاثات الغازات الدفيئة وتقلل من حجم النفايات في المدافن التي تلوث التربة والمياه.",
    icon: "Droplets"
  },
  {
    title: "دعم الاقتصاد المحلي",
    desc: "صناعة إعادة التدوير تخلق فرص عمل جديدة وتدعم الابتكار في مجال التكنولوجيا الخضراء.",
    icon: "Trophy"
  }
];

export const WASTE_GALLERY = [
  {
    id: 'plastic',
    name: 'البلاستيك',
    description: 'البلاستيك مادة شائعة جداً، ويمكن إعادة تدوير معظم أنواعها مثل زجاجات المياه والمنظفات. إعادة تدويرها توفر كميات كبيرة من الطاقة.',
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=800',
    recyclable: true
  },
  {
    id: 'glass',
    name: 'الزجاج',
    description: 'الزجاج مادة مستدامة بنسبة 100%، حيث يمكن إعادة تدويره إلى ما لا نهاية دون فقدان جودته أو نقائه.',
    image: 'https://images.unsplash.com/photo-1536939459926-301728717817?auto=format&fit=crop&q=80&w=800',
    recyclable: true
  },
  {
    id: 'paper',
    name: 'الورق والكرتون',
    description: 'الورق والكرتون من أسهل المواد في إعادة التدوير. تدوير الورق ينقذ ملايين الأشجار سنوياً ويقلل من تلوث المياه.',
    image: 'https://images.unsplash.com/photo-1595273670150-db0a3d39074f?auto=format&fit=crop&q=80&w=800',
    recyclable: true
  },
  {
    id: 'metal',
    name: 'المعادن',
    description: 'المعادن مثل الألومنيوم والحديد لها قيمة عالية جداً في إعادة التدوير، حيث توفر 95% من الطاقة اللازمة للإنتاج الجديد.',
    image: 'https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&q=80&w=800',
    recyclable: true
  },
  {
    id: 'electronics',
    name: 'الإلكترونيات',
    description: 'تحتوي الأجهزة القديمة على معادن ثمينة ومواد خطرة. يجب إعادة تدويرها في مراكز متخصصة لاستعادة الموارد وحماية البيئة.',
    image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=800',
    recyclable: true
  },
  {
    id: 'organic',
    name: 'النفايات العضوية',
    description: 'بقايا الطعام والمخلفات الزراعية. يمكن تحويلها إلى سماد عضوي غني للتربة بدلاً من إرسالها إلى المدافن.',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800',
    recyclable: true
  },
  {
    id: 'batteries',
    name: 'البطاريات',
    description: 'تحتوي على مواد كيميائية سامة. لا يجب التخلص منها مع النفايات العادية، بل تسليمها لنقاط تجميع مخصصة.',
    image: 'https://images.unsplash.com/photo-1590001158193-7903d8e7e497?auto=format&fit=crop&q=80&w=800',
    recyclable: true
  },
  {
    id: 'textiles',
    name: 'المنسوجات والملابس',
    description: 'يمكن إعادة استخدام الملابس القديمة أو إعادة تدوير أليافها لصناعة منتجات جديدة، مما يقلل من استهلاك المياه والتلوث.',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=800',
    recyclable: true
  }
];

export interface Article {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  image: string;
  date: string;
}

export const ARTICLES: Article[] = [
  {
    id: 'benefits-of-recycling',
    title: 'فوائد إعادة التدوير للبيئة والمجتمع',
    category: 'تعليمي',
    summary: 'تعرف على الأثر الإيجابي الكبير الذي يتركه التدوير على كوكبنا واقتصادنا المحلي.',
    content: `إعادة التدوير ليست مجرد وسيلة للتخلص من النفايات، بل هي ركيزة أساسية للتنمية المستدامة. 
    من أهم فوائدها:
    1. حماية الموارد الطبيعية: تقليل الحاجة لاستخراج مواد خام جديدة من الأرض، مما يحافظ على الغابات والمعادن والمياه.
    2. توفير الطاقة: تصنيع المنتجات من مواد معاد تدويرها يستهلك طاقة أقل بكثير من تصنيعها من مواد خام بكر.
    3. تقليل التلوث: إعادة التدوير تقلل من انبعاثات الغازات الدفيئة وتقلل من حجم النفايات في المدافن التي تلوث التربة والمياه الجوفية.
    4. دعم الاقتصاد المحلي: صناعة إعادة التدوير تخلق فرص عمل جديدة وتدعم الابتكار في مجال التكنولوجيا الخضراء.`,
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=800',
    date: '2024-03-09'
  },
  {
    id: 'how-to-recycle-common-materials',
    title: 'دليل تدوير المواد الشائعة في منزلك',
    category: 'نصائح',
    summary: 'كيف تفرق بين أنواع البلاستيك والورق والزجاج والمعادن وكيف تجهزها للتدوير بشكل صحيح.',
    content: `لضمان نجاح عملية التدوير، يجب اتباع خطوات بسيطة لكل مادة:
    - الورق والكرتون: تأكد من جفافه وخلوه من بقايا الطعام أو الزيوت. قم بطي الصناديق لتوفير المساحة.
    - البلاستيك: اشطف العبوات جيداً وتعرف على رمز التدوير أسفل العبوة. أزل الأغطية إذا كانت من مادة مختلفة.
    - الزجاج: افصل الأغطية المعدنية واشطف الزجاجات. لا تضع الزجاج المكسور في حاويات التدوير العادية.
    - المعادن: اشطف علب الطعام المعدنية وقم بضغط علب الألومنيوم لتوفير مساحة في حاوية التدوير.`,
    image: 'https://images.unsplash.com/photo-1595273670150-db0a3d39074f?auto=format&fit=crop&q=80&w=800',
    date: '2024-03-08'
  },
  {
    id: 'reduce-consumption-tips',
    title: '5 طرق بسيطة لتقليل استهلاك المواد يومياً',
    category: 'نصائح',
    summary: 'التقليل هو الخطوة الأولى والأهم قبل التدوير. إليك كيف تبدأ في تقليل بصمتك البيئية اليوم.',
    content: `1. استخدم أكياس التسوق القماشية القابلة لإعادة الاستخدام بدلاً من الأكياس البلاستيكية أحادية الاستخدام.
    2. تجنب المنتجات ذات التغليف المفرط واختر المنتجات التي تأتي في عبوات صديقة للبيئة.
    3. اختر المنتجات القابلة لإعادة الاستخدام مثل زجاجات المياه المعدنية وأكواب القهوة الدائمة.
    4. قلل من استخدام الورق عبر الاعتماد على الفواتير الإلكترونية والوثائق الرقمية.
    5. فكر مرتين قبل الشراء: اسأل نفسك هل أحتاج هذا المنتج حقاً أم أن هناك بديلاً مستداماً؟`,
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800',
    date: '2024-03-07'
  },
  {
    id: 'local-initiatives-bahrain',
    title: 'مبادرات إعادة التدوير في مملكة البحرين',
    category: 'أخبار',
    summary: 'أحدث الأخبار حول الجهود الوطنية والمحلية لتعزيز ثقافة التدوير وتحقيق أهداف الاستدامة في المملكة.',
    content: `تشهد مملكة البحرين حراكاً واسعاً نحو الاستدامة البيئية، ومن أبرز المبادرات الحالية:
    - توسيع شبكة حاويات التدوير الذكية في مختلف محافظات المملكة لتسهيل وصول المواطنين إليها.
    - إطلاق تطبيقات ذكية تتيح للمواطنين طلب جمع النفايات القابلة للتدوير من منازلهم مباشرة.
    - تكثيف الحملات التوعوية في المدارس والجامعات لغرس ثقافة الفرز من المصدر في الأجيال الناشئة.
    - تشجيع الاستثمارات في مصانع متطورة محلياً لمعالجة النفايات الإلكترونية والبلاستيكية وتحويلها إلى منتجات جديدة.`,
    image: 'https://images.unsplash.com/photo-1536939459926-301728717817?auto=format&fit=crop&q=80&w=800',
    date: '2024-03-06'
  }
];

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  summary: string;
  date: string;
  link?: string;
}

// لإضافة خبر جديد يدوياً، قم بإضافة كائن جديد إلى هذه المصفوفة:
export const BAHRAIN_NEWS: NewsItem[] = [
  {
    id: 'news-2026-2',
    title: 'البحرين تعلن عن تحقيق صفر نفايات ورقية في جميع الدوائر الحكومية',
    source: 'المجلس الأعلى للبيئة',
    summary: 'ضمن استراتيجية 2030، اكتمال التحول الرقمي الكامل وإعادة تدوير آخر شحنة ورقية من الأرشيف الوطني.',
    date: '2026-03-01'
  },
  {
    id: 'news-2026-1',
    title: 'تدشين أول محطة فرز ذكية تعمل بالذكاء الاصطناعي في محافظة العاصمة',
    source: 'وزارة شؤون البلديات والزراعة',
    summary: 'تقنية جديدة تتيح التعرف التلقائي على أنواع البلاستيك والمعادن لزيادة كفاءة التدوير بنسبة 40%.',
    date: '2026-02-15'
  },
  {
    id: 'news-1',
    title: 'إطلاق مبادرة "البحرين خضراء" لتعزيز فرز النفايات من المصدر',
    source: 'وزارة شؤون البلديات والزراعة',
    summary: 'تهدف المبادرة إلى توزيع حاويات فرز ملونة في الأحياء السكنية لزيادة معدلات إعادة التدوير في مختلف محافظات المملكة.',
    date: '2024-03-01'
  },
  {
    id: 'news-2',
    title: 'شراكة جديدة لتحويل النفايات الإلكترونية إلى موارد قيمة',
    source: 'المجلس الأعلى للبيئة',
    summary: 'توقيع اتفاقية مع شركات متخصصة لجمع ومعالجة الأجهزة الإلكترونية القديمة بطريقة آمنة بيئياً واستخلاص المعادن الثمينة منها.',
    date: '2024-02-15'
  },
  {
    id: 'news-3',
    title: 'افتتاح مركز جديد لإعادة تدوير البلاستيك في منطقة سلمان الصناعية',
    source: 'أخبار الخليج',
    summary: 'المركز الجديد يستخدم تقنيات حديثة لتحويل المخلفات البلاستيكية إلى حبيبات تدخل في صناعات تحويلية محلية.',
    date: '2024-01-20'
  }
];

export interface CompanyLocation {
  name: string;
  url: string;
}

export const COMPANY_LOCATIONS: CompanyLocation[] = [
  {
    name: "Nidukki Trading Co. W.L.L.(Sitra)",
    url: "https://maps.app.goo.gl/oHUmWqYUF5sHHWgy5"
  },
  {
    name: "Alfa Express W.L.L.(Manama)",
    url: "https://maps.app.goo.gl/r3XqhtgxjdYf2Xjk8"
  },
  {
    name: "Masar (Bahrain Contract Cleaning).(Salmabad)",
    url: "https://maps.app.goo.gl/ZGBj22i6zzEK2eRt7"
  },
  {
    name: "Garbage point (Janabiya)",
    url: "https://maps.app.goo.gl/NnHvTVoFYEeNgroY8"
  }
];

export const CONTAINER_LOCATIONS: CompanyLocation[] = [
  {
    name: "Recycling Bins (Saar)",
    url: "https://maps.app.goo.gl/kD34u3eefY9jg6BF7"
  },
  {
    name: "Recycling Bins (Maqaba)",
    url: "https://maps.app.goo.gl/qNzpzcE1qp3tvyAr8"
  },
  {
    name: "Recycling Bins (Jannusan)",
    url: "https://maps.app.goo.gl/oWwXtgAPhknHsuLN9"
  },
  {
    name: "Recycling Bins(Hamad Town)",
    url: "https://maps.app.goo.gl/B16UFJcPJstmobaD8"
  },
  {
    name: "Recycling Bins(Isa Town)",
    url: "https://maps.app.goo.gl/1rLdsqmaQLLYL6Tu6"
  }
];

export const RECYCLING_SYMBOLS = [
  { code: "1", name: "PETE", desc: "البولي إيثيلين تيريفثاليت", examples: "زجاجات المياه، المشروبات الغازية", recyclable: true },
  { code: "2", name: "HDPE", desc: "بولي إيثيلين عالي الكثافة", examples: "عبوات الحليب، المنظفات، الشامبو", recyclable: true },
  { code: "3", name: "PVC", desc: "بولي فينيل كلوريد", examples: "أنابيب السباكة، ألعاب الأطفال", recyclable: false },
  { code: "4", name: "LDPE", desc: "بولي إيثيلين منخفض الكثافة", examples: "أكياس التسوق، الأغلفة البلاستيكية", recyclable: true },
  { code: "5", name: "PP", desc: "بولي بروبيلين", examples: "علب الزبادي، أغطية الزجاجات، القش", recyclable: true },
  { code: "6", name: "PS", desc: "بوليسترين", examples: "أكواب القهوة، علب الوجبات السريعة", recyclable: false },
  { code: "7", name: "OTHER", desc: "أنواع أخرى", examples: "النظارات الشمسية، حافظات الكمبيوتر", recyclable: false }
];

export const SORTING_BEST_PRACTICES = [
  { title: "الشطف والتجفيف", desc: "اشطف بقايا الطعام من العبوات وجففها جيداً لمنع تلوث المواد الأخرى.", icon: "Droplets" },
  { title: "الضغط والطي", desc: "قم بضغط علب الألومنيوم وطي صناديق الكرتون لتوفير مساحة أكبر في الحاوية.", icon: "Minimize" },
  { title: "فصل الأغطية", desc: "افصل الأغطية إذا كانت من مادة مختلفة عن العبوة الأساسية.", icon: "XCircle" },
  { title: "لا للأكياس البلاستيكية", desc: "لا تضع المواد القابلة للتدوير داخل أكياس بلاستيكية؛ ضعها مباشرة في الحاوية.", icon: "Ban" }
];

export const NON_RECYCLABLES = [
  { name: "الورق الملوث بالزيوت", desc: "مثل صناديق البيتزا الملوثة بالدهون.", icon: "Pizza" },
  { name: "المناديل الورقية", desc: "المناديل المستعملة والورق الصحي.", icon: "Wind" },
  { name: "السيراميك والبورسلين", desc: "الأطباق والأكواب المكسورة.", icon: "Coffee" },
  { name: "المرايا والزجاج المقسى", desc: "زجاج النوافذ والمرايا.", icon: "Layout" }
];

export interface Material {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  howTo: string[];
  impact: string;
}

export const MATERIALS: Material[] = [
  {
    id: 'plastic',
    name: 'البلاستيك',
    icon: 'Recycle',
    color: 'text-blue-600 bg-blue-50',
    description: 'الزجاجات، العبوات، والأكياس البلاستيكية.',
    howTo: ['تأكد من إفراغ المحتويات', 'اشطف العبوة بالماء', 'أزل الأغطية إذا كانت من نوع مختلف'],
    impact: 'إعادة تدوير طن واحد من البلاستيك يوفر ما يعادل 5,774 كيلوواط ساعة من الطاقة.'
  },
  {
    id: 'paper',
    name: 'الورق والكرتون',
    icon: 'FileText',
    color: 'text-amber-600 bg-amber-50',
    description: 'الصحف، المجلات، الصناديق الكرتونية.',
    howTo: ['تأكد من جفاف الورق', 'أزل أي دبابيس أو أشرطة لاصقة كبيرة', 'قم بطي الصناديق لتوفير المساحة'],
    impact: 'إعادة تدوير طن واحد من الورق ينقذ حوالي 17 شجرة.'
  },
  {
    id: 'glass',
    name: 'الزجاج',
    icon: 'GlassWater',
    color: 'text-emerald-600 bg-emerald-50',
    description: 'المرطبانات، الزجاجات الملونة والشفافة.',
    howTo: ['اشطف الزجاج جيداً', 'افصل الزجاج حسب اللون إذا كان ذلك متاحاً', 'لا تضع الزجاج المكسور في حاويات التدوير العادية'],
    impact: 'يمكن إعادة تدوير الزجاج إلى ما لا نهاية دون فقدان الجودة.'
  },
  {
    id: 'metal',
    name: 'المعادن',
    icon: 'Container',
    color: 'text-stone-600 bg-stone-50',
    description: 'علب الألومنيوم، علب الطعام المعدنية.',
    howTo: ['اشطف العلب من بقايا الطعام', 'قم بضغط العلب لتوفير المساحة', 'تأكد من أنها معادن وليست مواد مختلطة'],
    impact: 'إعادة تدوير الألومنيوم يوفر 95% من الطاقة اللازمة لإنتاجه من المواد الخام.'
  }
];
