/**
 * ╔═══════════════════════════════════════════════════════════╗
 * ║                  A4TOOL BRAND CONFIGURATION               ║
 * ║                                                           ║
 * ║  Single source of truth for all brand identity values.    ║
 * ║  Change a value here → it updates everywhere.             ║
 * ╚═══════════════════════════════════════════════════════════╝
 */

export const brand = {
  /** The primary brand name displayed across the application */
  name: "A4Tool",

  /** The product suffix badge (e.g. "HRMS") */
  product: "HRMS",

  /** Short tagline shown on splash screen, footer, etc. */
  tagline: "The Compliance-First Workforce OS",

  /** Longer description used in Footer and meta contexts */
  description:
    "India's leading unified workforce management platform. We automate payroll, tracking, attendance, tax withholding (TDS), and hardware assignments for modern Indian businesses.",

  /** Returns the logo image path — used by all components to render the brand logo */
  get logoInitial(): string {
    return this.logoPath;
  },

  /** Path to the logo image in the /public directory */
  logoPath: "/A4logo.svg",

  /** Full public URL for SEO / Open Graph / structured data */
  logoUrl: "https://a4tool.com/vercel.svg",

  /** Legal entity name for copyright notices */
  legalName: "A4Tool Technologies Private Limited",

  /** Organization name for SEO structured data */
  orgName: "A4Tool Technologies",

  /** Base website URL */
  baseUrl: "https://a4tool.com",
} as const;

/** TypeScript type for the brand config */
export type Brand = typeof brand;
