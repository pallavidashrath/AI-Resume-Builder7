/**
 * Template-specific style configurations
 */

export interface TemplateStyles {
  container: string;
  header: string;
  sectionTitle: string;
  entry: string;
  skillBadge: string;
  sidebar?: string; // For modern template
  content?: string; // For modern template
}

export interface ColorStyles {
  sectionTitleColor: string;
  sectionTitleBorder: string;
  skillBadgeBg: string;
  skillBadgeText: string;
  skillBadgeBorder: string;
  sidebarBg?: string; // For modern template
  headerBorder?: string; // For classic template
}

export function getTemplateStyles(template: string, accentColor: string): { styles: TemplateStyles, colors: ColorStyles } {
  const hslValue = `hsl(${accentColor})`;
  
  switch (template) {
    case "modern":
      return {
        styles: {
          container: "flex min-h-[1100px]",
          header: "w-full",
          sectionTitle: "text-base font-bold uppercase tracking-wider mb-3 pb-1 border-b-2",
          entry: "mb-4",
          skillBadge: "px-2.5 py-1 text-xs rounded-md border font-medium",
          sidebar: "w-1/3 min-w-[200px] text-white p-6 space-y-5",
          content: "flex-1 p-8 pt-6"
        },
        colors: {
          sectionTitleColor: hslValue,
          sectionTitleBorder: hslValue,
          skillBadgeBg: `${hslValue}/10`,
          skillBadgeText: hslValue,
          skillBadgeBorder: `${hslValue}/20`,
          sidebarBg: hslValue
        }
      };
    
    case "minimal":
      return {
        styles: {
          container: "max-w-[700px] mx-auto",
          header: "w-full",
          sectionTitle: "text-sm font-semibold text-neutral-900 mb-3 tracking-wide",
          entry: "mb-4",
          skillBadge: "px-2 py-0.5 bg-neutral-100 text-neutral-700 text-xs rounded border border-neutral-200"
        },
        colors: {
          sectionTitleColor: "#171717", // neutral-900
          sectionTitleBorder: "transparent",
          skillBadgeBg: "#f5f5f5", // neutral-100
          skillBadgeText: "#404040", // neutral-700
          skillBadgeBorder: "#e5e5e5" // neutral-200
        }
      };
    
    case "classic":
    default:
      return {
        styles: {
          container: "max-w-[700px] mx-auto",
          header: "w-full border-b-2 pb-4 mb-4",
          sectionTitle: "text-base font-bold uppercase tracking-wider mb-3 pb-1 border-b",
          entry: "mb-4",
          skillBadge: "px-2.5 py-1 text-xs rounded-md border font-medium"
        },
        colors: {
          sectionTitleColor: hslValue,
          sectionTitleBorder: hslValue,
          skillBadgeBg: `${hslValue}/10`,
          skillBadgeText: hslValue,
          skillBadgeBorder: `${hslValue}/20`,
          headerBorder: "#262626" // neutral-800
        }
      };
  }
}
