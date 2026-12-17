/**
 * SECTION REGISTRY — Single source of truth for all site pages and their sections
 * 
 * When adding a new public page:
 * 1. Add its entry here with section definitions
 * 2. It automatically appears in /admin/content
 * 3. No admin code changes needed
 */

export interface SectionField {
  name: string
  label: string
  type: "text" | "textarea" | "richtext" | "image" | "video" | "url" | "boolean"
  bilingual?: boolean // If true, generates _ar and _en variants
  required?: boolean
}

export interface SectionDefinition {
  key: string
  labelAr: string
  labelEn?: string
  component: string
  description?: string
  fields: SectionField[]
}

export interface PageDefinition {
  key: string
  labelAr: string
  labelEn: string
  path: string
  sections: SectionDefinition[]
}

export const SECTION_REGISTRY: Record<string, PageDefinition> = {
  home: {
    key: "home",
    labelAr: "الرئيسية",
    labelEn: "Home",
    path: "/",
    sections: [
      {
        key: "hero",
        labelAr: "القسم الرئيسي (Hero)",
        component: "Hero",
        fields: [
          { name: "title", label: "العنوان", type: "text", bilingual: true, required: true },
          { name: "subtitle", label: "العنوان الفرعي", type: "text", bilingual: true },
          { name: "body", label: "النص", type: "textarea", bilingual: true },
          { name: "image", label: "الصورة الخلفية", type: "image" },
          { name: "video", label: "فيديو خلفية", type: "video" },
          { name: "ctaLabel", label: "نص الزر", type: "text", bilingual: true },
          { name: "ctaHref", label: "رابط الزر", type: "url" },
        ],
      },
      {
        key: "story",
        labelAr: "قصتنا",
        component: "AboutSection",
        fields: [
          { name: "title", label: "العنوان", type: "text", bilingual: true },
          { name: "body", label: "المحتوى", type: "richtext", bilingual: true },
          { name: "image", label: "الصورة", type: "image" },
        ],
      },
      {
        key: "whyMda",
        labelAr: "لماذا مدى",
        component: "WhyMdaSection",
        fields: [
          { name: "title", label: "العنوان", type: "text", bilingual: true },
          { name: "subtitle", label: "العنوان الفرعي", type: "text", bilingual: true },
          { name: "body", label: "المحتوى", type: "richtext", bilingual: true },
        ],
      },
      {
        key: "discipline",
        labelAr: "الانضباط والتميز",
        component: "DisciplineSection",
        fields: [
          { name: "title", label: "العنوان", type: "text", bilingual: true },
          { name: "body", label: "المحتوى", type: "richtext", bilingual: true },
          { name: "image", label: "الصورة", type: "image" },
        ],
      },
      {
        key: "programs",
        labelAr: "البرامج",
        component: "ProgramsSection",
        fields: [
          { name: "title", label: "العنوان", type: "text", bilingual: true },
          { name: "subtitle", label: "العنوان الفرعي", type: "text", bilingual: true },
        ],
      },
      {
        key: "magazine",
        labelAr: "المجلة",
        component: "NewsSection",
        fields: [
          { name: "title", label: "العنوان", type: "text", bilingual: true },
          { name: "ctaLabel", label: "نص الزر", type: "text", bilingual: true },
          { name: "ctaHref", label: "رابط الزر", type: "url" },
        ],
      },
      {
        key: "blackHashtags",
        labelAr: "الهاشتاقات",
        component: "BlackHashtagSection",
        fields: [
          { name: "title", label: "العنوان", type: "text", bilingual: true },
        ],
      },
    ],
  },

  programs: {
    key: "programs",
    labelAr: "البرامج",
    labelEn: "Programs",
    path: "/programs",
    sections: [
      {
        key: "hero",
        labelAr: "القسم الرئيسي",
        component: "ProgramsHero",
        fields: [
          { name: "title", label: "العنوان", type: "text", bilingual: true },
          { name: "subtitle", label: "العنوان الفرعي", type: "text", bilingual: true },
          { name: "image", label: "صورة الخلفية", type: "image" },
        ],
      },
      {
        key: "pricing",
        labelAr: "الأسعار والباقات",
        component: "PricingSection",
        fields: [
          { name: "title", label: "العنوان", type: "text", bilingual: true },
          { name: "subtitle", label: "العنوان الفرعي", type: "text", bilingual: true },
        ],
      },
      {
        key: "features",
        labelAr: "المميزات",
        component: "FeaturesSection",
        fields: [
          { name: "title", label: "العنوان", type: "text", bilingual: true },
          { name: "body", label: "المحتوى", type: "richtext", bilingual: true },
        ],
      },
    ],
  },

  team: {
    key: "team",
    labelAr: "الفريق",
    labelEn: "Team",
    path: "/team",
    sections: [
      {
        key: "hero",
        labelAr: "القسم الرئيسي",
        component: "TeamHero",
        fields: [
          { name: "title", label: "العنوان", type: "text", bilingual: true },
          { name: "subtitle", label: "العنوان الفرعي", type: "text", bilingual: true },
        ],
      },
      {
        key: "coaches",
        labelAr: "المدربون",
        component: "CoachesSection",
        fields: [
          { name: "title", label: "العنوان", type: "text", bilingual: true },
        ],
      },
      {
        key: "staff",
        labelAr: "الإداريون",
        component: "StaffSection",
        fields: [
          { name: "title", label: "العنوان", type: "text", bilingual: true },
        ],
      },
    ],
  },

  faq: {
    key: "faq",
    labelAr: "الأسئلة الشائعة",
    labelEn: "FAQ",
    path: "/faq",
    sections: [
      {
        key: "hero",
        labelAr: "القسم الرئيسي",
        component: "FaqHero",
        fields: [
          { name: "title", label: "العنوان", type: "text", bilingual: true },
          { name: "subtitle", label: "العنوان الفرعي", type: "text", bilingual: true },
        ],
      },
      {
        key: "accordion",
        labelAr: "الأسئلة والأجوبة",
        component: "FaqAccordion",
        fields: [
          { name: "title", label: "العنوان", type: "text", bilingual: true },
        ],
      },
    ],
  },

  contact: {
    key: "contact",
    labelAr: "اتصل بنا",
    labelEn: "Contact",
    path: "/contact-us",
    sections: [
      {
        key: "hero",
        labelAr: "القسم الرئيسي",
        component: "ContactHero",
        fields: [
          { name: "title", label: "العنوان", type: "text", bilingual: true },
          { name: "subtitle", label: "العنوان الفرعي", type: "text", bilingual: true },
        ],
      },
      {
        key: "whatsapp",
        labelAr: "واتساب",
        component: "WhatsAppCard",
        fields: [
          { name: "title", label: "العنوان", type: "text", bilingual: true },
          { name: "body", label: "النص", type: "textarea", bilingual: true },
        ],
      },
      {
        key: "info",
        labelAr: "معلومات الاتصال",
        component: "ContactInfo",
        fields: [
          { name: "title", label: "العنوان", type: "text", bilingual: true },
        ],
      },
    ],
  },

  story: {
    key: "story",
    labelAr: "قصتنا",
    labelEn: "Story",
    path: "/story",
    sections: [
      {
        key: "hero",
        labelAr: "القسم الرئيسي",
        component: "StoryHero",
        fields: [
          { name: "title", label: "العنوان", type: "text", bilingual: true },
          { name: "subtitle", label: "العنوان الفرعي", type: "text", bilingual: true },
          { name: "image", label: "الصورة", type: "image" },
        ],
      },
      {
        key: "timeline",
        labelAr: "الجدول الزمني",
        component: "Timeline",
        fields: [
          { name: "title", label: "العنوان", type: "text", bilingual: true },
        ],
      },
      {
        key: "values",
        labelAr: "القيم",
        component: "ValuesSection",
        fields: [
          { name: "title", label: "العنوان", type: "text", bilingual: true },
          { name: "body", label: "المحتوى", type: "richtext", bilingual: true },
        ],
      },
    ],
  },

  firstTeam: {
    key: "firstTeam",
    labelAr: "الفريق الأول",
    labelEn: "First Team",
    path: "/first-team",
    sections: [
      {
        key: "hero",
        labelAr: "القسم الرئيسي",
        component: "FirstTeamHero",
        fields: [
          { name: "title", label: "العنوان", type: "text", bilingual: true },
          { name: "image", label: "الصورة", type: "image" },
        ],
      },
      {
        key: "roster",
        labelAr: "قائمة اللاعبين",
        component: "RosterSection",
        fields: [
          { name: "title", label: "العنوان", type: "text", bilingual: true },
        ],
      },
    ],
  },

  magazine: {
    key: "magazine",
    labelAr: "المجلة",
    labelEn: "Magazine",
    path: "/magazine",
    sections: [
      {
        key: "hero",
        labelAr: "القسم الرئيسي",
        component: "MagazineHero",
        fields: [
          { name: "title", label: "العنوان", type: "text", bilingual: true },
          { name: "subtitle", label: "العنوان الفرعي", type: "text", bilingual: true },
        ],
      },
      {
        key: "featured",
        labelAr: "المقال المميز",
        component: "FeaturedArticle",
        fields: [
          { name: "title", label: "العنوان", type: "text", bilingual: true },
        ],
      },
      {
        key: "newsGrid",
        labelAr: "شبكة الأخبار",
        component: "NewsGrid",
        fields: [
          { name: "title", label: "العنوان", type: "text", bilingual: true },
        ],
      },
      {
        key: "articlesGrid",
        labelAr: "شبكة المقالات",
        component: "ArticlesGrid",
        fields: [
          { name: "title", label: "العنوان", type: "text", bilingual: true },
        ],
      },
    ],
  },
}

/**
 * Get all page keys from registry
 */
export function getAllPages(): PageDefinition[] {
  return Object.values(SECTION_REGISTRY)
}

/**
 * Get a specific page definition
 */
export function getPageDefinition(pageKey: string): PageDefinition | undefined {
  return SECTION_REGISTRY[pageKey]
}

/**
 * Get all sections for a page
 */
export function getPageSections(pageKey: string): SectionDefinition[] {
  return SECTION_REGISTRY[pageKey]?.sections || []
}

/**
 * Get a specific section definition
 */
export function getSectionDefinition(
  pageKey: string,
  sectionKey: string
): SectionDefinition | undefined {
  return SECTION_REGISTRY[pageKey]?.sections.find((s) => s.key === sectionKey)
}