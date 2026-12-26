import { prisma } from "@/lib/prisma";
import { SECTION_REGISTRY } from "./sectionRegistry";

/**
 * Get all sections for a specific page from the database.
 * @param pageKey - The page key from the registry (e.g., 'home', 'programs', 'team')
 * @returns Array of sections with their data
 */
export async function getPageSections(pageKey: keyof typeof SECTION_REGISTRY) {
  const pageDef = SECTION_REGISTRY[pageKey];
  if (!pageDef) {
    throw new Error(`Page "${pageKey}" not found in section registry`);
  }

  // Fetch all sections for this page
  const sectionKeys = pageDef.sections.map(s => s.key);
  const sections = await prisma.sections.findMany({
    where: { sectionKey: { in: sectionKeys } },
  });

  // Map database sections with registry metadata
  return pageDef.sections.map(registrySection => {
    const dbSection = sections.find(s => s.sectionKey === registrySection.key);
    return {
      ...registrySection,
      data: dbSection ? getSectionData(dbSection) : null,
    };
  });
}

/**
 * Get a specific section by its key with fallback to default data.
 * @param sectionKey - The section key (e.g., 'hero', 'about', 'programs')
 * @param defaultData - Default data to return if section not found in DB
 * @returns Section data (from DB or default)
 */
export async function getSectionByKey<T = unknown>(
  sectionKey: string,
  defaultData?: T,
  page?: string
): Promise<T | null> {
  const section = await prisma.sections.findFirst({
    where: { 
      sectionKey,
      ...(page && { page })
    },
  });

  if (section) {
    const data = getSectionData(section);
    return data as T;
  }

  return defaultData ?? null;
}

/**
 * Parse section data from JSON field.
 * @param section - Section record from database
 * @returns Parsed data object
 */
export function getSectionData(section: { data: unknown } | null) {
  if (!section || !section.data) {
    return null;
  }

  try {
    return typeof section.data === 'string' 
      ? JSON.parse(section.data) 
      : section.data;
  } catch {
    return null;
  }
}
