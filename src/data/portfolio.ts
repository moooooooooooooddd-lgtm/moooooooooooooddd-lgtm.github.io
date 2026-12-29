export type Lang = 'ar' | 'en';

export type Localized<T = string> = {
  ar: T;
  en: T;
};

export type AudienceKey = 'companies' | 'clients' | 'community';
export type ProjectCategory = 'all' | 'civil-ai' | 'automation' | 'web';
export type ReelCategory = 'all' | 'ai' | 'civil' | 'journey';

export interface ProjectItem {
  id: string;
  year: string;
  category: Exclude<ProjectCategory, 'all'>;
  title: Localized;
  summary: Localized;
  role: Localized;
  cover: string;
  metrics: Localized;
  challenge: Localized;
  aiWorkflow: Localized;
  deliverables: Localized<string[]>;
  stack: string[];
  liveUrl: string;
  repoUrl: string;
  featured?: boolean;
  isSample?: boolean;
}

export interface VideoReelItem {
  id: string;
  category: Exclude<ReelCategory, 'all'>;
  title: Localized;
  subtitle: Localized;
  duration: string;
  videoSrc: string;
  posterSrc: string;
  notes: Localized;
  externalUrl?: string;
  isSample?: boolean;
}

export interface CapabilityGroup {
  id: string;
  title: Localized;
  description: Localized;
  items: {
    name: Localized;
    detail: Localized;
    tag: string;
  }[];
}

export interface MilestoneItem {
  period: string;
  title: Localized;
  organization: Localized;
  summary: Localized;
}

/**
 * ============================================================================
 *  MOSTAFA GOUDA — SINGLE-FILE PORTFOLIO DATA
 *  Edit your real projects, videos, social links, bio, and CV path right here.
 *  All sample items are marked with `isSample: true` for easy replacement.
 * ============================================================================
 */
