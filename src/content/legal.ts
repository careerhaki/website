/**
 * Shared shape and facts for the legal pages (Privacy and Terms, layout B,
 * picked by Nithish on 26 November 2026). Each page's words live in its own
 * file (privacy.tsx, terms.tsx); the layout is `LegalPage`.
 */
import type { ReactNode } from "react";

export const privacyEmail = "nithish@careerhaki.com";

export type LegalSection = {
  /** The section's anchor, e.g. "cookies-and-analytics". */
  id: string;
  title: string;
  body: ReactNode;
};

export type LegalPageContent = {
  path: string;
  /** Page title without " | CareerHaki". */
  title: string;
  description: string;
  h1: string;
  lead: string;
  updated: { iso: string; text: string };
  /** "The short version" panel, if the page has one. */
  summary?: { title: string; items: ReactNode[] };
  sections: LegalSection[];
};
