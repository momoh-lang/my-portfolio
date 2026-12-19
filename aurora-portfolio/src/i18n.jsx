import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

/**
 * Bilingual dictionary. Every visible string in the app is keyed here.
 * Toggling the language swaps the dictionary and flips `dir` on <html>,
 * triggering a GSAP crossfade in the LanguageProvider consumer.
 */
export const DICT = {
  en: {
    dir: 'ltr',
    lang: 'en',
    nav: { home: 'Home', about: 'About', contact: 'Contact' },
    loader: { line: 'Composing the experience', enter: 'Enter' },
    hero: {
      kicker: 'Web Developer — Creative Developer',
      brand: 'Noor Rahman',
      headline1: 'I craft cinematic',
      headline2: 'web experiences',
      headline3: 'in three dimensions.',
      intro:
        'I am a web developer who treats the browser as a stage — blending precise engineering, WebGL and motion design into immersive digital worlds that people remember.',
      cta: 'Explore',
      scroll: 'Scroll to explore'
    },
    about: {
      label: 'About',
      title: 'The developer behind the light.',
      p1: 'My name is Noor Rahman, and I am a web developer devoted to the craft of building for the web. I spend my days turning ideas into fast, accessible, beautifully engineered products — and my nights exploring what the browser can become when it is treated as a canvas rather than a document.',
      p2: 'My practice lives at the intersection of code and art direction. I work with React, Three.js and modern web tooling to build interfaces that feel alive: scenes that respond to the cursor, stories that unfold with the scroll, and micro-interactions that make software feel human.',
      p3: 'I care about the fundamentals that nobody sees but everybody feels — performance budgets, accessibility, clean architecture — and the details everybody sees but rarely expects — light, depth, rhythm, and motion. To me, these are the same discipline.',
      identityTitle: 'Identity',
      identity: ['Engineer first', 'Designer at heart', 'Storyteller by instinct'],
      skillsTitle: 'Craft & Interests',
      skills: [
        { name: 'Creative Front-End Engineering', level: 'Core' },
        { name: 'React & Modern JavaScript', level: 'Core' },
        { name: 'Three.js / WebGL / R3F', level: 'Core' },
        { name: 'Motion Design & GSAP', level: 'Core' },
        { name: 'UI/UX & Art Direction', level: 'Focus' },
        { name: 'Performance & Accessibility', level: 'Focus' },
        { name: 'Interaction Prototyping', level: 'Focus' },
        { name: 'Generative & Experimental Web', level: 'Interest' }
      ]
    },
    contact: {
      label: 'Contact',
      title: 'Let’s build something unforgettable.',
      sub: 'Have an idea, a question, or a wild experiment in mind? My inbox is always open — pick a channel and say hello.',
      channels: [
        { key: 'email', name: 'Email', desc: 'For ideas, proposals and everything in between', handle: 'hello@noorrahman.dev' },
        { key: 'whatsapp', name: 'WhatsApp', desc: 'For quick hellos and instant conversations', handle: '+00 000 000 0000' },
        { key: 'linkedin', name: 'LinkedIn', desc: 'For professional connections and conversations', handle: '/in/noor-rahman' },
        { key: 'github', name: 'GitHub', desc: 'Where the code lives and evolves in the open', handle: '@noorrahman-dev' }
      ],
      note: 'This is a personal brand placeholder — contact details will be updated when provided.',
      footer: 'Designed & engineered with intent.',
      rights: '© 2026 Noor Rahman. All rights reserved.'
    },
    misc: {
      langLabel: 'العربية',
      skip: 'Skip to main content',
      reducedMotionNote: 'Reduced motion is respected — animations are minimized for your comfort.',
      webglNote: 'Your browser does not support WebGL — showing the static cinematic experience instead.'
    }
  },
  ar: {
    dir: 'rtl',
    lang: 'ar',
    nav: { home: 'الرئيسية', about: 'من أنا', contact: 'تواصل معي' },
    loader: { line: 'تركيب التجربة', enter: 'ابدأ' },
    hero: {
      kicker: 'مطوّر ويب — مطوّر إبداعي',
      brand: 'نور رحمن',
      headline1: 'أصنع تجارب ويب',
      headline2: 'سينمائية',
      headline3: 'في ثلاثة أبعاد.',
      intro:
        'أنا مطوّر ويب يتعامل مع المتصفح كأنه مسرح — أدمج الهندسة الدقيقة مع WebGL وتصميم الحركة لأبني عوالم رقمية غامرة تبقى في الذاكرة.',
      cta: 'استكشف',
      scroll: 'مرّر للاستكشاف'
    },
    about: {
      label: 'من أنا',
      title: 'المطوّر الذي يقف خلف الضوء.',
      p1: 'اسمي نور رحمن، وأنا مطوّر ويب شغوف بصناعة كل ما يُبنى للويب. أقضي أيامي في تحويل الأفكار إلى منتجات سريعة وميسّرة ومصممة بهندسة أنيقة — ولياليّ في استكشاف ما يمكن أن يصبح عليه المتصفح حين نعامله كلوحة فنية لا كمستند جامد.',
      p2: 'تعيش ممارستي عند نقطة التقاء الكود بتوجيه الفن. أعمل مع React وThree.js وأدوات الويب الحديثة لبناء واجهات تشعر أنها حيّة: مشاهد تستجيب للمؤشر، وحكايات تنكشف مع التمرير، وتفاصيل تفاعلية تمنح البرمجيات روحًا إنسانية.',
      p3: 'أهتم بالأساسيات التي لا يراها أحد لكن يشعر بها الجميع — الأداء، وسهولة الوصول، والبنية النظيفة — وبالتفاصيل التي يراها الجميع لكن قلّما يتوقعونها — الضوء، والعمق، والإيقاع، والحركة. بالنسبة لي، كلتاهما حرفة واحدة.',
      identityTitle: 'الهوية',
      identity: ['مهندس في الأساس', 'مصمم في القلب', 'راوٍ بالفطرة'],
      skillsTitle: 'الحرفة والاهتمامات',
      skills: [
        { name: 'هندسة الواجهات الإبداعية', level: 'الأساس' },
        { name: 'React وجافاسكربت الحديثة', level: 'الأساس' },
        { name: 'Three.js و WebGL و R3F', level: 'الأساس' },
        { name: 'تصميم الحركة و GSAP', level: 'الأساس' },
        { name: 'تجربة المستخدم والتوجيه الفني', level: 'تركيز' },
        { name: 'الأداء وسهولة الوصول', level: 'تركيز' },
        { name: 'نماذج التفاعل الأولية', level: 'تركيز' },
        { name: 'الويب التوليدي والتجريبي', level: 'اهتمام' }
      ]
    },
    contact: {
      label: 'تواصل',
      title: 'لنبنِ شيئًا لا يُنسى.',
      sub: 'لديك فكرة أو سؤال أو تجربة جريئة في ذهنك؟ بريدي مفتوح دائمًا — اختر قناة وقل مرحبًا.',
      channels: [
        { key: 'email', name: 'البريد الإلكتروني', desc: 'للأفكار والعروض وكل ما بينهما', handle: 'hello@noorrahman.dev' },
        { key: 'whatsapp', name: 'واتساب', desc: 'للتحيات السريعة والمحادثات الفورية', handle: '+00 000 000 0000' },
        { key: 'linkedin', name: 'لينكدإن', desc: 'للتواصل المهني والمحادثات', handle: '/in/noor-rahman' },
        { key: 'github', name: 'جيت هاب', desc: 'حيث يعيش الكود ويتطور في العلن', handle: '@noorrahman-dev' }
      ],
      note: 'هذه بيانات تجربة لهوية شخصية — سيتم تحديث بيانات التواصل فور توفرها.',
      footer: 'مصمم ومبرمج بعناية وهدف.',
      rights: '© 2026 نور رحمن. جميع الحقوق محفوظة.'
    },
    misc: {
      langLabel: 'English',
      skip: 'تخطَّ إلى المحتوى الرئيسي',
      reducedMotionNote: 'تم تفعيل تقليل الحركة — تم تبسيط الحركات من أجلك.',
      webglNote: 'متصفحك لا يدعم WebGL — نعرض لك التجربة السينمائية الثابتة.'
    }
  }
}

const LangContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = window.localStorage.getItem('nr-lang')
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
      window.localStorage.setItem('nr-lang', lang)
    } catch {
      /* private mode — non-fatal */
    }
  }, [lang])

  const value = useMemo(
    () => ({
      lang,
      t: DICT[lang],
      isRTL: lang === 'ar',
      toggle: () => setLang((l) => (l === 'en' ? 'ar' : 'en'))
    }),
    [lang]
  )

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