export const portfolioData = {
  previewBanner: {
    ar: 'معاينة تصميم افتراضية ببيانات تجريبية — جميع المشاريع والفيديوهات جاهزة للتبديل ببياناتك الحقيقية من ملف واحد.',
    en: 'Design preview with sample projects & reels — ready to swap with your real links and videos from a single data file.',
  },
  profile: {
    name: {
      ar: 'مصطفى جوده',
      en: 'Mostafa Gouda',
    },
    monogram: 'MG',
    headline: {
      ar: 'هندسة مدني برؤية حديثة، وبناء مشاريع عملية بالذكاء الاصطناعي.',
      en: 'Civil engineering discipline, applied to building practical AI systems.',
    },
    subheadline: {
      ar: 'طالب بالسنة الأولى في كلية الهندسة — قسم مدني بجامعة الدلتا. أجمع بين الأساس الهندسي المنضبط وأدوات الذكاء الاصطناعي لبناء تطبيقات وأتمتة وحلول رقمية تخدم الشركات والعملاء، وأوثّق الرحلة بمحتوى تعليمي مبسّط.',
      en: 'First-year Civil Engineering student at Delta University. I combine structural discipline with modern AI workflows to ship digital products, automations, and clear educational content for companies, clients, and learners.',
    },
    location: {
      ar: 'مصر — جامعة الدلتا للعلوم والتكنولوجيا',
      en: 'Egypt — Delta University for Science & Technology',
    },
    coordinates: '31.4419° N · 31.4913° E',
    availability: {
      ar: 'متاح لفرص التدريب والمشاريع المستقلة',
      en: 'Available for internships & select client projects',
    },
    portrait: '/images/hero-cinema-poster.jpg',
    heroVideo: '/videos/hero-cinema.mp4',
    heroPoster: '/images/hero-cinema-poster.jpg',
    email: 'mostafa.gouda@example.com',
    whatsappNumber: '201000000000',
    cvUrl: '#contact',
    socials: [
      { label: 'GitHub', href: 'https://github.com/moooooooooooooddd-lgtm' },
      { label: 'LinkedIn', href: 'https://linkedin.com' },
      { label: 'YouTube', href: 'https://youtube.com' },
      { label: 'X / Twitter', href: 'https://x.com' },
    ],
  },

  nav: {
    works: { ar: 'المشاريع', en: 'Works' },
    reels: { ar: 'الفيديوهات', en: 'Reels' },
    capabilities: { ar: 'المهارات', en: 'Capabilities' },
    journey: { ar: 'المسار', en: 'Journey' },
    contact: { ar: 'تواصل', en: 'Contact' },
  },

  heroActions: {
    primary: { ar: 'استكشف المشاريع', en: 'Explore Selected Works' },
    secondary: { ar: 'ابدأ محادثة عمل', en: 'Start a Conversation' },
    cv: { ar: 'السيرة الذاتية', en: 'Resume / CV' },
  },

  audienceLenses: {
    heading: {
      ar: 'كيف أضيف قيمة حسب احتياجك',
      en: 'How I create value for your goal',
    },
    tabs: [
      {
        key: 'companies' as AudienceKey,
        label: { ar: 'للشركات والتوظيف', en: 'For Companies & Hiring' },
        title: {
          ar: 'عقلية هندسية سريعة التعلم وتنفيذ عملي مدعوم بالـ AI',
          en: 'Engineering rigor paired with AI-accelerated execution',
        },
        body: {
          ar: 'أدخل أي فريق بعقلية منظمة: أفهم المشكلة الهندسية أو التشغيلية، أبني نماذج أولية وأدوات داخلية بسرعة قياسية باستخدام الذكاء الاصطناعي، وأسلّم شغلاً موثقاً وقابلاً للتطوير.',
          en: 'I bring structured problem-solving from civil engineering into software and AI workflows — rapidly prototyping internal tools, technical documentation, and repeatable systems.',
        },
        highlights: {
          ar: [
            'أساس أكاديمي في الهندسة المدنية — جامعة الدلتا',
            'بناء أدوات إنتاجية وأتمتة توفر ساعات عمل أسبوعياً',
            'تواصل واضح باللغتين العربية والإنجليزية وتوثيق احترافي',
          ],
          en: [
            'Civil Engineering foundation at Delta University',
            'Rapid prototyping of AI assistants & internal tools',
            'Clear bilingual documentation & cross-team communication',
          ],
        },
        cta: { ar: 'اطلب السيرة الذاتية أو مقابلة', en: 'Request CV or Interview' },
      },
      {
        key: 'clients' as AudienceKey,
        label: { ar: 'للعملاء والمشاريع الحرة', en: 'For Freelance Clients' },
        title: {
          ar: 'تحويل فكرتك لمنتج رقمي أو نظام أتمتة جاهز للإطلاق',
          en: 'Turning ideas into shipped web products & AI workflows',
        },
        body: {
          ar: 'سواء كنت محتاج موقع احترافي، لوحة تحكم، أو أتمتة بالذكاء الاصطناعي تقلل المجهود اليدوي في شغلك — نشتغل بخطة واضحة، تصميم راقٍ، وتسليم سريع بدون تعقيد.',
          en: 'From polished web apps and landing pages to custom AI workflow automations, I focus on clarity, clean execution, and measurable time saved for your business.',
        },
        highlights: {
          ar: [
            'تصميم وبناء مواقع ويب وتطبيقات تفاعلية متجاوبة',
            'تصميم وكلاء AI وأنظمة أتمتة لخدمة العملاء والمحتوى',
            'تعديلات مرنة وتسليم منظّم سهل الإدارة بعد الإطلاق',
          ],
          en: [
            'Responsive web apps and modern portfolio/product sites',
            'Custom AI workflows, assistants, and reporting pipelines',
            'Clean handoff so you can update content effortlessly',
          ],
        },
        cta: { ar: 'ناقش مشروعك الآن', en: 'Discuss Your Project' },
      },
      {
        key: 'community' as AudienceKey,
        label: { ar: 'للمتابعين والمحتوى التعليمي', en: 'For Learners & Content' },
        title: {
          ar: 'شروحات عملية للذكاء الاصطناعي والهندسة بدون تعقيد',
          en: 'Practical AI & engineering breakdowns without the hype',
        },
        body: {
          ar: 'أشارك فيديوهات قصيرة وشروحات خطوة بخطوة عن كيفية استغلال الذكاء الاصطناعي في الدراسة الهندسية، بناء المشاريع الحقيقية من الصفر، وتنظيم سير العمل للطلاب.',
          en: 'Short visual essays and walkthroughs showing how students and builders can use AI for real engineering study, shipping projects from scratch, and working smarter.',
        },
        highlights: {
          ar: [
            'فيديوهات قصيرة مركّزة تشرح الفكرة في دقائق',
            'تطبيقات حقيقية مفتوحة للتجربة والتعلم',
            'محتوى يربط بين الدراسة الجامعية وسوق العمل الحديث',
          ],
          en: [
            'Focused short reels explaining workflows in minutes',
            'Real project breakdowns instead of abstract theory',
            'Bridging university engineering with modern tech skills',
          ],
        },
        cta: { ar: 'شاهد الفيديوهات التعليمية', en: 'Watch Video Reels' },
      },
    ],
  },

  projectsSection: {
    heading: {
      ar: 'مختارات من المشاريع',
      en: 'Selected Works',
    },
    subtitle: {
      ar: 'مشاريع عملية تجمع بين التفكير الهندسي وبناء الأدوات الذكية. اضغط على أي مشروع لاستعراض دراسة الحالة الكاملة.',
      en: 'Practical builds bridging civil engineering thinking with applied AI systems. Select any piece to inspect the full case study.',
    },
    filters: [
      { key: 'all' as ProjectCategory, label: { ar: 'الكل', en: 'All Works' } },
      { key: 'civil-ai' as ProjectCategory, label: { ar: 'AI × هندسة مدني', en: 'Civil × AI' } },
      { key: 'automation' as ProjectCategory, label: { ar: 'أتمتة ووكلاء AI', en: 'AI Workflows' } },
      { key: 'web' as ProjectCategory, label: { ar: 'تطبيقات ويب', en: 'Web Products' } },
    ],
    sampleBadge: { ar: 'مثال افتراضي', en: 'Sample Entry' },
    viewCaseStudy: { ar: 'دراسة الحالة', en: 'Case Study' },
    liveDemo: { ar: 'معاينة المشروع', en: 'Live Preview' },
    sourceCode: { ar: 'الكود على GitHub', en: 'Source Code' },
    modalLabels: {
      challenge: { ar: 'التحدي والمشكلة', en: 'The Challenge' },
      workflow: { ar: 'منهجية الذكاء الاصطناعي والحل', en: 'AI Workflow & Architecture' },
      deliverables: { ar: 'المخرجات الرئيسية', en: 'Key Deliverables' },
      stack: { ar: 'الأدوات والتقنيات', en: 'Tools & Stack' },
      close: { ar: 'إغلاق', en: 'Close' },
    },
  },

  projects: [
    {
      id: 'struct-ai',
      year: '2026',
      category: 'civil-ai',
      featured: true,
      isSample: true,
      title: {
        ar: 'StructAI — مساعد الحسابات الإنشائية الأولية',
        en: 'StructAI — Preliminary Structural Assistant',
      },
      summary: {
        ar: 'أداة ذكية تساعد طلاب ومهندسي المدني في التقدير المبدئي للأحمال والقطاعات الخرسانية مع شرح خطوات الحل بالرجوع للمبادئ الهندسية.',
        en: 'An AI-assisted calculation workspace helping civil engineering students estimate preliminary loads and concrete sections with step-by-step reasoning.',
      },
      role: {
        ar: 'تصميم الفكرة، هندسة الأوامر، وبناء الواجهة',
        en: 'Concept, Prompt Architecture & Web Build',
      },
      cover: '/images/project-structai.jpg',
      metrics: {
        ar: 'تقليص وقت المراجعة الأولية بنسبة 65%',
        en: '65% faster preliminary review cycle',
      },
      challenge: {
        ar: 'طلاب الهندسة في السنوات الأولى يواجهون صعوبة في ربط المعادلات النظرية بالتطبيق السريع والتحقق من منطقية الأرقام قبل تسليم الشيتات.',
        en: 'Early-year engineering students often struggle to sanity-check preliminary load assumptions and connect formulas to real structural intuition.',
      },
      aiWorkflow: {
        ar: 'تم بناء طبقة تحقق حسابية منفصلة عن نموذج اللغة؛ حيث يتولى الكود الحسابات الرقمية بدقة 100% بينما يشرح الـ AI الخطوات والافتراضات بلغة واضحة.',
        en: 'Deterministic formulas handle every numerical calculation in TypeScript while the AI layer explains structural assumptions, units, and edge cases cleanly.',
      },
      deliverables: {
        ar: [
          'حاسبة تفاعلية للكمرات والأعمدة المبدئية',
          'تصدير ملخص الحل في تقرير منسّق للطباعة',
          'دعم كامل للغتين العربية والإنجليزية',
        ],
        en: [
          'Interactive preliminary beam & column estimator',
          'Clean printable study summary export',
          'Full Arabic & English technical glossary',
        ],
      },
      stack: ['TypeScript', 'React', 'AI Prompt Systems', 'Engineering Math'],
      liveUrl: 'https://github.com/moooooooooooooddd-lgtm',
      repoUrl: 'https://github.com/moooooooooooooddd-lgtm',
    },
    {
      id: 'site-vision',
      year: '2026',
      category: 'civil-ai',
      featured: true,
      isSample: true,
      title: {
        ar: 'SiteVision — محلل تقارير وصور المواقع',
        en: 'SiteVision — Field Photo & Report Analyzer',
      },
      summary: {
        ar: 'نظام يعتمد على نماذج الرؤية الحاسوبية لتحويل صور موقع التنفيذ اليومية إلى تقرير متابعة منظّم بملاحظات السلامة ونسب الإنجاز.',
        en: 'Vision-powered workflow that converts raw daily construction site photographs into structured bilingual progress logs and safety checklists.',
      },
      role: {
        ar: 'تطوير الـ AI Pipeline وتجربة المستخدم',
        en: 'AI Vision Pipeline & Product Design',
      },
      cover: '/images/project-sitevision.jpg',
      metrics: {
        ar: 'إعداد التقرير اليومي في أقل من دقيقتين',
        en: 'Daily site briefs generated in under 2 min',
      },
      challenge: {
        ar: 'كتابة تقارير المتابعة اليومية وتصنيف عشرات الصور من الموقع يستهلك وقتاً كبيراً وغالباً يخرج بتنسيق غير موحد.',
        en: 'Sorting dozens of daily field photos and writing consistent status logs manually consumes hours every week.',
      },
      aiWorkflow: {
        ar: 'تحليل الصور عبر Multimodal Vision Prompt مُحكم يستخرج حالة البند، ملاحظات الجودة، ومقترح الخطوة التالية في قالب JSON موحّد.',
        en: 'Structured multimodal vision extraction classifies activity phases, flags visible safety observations, and formats a client-ready report.',
      },
      deliverables: {
        ar: [
          'تصنيف تلقائي لصور مراحل التنفيذ',
          'توليد ملخص تنفيذي جاهز للإرسال للعميل',
          'أرشفة زمنية لمتابعة تطور المشروع',
        ],
        en: [
          'Automatic phase classification for site imagery',
          'Client-ready executive daily summary template',
          'Chronological visual progress archive',
        ],
      },
      stack: ['Multimodal AI', 'Next.js', 'Tailwind CSS', 'Structured JSON'],
      liveUrl: 'https://github.com/moooooooooooooddd-lgtm',
      repoUrl: 'https://github.com/moooooooooooooddd-lgtm',
    },
    {
      id: 'flow-forge',
      year: '2025',
      category: 'automation',
      isSample: true,
      title: {
        ar: 'FlowForge — منظومة أتمتة للعملاء والمحتوى',
        en: 'FlowForge — Client & Content AI Automation',
      },
      summary: {
        ar: 'سير عمل آلي يربط استفسارات العملاء، تلخيص الاجتماعات، وجدولة المحتوى التعليمي في لوحة متابعة واحدة بدون تدخل يدوي متكرر.',
        en: 'Automated operations system connecting client intake, meeting summaries, and educational content pipelines into one clean workflow.',
      },
      role: {
        ar: 'تصميم الأتمتة وربط الـ APIs',
        en: 'Automation Architecture & API Integration',
      },
      cover: '/images/project-aiflow.jpg',
      metrics: {
        ar: 'توفير +12 ساعة عمل متكرر أسبوعياً',
        en: '12+ hours saved per week on admin tasks',
      },
      challenge: {
        ar: 'أصحاب المشاريع وصنّاع المحتوى يضيعون وقتاً ضخماً في نقل البيانات بين الرسائل وجداول المتابعة وكتابة مسودات المحتوى.',
        en: 'Small teams and solo builders lose hours copying lead details, summarizing notes, and drafting repetitive updates across tools.',
      },
      aiWorkflow: {
        ar: 'بناء تدفق أتمتة متعدد المراحل مع مراجعة بشرية سريعة قبل الإرسال، مما يحافظ على جودة الأسلوب الشخصي مع سرعة التنفيذ.',
        en: 'Multi-step automation triggers classify incoming requests, draft contextual responses, and keep a human-in-the-loop approval gate.',
      },
      deliverables: {
        ar: [
          'فرز وتصنيف طلبات العملاء تلقائياً',
          'تحويل الأفكار الصوتية لمسودات سكريبتات فيديو',
          'تنبيهات فورية منظمة لمتابعة المهام',
        ],
        en: [
          'Automated lead intake & priority tagging',
          'Voice-note to structured video script pipeline',
          'Clean weekly operations digest',
        ],
      },
      stack: ['AI Agents', 'Webhooks', 'Node.js', 'Workflow Automation'],
      liveUrl: 'https://github.com/moooooooooooooddd-lgtm',
      repoUrl: 'https://github.com/moooooooooooooddd-lgtm',
    },
    {
      id: 'cad-copilot',
      year: '2025',
      category: 'web',
      isSample: true,
      title: {
        ar: 'BOQ & Proposal Copilot — مساعد المقايسات والعروض',
        en: 'BOQ & Proposal Copilot — Estimate Builder',
      },
      summary: {
        ar: 'تطبيق ويب يحوّل جداول البنود والكميات الأولية إلى عرض سعر احترافي ثنائي اللغة مع مراجعة ذكية للبنود الناقصة.',
        en: 'Web tool turning rough bill-of-quantities tables into structured bilingual proposals with AI-assisted completeness checks.',
      },
      role: {
        ar: 'تطوير كامل للتطبيق وتجربة التحرير',
        en: 'Full-Stack Build & Editorial UI',
      },
      cover: '/images/project-cadcopilot.jpg',
      metrics: {
        ar: 'تجهيز عروض فنية موحّدة في دقائق',
        en: 'Consistent client proposals in minutes',
      },
      challenge: {
        ar: 'تحويل ملاحظات العميل وجداول الكميات إلى عرض منسق وخالٍ من الأخطاء الحسابية عملية مرهقة عند تكرارها.',
        en: 'Translating raw client notes and spreadsheet quantities into clean, error-free proposals slows down quoting.',
      },
      aiWorkflow: {
        ar: 'استخراج البنود المهيكلة من النص الحر، مراجعة الوحدات القياسية، وتوليد نسخة عرض نظيفة قابلة للتعديل الفوري.',
        en: 'Extracts structured line items from plain notes, validates standard engineering units, and renders a live editable proposal.',
      },
      deliverables: {
        ar: [
          'محرر بنود وكميات بحسابات فورية دقيقة',
          'قائمة تحقق ذكية للبنود المنسية',
          'معاينة طباعة نظيفة للعميل',
        ],
        en: [
          'Live quantity & subtotal editor',
          'Smart missing-scope checklist',
          'Print-ready architectural proposal view',
        ],
      },
      stack: ['React', 'TypeScript', 'Tailwind CSS', 'LLM Extraction'],
      liveUrl: 'https://github.com/moooooooooooooddd-lgtm',
      repoUrl: 'https://github.com/moooooooooooooddd-lgtm',
    },
  ] as ProjectItem[],

  reelsSection: {
    heading: {
      ar: 'محتوى مرئي وشروحات سريعة',
      en: 'Video Essays & Short Reels',
    },
    instruction: {
      ar: 'مرّر الماوس على أي كارت للتشغيل الفوري، قرّب من الحافة للتمرير السلس، واضغط على الفيديو لوضع المشاهدة الكاملة.',
      en: 'Hover any card for instant preview, move near the track edges to glide smoothly, and click to open Cinema View.',
    },
    filters: [
      { key: 'all' as ReelCategory, label: { ar: 'كل الفيديوهات', en: 'All Reels' } },
      { key: 'ai' as ReelCategory, label: { ar: 'تطبيقات AI', en: 'AI Workflows' } },
      { key: 'civil' as ReelCategory, label: { ar: 'هندسة مدني', en: 'Civil Eng' } },
      { key: 'journey' as ReelCategory, label: { ar: 'رحلتي التعليمية', en: 'My Journey' } },
    ],
    muteLabel: { ar: 'تبديل الصوت', en: 'Toggle sound' },
    expandLabel: { ar: 'مشاهدة كاملة', en: 'Open cinema view' },
    prevLabel: { ar: 'السابق', en: 'Previous' },
    nextLabel: { ar: 'التالي', en: 'Next' },
    sampleHint: { ar: 'فيديو تجريبي — استبدل ملفات public/videos بملفاتك', en: 'Demo MP4 — swap files in public/videos with yours' },
  },

  reels: [
    {
      id: 'reel-1',
      category: 'civil',
      isSample: true,
      duration: '01:45',
      title: {
        ar: 'كيف أستخدم الذكاء الاصطناعي في مذاكرة مواد أولى مدني؟',
        en: 'How I use AI to study first-year Civil Engineering smarter',
      },
      subtitle: {
        ar: 'هندسة مدني · أساليب دراسة عملية',
        en: 'Civil Engineering · Study Systems',
      },
      videoSrc: '/videos/reel-1.mp4',
      posterSrc: '/images/reel-1.jpg',
      notes: {
        ar: 'شرح عملي لطريقة تحويل المحاضرات والرسومات الهندسية إلى خرائط فهم وأسئلة تطبيقية باستخدام أدوات الـ AI بدون الاعتماد الأعمى عليها.',
        en: 'A practical breakdown of turning engineering lectures and diagrams into active recall sheets and problem checks using AI without losing fundamentals.',
      },
    },
    {
      id: 'reel-2',
      category: 'ai',
      isSample: true,
      duration: '02:18',
      title: {
        ar: 'من فكرة لمشروع شغال في يومين: منهجيتي في البناء بالـ AI',
        en: 'From rough idea to working build in 48 hours with AI',
      },
      subtitle: {
        ar: 'تطبيقات AI · بناء المنتجات',
        en: 'AI Workflows · Rapid Shipping',
      },
      videoSrc: '/videos/reel-2.mp4',
      posterSrc: '/images/reel-2.jpg',
      notes: {
        ar: 'كيف تقسّم أي مشروع برمجي أو أداة ذكية إلى خطوات هندسية واضحة تجعل الذكاء الاصطناعي ينفذ معك كمهندس شريك.',
        en: 'How decomposing a product into clear specifications turns AI tools from random generators into reliable engineering collaborators.',
      },
    },
    {
      id: 'reel-3',
      category: 'journey',
      isSample: true,
      duration: '01:32',
      title: {
        ar: 'ليه اخترت أجمع بين هندسة مدني والذكاء الاصطناعي من سنة أولى؟',
        en: 'Why I combine Civil Engineering and AI from year one',
      },
      subtitle: {
        ar: 'جامعة الدلتا · رحلتي التعليمية',
        en: 'Delta University · Personal Brand',
      },
      videoSrc: '/videos/reel-3.mp4',
      posterSrc: '/images/reel-3.jpg',
      notes: {
        ar: 'نظرة صادقة على مستقبل المهندس المدني في عصر الذكاء الاصطناعي، ولماذا بناء المهارات الرقمية مبكراً يصنع فرقاً حقيقياً.',
        en: 'An honest look at how civil engineering is evolving with AI, and why building real digital fluency early creates unfair leverage.',
      },
    },
    {
      id: 'reel-4',
      category: 'ai',
      isSample: true,
      duration: '03:05',
      title: {
        ar: 'أهم 3 تدفقات أتمتة (Automation) وفّرتلي ساعات أسبوعياً',
        en: '3 AI automation workflows saving me hours every week',
      },
      subtitle: {
        ar: 'أتمتة · إنتاجية وتنظيم',
        en: 'Automation · Systems Thinking',
      },
      videoSrc: '/videos/reel-4.mp4',
      posterSrc: '/images/reel-4.jpg',
      notes: {
        ar: 'استعراض سريع لأنظمة تنظيم المهام وتلخيص الملاحظات وتجهيز تقارير المشاريع بشكل آلي وبسيط.',
        en: 'A concise tour of automated note synthesis, task triage, and client summary workflows anyone can adapt.',
      },
    },
    {
      id: 'reel-5',
      category: 'civil',
      isSample: true,
      duration: '02:40',
      title: {
        ar: 'كيف تبني أداة حسابات هندسية دقيقة بدون أخطاء الـ Hallucination؟',
        en: 'Building accurate engineering calculators without AI hallucinations',
      },
      subtitle: {
        ar: 'AI × هندسة · دقة الحسابات',
        en: 'Civil × AI · Deterministic Math',
      },
      videoSrc: '/videos/reel-5.mp4',
      posterSrc: '/images/project-structai.jpg',
      notes: {
        ar: 'القاعدة الذهبية: الكود يحسب الأرقام بدقة، والذكاء الاصطناعي يشرح ويفسّر ويساعد في استخراج المدخلات.',
        en: 'The golden rule: keep deterministic math in code while letting AI handle interpretation, units, and clear explanation.',
      },
    },
    {
      id: 'reel-6',
      category: 'journey',
      isSample: true,
      duration: '01:58',
      title: {
        ar: 'كواليس تصميم وتصوير مشروع SiteVision من الفكرة للواجهة',
        en: 'Behind the build of SiteVision from architecture to UI',
      },
      subtitle: {
        ar: 'دراسة حالة · كواليس التنفيذ',
        en: 'Case Study · Behind the Build',
      },
      videoSrc: '/videos/reel-6.mp4',
      posterSrc: '/images/project-sitevision.jpg',
      notes: {
        ar: 'جولة سريعة داخل خطوات التفكير وتصميم الواجهة واختبار تحليل صور المواقع الهندسية.',
        en: 'A quick walkthrough of structuring prompts, designing the interface, and testing real construction imagery.',
      },
    },
  ] as VideoReelItem[],

  capabilitiesSection: {
    heading: {
      ar: 'المهارات ومنظومة العمل',
      en: 'Capabilities & AI Stack',
    },
    subtitle: {
      ar: 'تقاطع متوازن بين التفكير الهندسي المنظم وبناء الحلول الحديثة المدعومة بالذكاء الاصطناعي.',
      en: 'A focused intersection of structured civil engineering foundations and modern AI-native execution.',
    },
  },

  capabilities: [
    {
      id: 'ai-systems',
      title: {
        ar: 'تطبيقات وبناء بالذكاء الاصطناعي',
        en: 'Applied AI & Digital Building',
      },
      description: {
        ar: 'استخدام نماذج الذكاء الاصطناعي كأداة إنتاج حقيقية لتسريع التصميم، التطوير، والأتمتة.',
        en: 'Using modern AI models as production leverage to design, ship web products, and automate workflows.',
      },
      items: [
        {
          name: { ar: 'بناء تطبيقات ويب بالـ AI', en: 'AI-Assisted Web Product Building' },
          detail: { ar: 'من الفكرة والـ Architecture إلى واجهة تفاعلية جاهزة للنشر', en: 'From product specification to responsive deployed interfaces' },
          tag: 'WEB · AI',
        },
        {
          name: { ar: 'هندسة الأوامر والـ AI Workflows', en: 'Prompt Systems & AI Workflows' },
          detail: { ar: 'تصميم تدفقات منظّمة بمخرجات دقيقة وموثوقة للعملاء والفرق', en: 'Structured multi-step pipelines with reliable outputs' },
          tag: 'SYSTEMS',
        },
        {
          name: { ar: 'أتمتة العمليات والتقارير', en: 'Process & Report Automation' },
          detail: { ar: 'ربط الأدوات وتوليد التقارير والملخصات بشكل آلي موفّر للوقت', en: 'Connecting tools to eliminate repetitive manual reporting' },
          tag: 'AUTO',
        },
        {
          name: { ar: 'صناعة وتبسيط المحتوى التقني', en: 'Technical Storytelling & Video Content' },
          detail: { ar: 'تحويل المفاهيم الهندسية والتقنية إلى شروحات مرئية سلسة', en: 'Translating technical & engineering concepts into clear visual reels' },
          tag: 'CONTENT',
        },
      ],
    },
    {
      id: 'civil-foundations',
      title: {
        ar: 'الأساس الهندسي والأكاديمي',
        en: 'Civil Engineering Foundations',
      },
      description: {
        ar: 'انضباط الرسم الهندسي، التحليل المنطقي، والربط المستمر بين الدراسة وسوق العمل.',
        en: 'Technical drafting precision, analytical structure, and connecting academic rigor with modern tools.',
      },
      items: [
        {
          name: { ar: 'مبادئ الهندسة المدنية والإنشاءات', en: 'Civil & Structural Fundamentals' },
          detail: { ar: 'طالب بالسنة الأولى — كلية الهندسة، جامعة الدلتا', en: 'Year 1 Civil Engineering — Delta University' },
          tag: 'CIVIL',
        },
        {
          name: { ar: 'الرسم الهندسي والـ CAD', en: 'Technical Drafting & CAD Literacy' },
          detail: { ar: 'قراءة المخططات الهندسية وفهم الأبعاد والتفاصيل الفنية', en: 'Reading engineering plans, elevations, and dimension systems' },
          tag: 'CAD',
        },
        {
          name: { ar: 'تنظيم البيانات وحصر الكميات المبدئي', en: 'Structured Data & Quantity Organization' },
          detail: { ar: 'تحليل الجداول الهندسية وبناء نماذج مساعدة دقيقة', en: 'Organizing BOQ tables and deterministic helper tools' },
          tag: 'BOQ',
        },
        {
          name: { ar: 'البحث والتوثيق الفني ثنائي اللغة', en: 'Bilingual Technical Documentation' },
          detail: { ar: 'كتابة تقارير وعروض واضحة بالعربية والإنجليزية', en: 'Writing clean briefs, case studies, and proposals in AR & EN' },
          tag: 'AR / EN',
        },
      ],
    },
  ] as CapabilityGroup[],

  toolsTicker: [
    'AI Workflows',
    'Prompt Architecture',
    'React & TypeScript',
    'Civil Engineering',
    'AutoCAD Fundamentals',
    'Process Automation',
    'Python Basics',
    'Multimodal AI',
    'Technical Content',
    'UI Prototyping',
    'Bilingual Systems',
  ],

  journeySection: {
    heading: {
      ar: 'المسار الأكاديمي والعملي',
      en: 'Academic & Practical Timeline',
    },
  },

  milestones: [
    {
      period: '2025 — NOW',
      title: {
        ar: 'بكالوريوس الهندسة المدنية — السنة الأولى',
        en: 'B.Sc. in Civil Engineering — First Year',
      },
      organization: {
        ar: 'جامعة الدلتا للعلوم والتكنولوجيا',
        en: 'Delta University for Science & Technology',
      },
      summary: {
        ar: 'دراسة الأساسيات الهندسية والرسم والميكانيكا، مع تطبيق مشاريع رقمية موازية تدمج الذكاء الاصطناعي في الفهم والتنفيذ.',
        en: 'Building strong fundamentals in engineering mechanics and drafting while shipping parallel AI projects.',
      },
    },
    {
      period: '2025 — NOW',
      title: {
        ar: 'بناء مشاريع مستقلة وأنظمة بالذكاء الاصطناعي',
        en: 'Independent AI Builder & Web Projects',
      },
      organization: {
        ar: 'مشاريع شخصية وخدمات عملاء',
        en: 'Personal Lab & Client Work',
      },
      summary: {
        ar: 'تصميم وتنفيذ أدوات ويب وأتمتة عملية تخدم الدراسة الهندسية وأصحاب الأعمال، مع توثيق كل مشروع كدراسة حالة.',
        en: 'Shipping practical web utilities and workflow automations for engineering tasks and small client teams.',
      },
    },
    {
      period: '2024 — NOW',
      title: {
        ar: 'صناعة محتوى تعليمي مرئي وبناء البراند الشخصي',
        en: 'Educational Video Creator & Personal Brand',
      },
      organization: {
        ar: 'محتوى عربي وتقني',
        en: 'Arabic & Bilingual Tech Content',
      },
      summary: {
        ar: 'تقديم فيديوهات قصيرة مبسّطة حول الذكاء الاصطناعي وطرق بناء المشاريع الحقيقية للطلاب والمبتدئين.',
        en: 'Creating concise visual explainers on practical AI usage and building real projects as a student.',
      },
    },
  ] as MilestoneItem[],

  contactSection: {
    heading: {
      ar: 'لنصنع شيئاً دقيقاً ومؤثراً معاً.',
      en: 'Let us build something precise and lasting.',
    },
    subtitle: {
      ar: 'اختر نوع التواصل المناسب، واكتب فكرة سريعة — سيتم تجهيز رسالتك مباشرة عبر البريد أو واتساب بضغطة واحدة.',
      en: 'Pick your track and add a brief note — your message opens ready to send via Email or WhatsApp in one click.',
    },
    tracks: [
      { key: 'hiring', label: { ar: 'فرصة تدريب / توظيف', en: 'Internship / Role' } },
      { key: 'freelance', label: { ar: 'مشروع مستقل / AI', en: 'Freelance / AI Build' } },
      { key: 'content', label: { ar: 'تعاون محتوى تعليمي', en: 'Content Collaboration' } },
    ],
    namePlaceholder: { ar: 'اسمك أو اسم الشركة', en: 'Your name or company' },
    messagePlaceholder: {
      ar: 'احكيلي بإيجاز عن المشروع أو الفرصة أو الموعد المقترح...',
      en: 'Tell me briefly about the project, opportunity, or timeline...',
    },
    sendEmail: { ar: 'إرسال عبر البريد الإلكتروني', en: 'Send via Email' },
    sendWhatsapp: { ar: 'تواصل عبر واتساب', en: 'Open in WhatsApp' },
    copyEmail: { ar: 'نسخ البريد الإلكتروني', en: 'Copy Email' },
    copied: { ar: 'تم نسخ البريد', en: 'Email copied' },
    footerNote: {
      ar: 'مصطفى جوده — جامعة الدلتا · هندسة مدني × الذكاء الاصطناعي',
      en: 'Mostafa Gouda — Delta University · Civil Engineering × AI',
    },
  },
};
