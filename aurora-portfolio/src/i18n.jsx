import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { profile, skills } from './data/site.js'

/**
 * Bilingual dictionary. Every visible UI string lives here.
 * Switching the language swaps the dictionary and flips dir/lang on <html>.
 */
export const DICT = {
  en: {
    dir: 'ltr',
    lang: 'en',
    nav: {
      home: 'Home',
      work: 'Work',
      services: 'Services',
      story: 'Story',
      about: 'About',
      contact: 'Contact'
    },
    hero: {
      kicker: 'Web developer · Building toward full-stack',
      name: 'Mohamed Hafez',
      role: 'Web Developer',
      headline1: 'I build modern',
      headline2: 'web products',
      headline3: 'that earn trust.',
      intro:
        'Fast, responsive websites and web apps: business sites, online stores, dashboards and AI-powered interfaces — designed to look sharp and built to last.',
      cta: 'View my work',
      cta2: "Let's talk",
      status: 'Open to projects and collaboration',
      scroll: 'Scroll to explore',
      dropHint: 'Meet the drop',
      stats: [
        { value: '06', label: 'Concept builds' },
        { value: 'EN / AR', label: 'Bilingual sites' },
        { value: '100%', label: 'Responsive' }
      ]
    },
    work: {
      label: 'Selected work',
      title: 'Six products. Real problems.',
      sub: 'Each entry is a concept project that I design and build myself. They are not client engagements yet — the label says so, and every field is ready for a real screenshot, demo and case study.',
      problem: 'The problem',
      solution: 'The approach',
      features: 'Key features',
      tech: 'Technologies',
      role: 'My role',
      purpose: 'Purpose',
      status: 'Status',
      caseStudy: 'View case study',
      close: 'Close case study',
      demo: 'View live demo',
      repo: 'View code',
      statusConcept: 'Concept project · In development',
      statusLive: 'Live',
      conceptsNote:
        'Concept project: self-initiated design and build work. Not a client project, and no results are claimed.'
    },
    services: {
      label: 'Services',
      title: 'What I can build for you.',
      sub: 'Clear scope, honest timelines and a site you can maintain after launch.',
      cta: 'Start a project',
      items: [
        {
          title: 'Business websites',
          desc: 'A clear, credible site that explains what you do and turns visitors into enquiries.',
          points: ['Positioning and copy structure', 'Service pages', 'Contact and inquiry flow']
        },
        {
          title: 'E-commerce websites',
          desc: 'A storefront that is fast on a phone and simple to buy from.',
          points: ['Catalogue and filters', 'Cart and checkout flow', 'Product and order structure']
        },
        {
          title: 'Landing pages',
          desc: 'One page with one goal: launch a product, collect leads, or test an idea.',
          points: ['Conversion-focused layout', 'Fast load and SEO basics', 'Clear primary action']
        },
        {
          title: 'Web applications',
          desc: 'Interactive tools and platforms with accounts, data and real workflows.',
          points: ['React front-end', 'API integration', 'Loading, empty and error states']
        },
        {
          title: 'Dashboards',
          desc: 'Turn raw data into views your team can actually read and act on.',
          points: ['Data tables and charts', 'Filters and saved views', 'Readable dark interface']
        },
        {
          title: 'AI-powered web apps',
          desc: 'Practical AI features inside a clear interface — not a chatbot bolted onto a page.',
          points: ['LLM API integration', 'Streaming and citations', 'Sensible fallbacks']
        }
      ]
    },
    process: {
      label: 'Process',
      title: 'Five steps, no surprises.',
      sub: 'Every project follows the same sequence, so you always know what happens next.',
      steps: [
        { title: 'Understand the idea', desc: 'We talk about your goal, your audience and what success looks like. I ask questions before I write code.' },
        { title: 'Plan', desc: 'I map the pages, structure the content and agree on scope, priorities and a realistic timeline.' },
        { title: 'Design and build', desc: 'Layout and interface first, then development. You see progress in the browser, not only in screenshots.' },
        { title: 'Test', desc: 'I check the build on desktop, tablet and mobile, test the links and forms, and fix what breaks.' },
        { title: 'Deliver', desc: 'Launch, hand over the code and a short guide, and stay available for fixes and the next step.' }
      ]
    },
    story: {
      label: 'The story',
      kicker: 'A short story, told by a drop of water',
      title: 'Every build starts small.',
      sub: 'Press play and the drop of water tells you how I got here — in English or Arabic, with subtitles.',
      start: 'Play the story',
      sceneHint: 'Press play. The drop talks, and the words appear as it speaks.',
      play: 'Play',
      pause: 'Pause',
      resume: 'Resume',
      replay: 'Replay',
      narrationLang: 'Narration language',
      captions: 'Captions',
      captionsOn: 'Captions on',
      transcript: 'Read the transcript',
      transcriptHide: 'Hide transcript',
      progress: 'Story progress',
      lineOf: 'Line {n} of {total}',
      noVoice: 'This device has no {lang} voice. The story still plays with timed subtitles.',
      voiceArabic: 'Arabic',
      voiceEnglish: 'English',
      unsupported:
        'Your browser has no speech support. The story plays with timed subtitles instead.',
      muteNote: 'Narration uses your device voice. Subtitles stay in sync either way.',
      fallbackNote: '3D is unavailable here, so the drop is shown as a still illustration.',
      lines: [
        'I am Mohamed Hafez. I build for the web.',
        'It started with one simple question: how do websites actually work?',
        'The answer became a craft. HTML, CSS, JavaScript — one detail at a time.',
        'Now I build business sites, online stores, dashboards and AI-powered interfaces.',
        'I care about fast pages, clear design and code that someone can maintain.',
        'My next step is full-stack: complete products, from the database to the screen.',
        'If you have an idea, let us give it a form. It starts with one drop.'
      ]
    },
    about: {
      label: 'About',
      title: 'A developer in progress, on purpose.',
      bio1:
        'I’m Mohamed Hafez, a passionate Web Developer driven by technology, creativity, and innovation.',
      bio2:
        'I enjoy transforming ideas into digital experiences, building websites and applications, solving complex problems, and exploring new technologies.',
      bio3:
        'My interests span across web development, e-commerce, AI-powered applications, and interactive digital experiences.',
      bio4:
        'I’m constantly learning, improving my skills, and striving to write clean, high-quality code.',
      bio5:
        'My ambition is to become a professional Full-Stack Developer, build innovative digital products, and collaborate with companies and clients worldwide.',
      bio6: 'I believe every great idea deserves to become something extraordinary.',
      factsTitle: 'At a glance',
      facts: [
        { key: 'Role', value: 'Web Developer' },
        { key: 'Ambition', value: 'Full-Stack Developer' },
        { key: 'Focus', value: 'Web, e-commerce, AI interfaces' },
        { key: 'Languages', value: 'Arabic, English' },
        { key: 'Based in', value: 'Egypt' }
      ],
      principlesTitle: 'How I work',
      principles: [
        'Responsive by default — built for 360px first, then up.',
        'Performance is a feature: light bundles, lazy 3D, fast first paint.',
        'Clean, readable code with names you can follow.',
        'Accessibility and reduced-motion support from the start.',
        'Honest communication: what is done, what is not, and what comes next.'
      ],
      skillsTitle: 'Skills',
      skillsSub:
        'Levels are honest. “Working” means I have used it in a project I built myself. “Learning” and “exploring” are in progress.',
      skillLevels: { working: 'Working', learning: 'Learning', exploring: 'Exploring' },
      skillsGroups: {
        frontend: 'Frontend development',
        backend: 'Backend development',
        languages: 'Programming languages',
        databases: 'Databases',
        tools: 'Tools',
        ai: 'AI and emerging technologies'
      }
    },
    contact: {
      label: 'Contact',
      title: 'Have an idea? Let’s build it.',
      sub: 'Tell me what you need — a website, a store, a dashboard or something new. I reply to every message.',
      primary: 'Start a project',
      whatsappCta: 'WhatsApp me',
      emailCta: 'Email me',
      channels: [
        { key: 'email', name: 'Email', desc: 'For briefs, questions and full project details', handle: 'm56038918@gmail.com' },
        { key: 'whatsapp', name: 'WhatsApp', desc: 'For quick questions and a fast reply', handle: '01117768725' },
        { key: 'github', name: 'GitHub', desc: 'Code, experiments and this portfolio', handle: '@momoh-lang' }
      ],
      replyNote: 'Usually replies within one working day.',
      footerNote: 'Designed and built by Mohamed Hafez.',
      rights: '© 2026 Mohamed Hafez. All rights reserved.'
    },
    misc: {
      langLabel: 'العربية',
      langSwitchLabel: 'Switch language to Arabic',
      skip: 'Skip to main content',
      menu: 'Open menu',
      close: 'Close menu',
      backToTop: 'Back to top',
      webglNote: 'WebGL is unavailable — a static version is shown instead.',
      reducedMotionNote: 'Reduced motion is on — animations are minimized.'
    }
  },

  ar: {
    dir: 'rtl',
    lang: 'ar',
    nav: {
      home: 'الرئيسية',
      work: 'أعمالي',
      services: 'الخدمات',
      story: 'قصتي',
      about: 'من أنا',
      contact: 'تواصل'
    },
    hero: {
      kicker: 'مطوّر ويب · في طريقي إلى Full-Stack',
      name: 'محمد حافظ',
      role: 'مطوّر ويب',
      headline1: 'أبني منتجات',
      headline2: 'ويب حديثة',
      headline3: 'تكسب ثقة الناس.',
      intro:
        'مواقع وتطبيقات ويب سريعة ومتجاوبة: مواقع أعمال، ومتاجر إلكترونية، ولوحات تحكم، وواجهات مدعومة بالذكاء الاصطناعي — تصميم أنيق وبناء يدوم.',
      cta: 'شاهد أعمالي',
      cta2: 'لنتحدث',
      status: 'متاح للمشاريع والتعاون',
      scroll: 'مرّر للاستكشاف',
      dropHint: 'تعرّف على القطرة',
      stats: [
        { value: '٠٦', label: 'مشاريع تصوّرية' },
        { value: 'EN / AR', label: 'مواقع بلغتين' },
        { value: '١٠٠٪', label: 'متجاوب' }
      ]
    },
    work: {
      label: 'أعمال مختارة',
      title: 'ستة منتجات. مشكلات حقيقية.',
      sub: 'كل مشروع هنا تصوّري، أصممه وأبنيه بنفسي. ليست مشاريع عملاء بعد — والملصق يقول ذلك، وكل حقل جاهز لصورة حقيقية وعرض حي ودراسة حالة.',
      problem: 'المشكلة',
      solution: 'الحل المقترح',
      features: 'أبرز الميزات',
      tech: 'التقنيات',
      role: 'دوري',
      purpose: 'الغرض',
      status: 'الحالة',
      caseStudy: 'شاهد دراسة الحالة',
      close: 'إغلاق دراسة الحالة',
      demo: 'شاهد العرض الحي',
      repo: 'شاهد الكود',
      statusConcept: 'مشروع تصوّري · قيد التطوير',
      statusLive: 'متاح',
      conceptsNote:
        'مشروع تصوّري: تصميم وبناء بمبادرة شخصية. ليس مشروع عميل، ولا أزعم أي نتائج.'
    },
    services: {
      label: 'الخدمات',
      title: 'ما أستطيع بناءه لك.',
      sub: 'نطاق واضح، ومواعيد صادقة، وموقع تستطيع صيانته بعد الإطلاق.',
      cta: 'ابدأ مشروعًا',
      items: [
        {
          title: 'مواقع الأعمال',
          desc: 'موقع واضح وموثوق يشرح ما تفعله ويحوّل الزائر إلى استفسار.',
          points: ['تحديد الموضع وبنية المحتوى', 'صفحات الخدمات', 'التواصل ونموذج الاستفسار']
        },
        {
          title: 'المتاجر الإلكترونية',
          desc: 'متجر سريع على الهاتف وسهل الشراء منه.',
          points: ['الكتالوج والفلاتر', 'السلة ومسار الدفع', 'بنية المنتجات والطلبات']
        },
        {
          title: 'صفحات الهبوط',
          desc: 'صفحة واحدة بهدف واحد: إطلاق منتج، أو جمع بيانات، أو اختبار فكرة.',
          points: ['تخطيط يخدم التحويل', 'سرعة التحميل وأساسيات SEO', 'دعوة رئيسية واضحة']
        },
        {
          title: 'تطبيقات الويب',
          desc: 'أدوات ومنصات تفاعلية بحسابات وبيانات وسير عمل حقيقي.',
          points: ['واجهة React', 'ربط واجهات API', 'حالات تحميل وفراغ وخطأ']
        },
        {
          title: 'لوحات التحكم',
          desc: 'حوّل البيانات الخام إلى عروض يستطيع فريقك قراءتها والتصرف بناءً عليها.',
          points: ['جداول ورسوم بيانية', 'فلاتر وعروض محفوظة', 'واجهة داكنة سهلة القراءة']
        },
        {
          title: 'تطبيقات مدعومة بالذكاء الاصطناعي',
          desc: 'ميزات ذكاء اصطناعي عملية داخل واجهة واضحة — لا مجرد روبوت محادثة ملصق على الصفحة.',
          points: ['ربط واجهات نماذج اللغة', 'ردود متدفقة ومصادر', 'بدائل آمنة عند الفشل']
        }
      ]
    },
    process: {
      label: 'طريقة العمل',
      title: 'خمس خطوات، بلا مفاجآت.',
      sub: 'كل مشروع يتبع التسلسل نفسه، فتعرف دائمًا ما التالي.',
      steps: [
        { title: 'فهم الفكرة', desc: 'نتحدث عن هدفك وجمهورك وما يعنيه النجاح. أسأل قبل أن أكتب الكود.' },
        { title: 'التخطيط', desc: 'أرسم الصفحات وأرتّب المحتوى وأتفق معك على النطاق والأولويات وجدول زمني واقعي.' },
        { title: 'التصميم والتطوير', desc: 'التخطيط والواجهة أولًا، ثم البرمجة. ترى التقدم في المتصفح لا في الصور فقط.' },
        { title: 'الاختبار', desc: 'أفحص البناء على الحاسوب واللوحي والهاتف، وأختبر الروابط والنماذج، وأصلح ما يتعطل.' },
        { title: 'التسليم', desc: 'الإطلاق، وتسليم الكود ودليل قصير، والبقاء متاحًا للإصلاحات والخطوة التالية.' }
      ]
    },
    story: {
      label: 'القصة',
      kicker: 'قصة قصيرة ترويها قطرة ماء',
      title: 'كل بناء يبدأ صغيرًا.',
      sub: 'اضغط تشغيل، وستحكي لك القطرة كيف وصلت إلى هنا — بالعربية أو الإنجليزية، مع ترجمة نصية.',
      start: 'شغّل القصة',
      sceneHint: 'اضغط تشغيل. تتحدث القطرة، وتظهر الكلمات مع كلامها.',
      play: 'تشغيل',
      pause: 'إيقاف مؤقت',
      resume: 'متابعة',
      replay: 'إعادة',
      narrationLang: 'لغة الرواية',
      captions: 'الترجمة النصية',
      captionsOn: 'الترجمة ظاهرة',
      transcript: 'اقرأ النص كاملًا',
      transcriptHide: 'إخفاء النص',
      progress: 'تقدم القصة',
      lineOf: 'السطر {n} من {total}',
      noVoice: 'لا يوجد صوت ناطق بال{lang} على هذا الجهاز. ستُعرض القصة بترجمة نصية موقوتة.',
      voiceArabic: 'عربية',
      voiceEnglish: 'إنجليزية',
      unsupported: 'متصفحك لا يدعم النطق. ستُعرض القصة بترجمة نصية موقوتة.',
      muteNote: 'الرواية تستخدم صوت جهازك. الترجمة تبقى متزامنة في كل الحالات.',
      fallbackNote: 'الرسوم ثلاثية الأبعاد غير متاحة هنا، لذلك تظهر القطرة كرسم ثابت.',
      lines: [
        'أنا محمد حافظ. أبني للويب.',
        'بدأ الأمر بسؤال بسيط: كيف تعمل المواقع فعلًا؟',
        'تحوّل الجواب إلى حرفة. HTML وCSS وجافاسكربت — تفصيلة بعد تفصيلة.',
        'اليوم أبني مواقع أعمال، ومتاجر إلكترونية، ولوحات تحكم، وواجهات مدعومة بالذكاء الاصطناعي.',
        'أهتم بالصفحات السريعة، والتصميم الواضح، والكود الذي يستطيع غيري صيانته.',
        'خطوتي التالية هي Full-Stack: منتجات كاملة، من قاعدة البيانات إلى الشاشة.',
        'إن كانت لديك فكرة، لنمنحها شكلًا. تبدأ الأمر بقطرة واحدة.'
      ]
    },
    about: {
      label: 'من أنا',
      title: 'مطوّر يتقدّم بخطى واعية.',
      bio1: 'أنا محمد حافظ، مطوّر ويب شغوف تقوده التقنية والإبداع والابتكار.',
      bio2: 'أحب تحويل الأفكار إلى تجارب رقمية، وبناء المواقع والتطبيقات، وحل المشكلات المعقدة، واستكشاف التقنيات الجديدة.',
      bio3: 'تمتد اهتماماتي إلى تطوير الويب والتجارة الإلكترونية والتطبيقات المدعومة بالذكاء الاصطناعي والتجارب الرقمية التفاعلية.',
      bio4: 'أتعلم باستمرار، وأطوّر مهاراتي، وأسعى إلى كتابة كود نظيف عالي الجودة.',
      bio5: 'طموحي أن أصبح مطوّر Full-Stack محترفًا، وأبني منتجات رقمية مبتكرة، وأتعاون مع شركات وعملاء حول العالم.',
      bio6: 'أؤمن أن كل فكرة عظيمة تستحق أن تصبح شيئًا استثنائيًا.',
      factsTitle: 'باختصار',
      facts: [
        { key: 'المسار', value: 'مطوّر ويب' },
        { key: 'الطموح', value: 'مطوّر Full-Stack' },
        { key: 'التركيز', value: 'الويب والتجارة والذكاء الاصطناعي' },
        { key: 'اللغات', value: 'العربية والإنجليزية' },
        { key: 'المقر', value: 'مصر' }
      ],
      principlesTitle: 'كيف أعمل',
      principles: [
        'التجاوب أولًا — أبني لشاشة 360 بكسل ثم أصعد.',
        'الأداء ميزة: حزم خفيفة، وتحويل ثلاثي الأبعاد عند الحاجة، وأول رسم سريع.',
        'كود نظيف وقابل للقراءة بأسماء واضحة.',
        'سهولة الوصول ودعم تقليل الحركة من البداية.',
        'تواصل صادق: ما تم، وما لم يتم، وما يأتي بعد ذلك.'
      ],
      skillsTitle: 'المهارات',
      skillsSub: 'المستويات صادقة. «عملي» تعني أنني استخدمتها في مشروع بنيته بنفسي. «أتعلم» و«أستكشف» قيد التقدم.',
      skillLevels: { working: 'عملي', learning: 'أتعلم', exploring: 'أستكشف' },
      skillsGroups: {
        frontend: 'تطوير الواجهات',
        backend: 'تطوير الخلفية',
        languages: 'لغات البرمجة',
        databases: 'قواعد البيانات',
        tools: 'الأدوات',
        ai: 'الذكاء الاصطناعي والتقنيات الناشئة'
      }
    },
    contact: {
      label: 'تواصل',
      title: 'لديك فكرة؟ لنبنِها.',
      sub: 'أخبرني بما تحتاج — موقع أو متجر أو لوحة تحكم أو شيء جديد. أرد على كل رسالة.',
      primary: 'ابدأ مشروعًا',
      whatsappCta: 'راسلني على واتساب',
      emailCta: 'أرسل بريدًا',
      channels: [
        { key: 'email', name: 'البريد الإلكتروني', desc: 'للتفاصيل والعروض والأسئلة', handle: 'm56038918@gmail.com' },
        { key: 'whatsapp', name: 'واتساب', desc: 'للأسئلة السريعة والرد العاجل', handle: '01117768725' },
        { key: 'github', name: 'جيت هاب', desc: 'الكود والتجارب وهذا الموقع', handle: '@momoh-lang' }
      ],
      replyNote: 'يرد عادة في غضون يوم عمل واحد.',
      footerNote: 'تصميم وبناء محمد حافظ.',
      rights: '© ٢٠٢٦ محمد حافظ. جميع الحقوق محفوظة.'
    },
    misc: {
      langLabel: 'English',
      langSwitchLabel: 'التبديل إلى الإنجليزية',
      skip: 'تخطَّ إلى المحتوى الرئيسي',
      menu: 'افتح القائمة',
      close: 'أغلق القائمة',
      backToTop: 'إلى الأعلى',
      webglNote: 'WebGL غير متاح — نعرض نسخة ثابتة بدلًا منه.',
      reducedMotionNote: 'تقليل الحركة مفعّل — تم تبسيط الحركات.'
    }
  }
}

const LangContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = window.localStorage.getItem('mh-lang')
      if (saved === 'ar' || saved === 'en') return saved
      return navigator.language && navigator.language.startsWith('ar') ? 'ar' : 'en'
    } catch {
      return 'en'
    }
  })

  useEffect(() => {
    const d = DICT[lang]
    document.documentElement.lang = d.lang
    document.documentElement.dir = d.dir
    try {
      window.localStorage.setItem('mh-lang', lang)
    } catch {
      /* private mode — non-fatal */
    }
  }, [lang])

  const value = useMemo(
    () => ({
      lang,
      t: DICT[lang],
      isRTL: lang === 'ar',
      skills,
      profile,
      toggle: () => setLang((l) => (l === 'en' ? 'ar' : 'en'))
    }),
    [lang]
  )

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
