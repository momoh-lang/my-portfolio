/**
 * Project data. Every project is a CONCEPT in development until a real build,
 * demo URL and screenshots exist. Add them here and the UI updates.
 *
 * demoUrl / repoUrl / preview: leave null until a real, working link or image
 * exists. The "View live demo" button only renders when demoUrl is set.
 */
export const projects = [
  {
    id: 'technology-company',
    number: '01',
    kind: 'corporate',
    accent: '#79e6da',
    status: 'concept',
    year: '2026',
    demoUrl: null,
    repoUrl: null,
    preview: null,
    tech: ['React', 'Vite', 'CSS', 'Responsive design'],
    en: {
      title: 'Technology Company Website',
      category: 'Business website',
      summary:
        'A clear corporate site for a technology company: what they build, proof of their work, and a direct path to a conversation.',
      role:
        'Design, front-end build',
      purpose:
        'Show how a technology company can explain its work in one clear visit.',
      problem:
        'Growing technology companies often look smaller online than they are. Visitors cannot tell what the company does, who it serves, or how to start a project.',
      solution:
        'A focused marketing site with a sharp value proposition, service pages, case-study style project sections, team credibility and one repeated call to action.',
      features: [
        'Editorial home page with clear positioning',
        'Service and capability sections',
        'Case-study layout for selected work',
        'Contact form and scheduling CTA',
        'Full responsive layout with fast loading'
      ]
    },
    ar: {
      title: 'موقع شركة تقنية',
      category: 'موقع أعمال',
      summary:
        'موقع مؤسسي واضح لشركة تقنية: ماذا تبني، وكيف تُثبت عملها، ومسار مباشر للتواصل.',
      role:
        'التصميم وبناء الواجهة',
      purpose:
        'أن يُظهر كيف تشرح شركة تقنية عملها في زيارة واحدة واضحة.',
      problem:
        'كثير من الشركات التقنية الناشئة تبدو أصغر على الإنترنت مما هي عليه. لا يعرف الزائر ماذا تفعل الشركة، ولا لمن تقدم خدماتها، ولا كيف يبدأ مشروعًا.',
      solution:
        'موقع تسويقي مركّز بعرض قيمة واضح، وأقسام خدمات، وعرض مشاريع بأسلوب دراسة حالة، ومصداقية للفريق، ودعوة واحدة متكررة للتواصل.',
      features: [
        'صفحة رئيسية بأسلوب تحريري وتحديد موضع واضح',
        'أقسام الخدمات والقدرات',
        'تخطيط دراسات حالة لأعمال مختارة',
        'نموذج تواصل ودعوة لحجز موعد',
        'تخطيط متجاوب بالكامل مع تحميل سريع'
      ]
    }
  },
  {
    id: 'ecommerce-store',
    number: '02',
    kind: 'commerce',
    accent: '#e7c9a1',
    status: 'concept',
    year: '2026',
    demoUrl: null,
    repoUrl: null,
    preview: null,
    tech: ['React', 'Vite', 'Node.js', 'MongoDB'],
    en: {
      title: 'E-commerce Store',
      category: 'Online store',
      summary:
        'A calm, premium storefront with a product catalogue, filters, a cart and a checkout flow that removes friction at every step.',
      role:
        'Design, storefront and checkout build',
      purpose:
        'Make buying on a phone quick and free of doubt about price and delivery.',
      problem:
        'Small brands lose sales when their store is slow, hard to browse on a phone, or unclear about price, delivery and returns.',
      solution:
        'A product-first store with quick filtering, clear pricing, persistent cart, a short checkout and honest delivery information on every product.',
      features: [
        'Product catalogue with search and filters',
        'Product pages with gallery and variants',
        'Cart with local persistence',
        'Guided checkout flow',
        'Admin structure for products and orders'
      ]
    },
    ar: {
      title: 'متجر إلكتروني',
      category: 'متجر أونلاين',
      summary:
        'متجر هادئ وفخم مع كتالوج منتجات وفلاتر وسلة شراء ومسار دفع يزيل العوائق خطوة بخطوة.',
      role:
        'التصميم وبناء المتجر والدفع',
      purpose:
        'أن يكون الشراء من الهاتف سريعًا وواضحًا في السعر والتوصيل.',
      problem:
        'العلامات الصغيرة تخسر مبيعات عندما يكون متجرها بطيئًا، أو صعب التصفح على الهاتف، أو غامضًا في السعر والتوصيل والإرجاع.',
      solution:
        'متجر يضع المنتج أولًا: فلاتر سريعة، أسعار واضحة، سلة محفوظة، دفع قصير، ومعلومات توصيل صادقة على كل منتج.',
      features: [
        'كتالوج منتجات مع بحث وفلاتر',
        'صفحات منتج مع معرض وخيارات',
        'سلة شراء محفوظة محليًا',
        'مسار دفع موجّه',
        'بنية لوحة إدارة للمنتجات والطلبات'
      ]
    }
  },
  {
    id: 'education-platform',
    number: '03',
    kind: 'education',
    accent: '#b7c4ff',
    status: 'concept',
    year: '2026',
    demoUrl: null,
    repoUrl: null,
    preview: null,
    tech: ['React', 'Vite', 'Node.js', 'MongoDB'],
    en: {
      title: 'Educational Platform',
      category: 'Learning platform',
      summary:
        'A learning platform with course structure, lessons, progress tracking and a reading experience built for long sessions.',
      role:
        'Design, platform build',
      purpose:
        'Keep learners oriented, so they always know the next lesson.',
      problem:
        'Learners drop out when a course has no clear path, no sense of progress, and no way to return to where they stopped.',
      solution:
        'A structured course map, clean lesson pages, visible progress, notes and a dashboard that shows the next useful step.',
      features: [
        'Course and lesson structure',
        'Progress tracking per lesson',
        'Reading-first lesson layout',
        'Learner dashboard',
        'Instructor content structure'
      ]
    },
    ar: {
      title: 'منصة تعليمية',
      category: 'منصة تعلّم',
      summary:
        'منصة تعلّم ببنية دورات ودروس وتتبع تقدم وتجربة قراءة مصممة للجلسات الطويلة.',
      role:
        'التصميم وبناء المنصة',
      purpose:
        'أن يبقى المتعلم على مسار واضح، فيعرف الدرس التالي دائمًا.',
      problem:
        'يتوقف المتعلمون عن الإكمال عندما تفتقر الدورة إلى مسار واضح، أو إحساس بالتقدم، أو طريقة للعودة إلى نقطة التوقف.',
      solution:
        'خريطة دورة منظمة، وصفحات دروس نظيفة، وتقدم ظاهر، وملاحظات، ولوحة تحكم توضح الخطوة المفيدة التالية.',
      features: [
        'بنية الدورات والدروس',
        'تتبع التقدم لكل درس',
        'تخطيط دروس يخدم القراءة أولًا',
        'لوحة تحكم للمتعلم',
        'بنية محتوى للمدرّب'
      ]
    }
  },
  {
    id: 'restaurant-cafe',
    number: '04',
    kind: 'restaurant',
    accent: '#e0a8a0',
    status: 'concept',
    year: '2026',
    demoUrl: null,
    repoUrl: null,
    preview: null,
    tech: ['React', 'Vite', 'CSS', 'GSAP'],
    en: {
      title: 'Restaurant / Cafe Website',
      category: 'Hospitality website',
      summary:
        'A warm, image-led site for a restaurant or cafe: menu, atmosphere, location and reservations in one short visit.',
      role:
        'Design, front-end build',
      purpose:
        'Answer three quick questions: what is on the menu, when you open, how to book.',
      problem:
        'Guests decide fast. If the menu, opening hours or booking route is hard to find on a phone, they go elsewhere.',
      solution:
        'A visual site with a mobile-first menu, clear hours and location, a reservation path in two taps and a strong sense of place.',
      features: [
        'Menu with categories and prices',
        'Hours, location and map link',
        'Reservation request flow',
        'Gallery and story sections',
        'Fast mobile-first experience'
      ]
    },
    ar: {
      title: 'موقع مطعم / مقهى',
      category: 'موقع ضيافة',
      summary:
        'موقع دافئ قائم على الصور لمطعم أو مقهى: القائمة والأجواء والموقع والحجز في زيارة قصيرة واحدة.',
      role:
        'التصميم وبناء الواجهة',
      purpose:
        'الإجابة عن ثلاثة أسئلة سريعة: ماذا في القائمة، ومتى تفتحون، وكيف أحجز.',
      problem:
        'يقرر الضيوف بسرعة. إذا صعُب العثور على القائمة أو مواعيد العمل أو الحجز على الهاتف، يذهبون إلى مكان آخر.',
      solution:
        'موقع بصري بقائمة تخدم الهاتف أولًا، ومواعيد وموقع واضح، وحجز في خطوتين، وإحساس قوي بالمكان.',
      features: [
        'قائمة بأقسام وأسعار',
        'المواعيد والموقع ورابط الخريطة',
        'نموذج طلب حجز',
        'أقسام معرض صور وقصة المكان',
        'تجربة سريعة تبدأ من الهاتف'
      ]
    }
  },
  {
    id: 'interactive-dashboard',
    number: '05',
    kind: 'dashboard',
    accent: '#9fe6b8',
    status: 'concept',
    year: '2026',
    demoUrl: null,
    repoUrl: null,
    preview: null,
    tech: ['React', 'Vite', 'REST APIs', 'CSS'],
    en: {
      title: 'Interactive Dashboard',
      category: 'Web application',
      summary:
        'A data dashboard that turns numbers into decisions: filters, live charts, comparison views and a readable dark interface.',
      role:
        'Design, data interface build',
      purpose:
        'Turn a spreadsheet of numbers into a view a team can act on.',
      problem:
        'Raw data in spreadsheets hides the answer. Teams waste time rebuilding the same report instead of acting on it.',
      solution:
        'A dashboard with a clear hierarchy, saved views, fast filters and charts that stay readable on any screen size.',
      features: [
        'Metric overview with trend indicators',
        'Filterable data table',
        'Interactive charts',
        'Saved views and date ranges',
        'Keyboard-friendly controls'
      ]
    },
    ar: {
      title: 'لوحة تحكم تفاعلية',
      category: 'تطبيق ويب',
      summary:
        'لوحة بيانات تحوّل الأرقام إلى قرارات: فلاتر، ورسوم حية، ومقارنات، وواجهة داكنة سهلة القراءة.',
      role:
        'التصميم وبناء واجهة البيانات',
      purpose:
        'تحويل جدول أرقام إلى عرض يستطيع الفريق التصرف بناءً عليه.',
      problem:
        'البيانات الخام في جداول لا تكشف الإجابة. تُهدر الفرق الوقت في إعادة بناء التقرير نفسه بدل التصرف بناءً عليه.',
      solution:
        'لوحة تحكم بتسلسل واضح، وعروض محفوظة، وفلاتر سريعة، ورسوم تبقى مقروءة على أي مقاس شاشة.',
      features: [
        'نظرة عامة على المؤشرات مع اتجاهات',
        'جدول بيانات قابل للتصفية',
        'رسوم بيانية تفاعلية',
        'عروض محفوظة ونطاقات زمنية',
        'تحكم مناسب للوحة المفاتيح'
      ]
    }
  },
  {
    id: 'ai-platform',
    number: '06',
    kind: 'ai',
    accent: '#c9aef5',
    status: 'concept',
    year: '2026',
    demoUrl: null,
    repoUrl: null,
    preview: null,
    tech: ['React', 'Vite', 'Node.js', 'LLM APIs'],
    en: {
      title: 'AI Platform',
      category: 'AI-powered web app',
      summary:
        'An AI workspace where a clear interface, streaming answers and visible sources keep the model useful and understandable.',
      role:
        'Design, interface build',
      purpose:
        'Keep an AI answer readable, sourced and easy to check.',
      problem:
        'AI tools often hide how an answer was produced. Users cannot trust, edit or verify the result.',
      solution:
        'A focused workspace: one task per screen, streaming responses, citations, editable prompts and a history that is easy to scan.',
      features: [
        'Streaming chat workspace',
        'Prompt library and history',
        'Source citations',
        'Clear loading and error states',
        'Usage limits and account views'
      ]
    },
    ar: {
      title: 'منصة ذكاء اصطناعي',
      category: 'تطبيق ويب بالذكاء الاصطناعي',
      summary:
        'مساحة عمل بالذكاء الاصطناعي بواجهة واضحة، وإجابات متدفقة، ومصادر ظاهرة تجعل النموذج مفيدًا ومفهومًا.',
      role:
        'التصميم وبناء الواجهة',
      purpose:
        'أن تبقى إجابة الذكاء الاصطناعي مقروءة وموثقة وسهلة التحقق.',
      problem:
        'أدوات الذكاء الاصطناعي كثيرًا ما تخفي كيف وصلت إلى الإجابة. لا يستطيع المستخدم أن يثق أو يعدّل أو يتحقق من النتيجة.',
      solution:
        'مساحة عمل مركزة: مهمة واحدة في كل شاشة، وردود متدفقة، ومراجع، وأوامر قابلة للتعديل، وسجل سهل التصفح.',
      features: [
        'مساحة محادثة بردود متدفقة',
        'مكتبة أوامر وسجل',
        'إحالات إلى المصادر',
        'حالات تحميل وخطأ واضحة',
        'حدود استخدام وعرض الحساب'
      ]
    }
  }
]
