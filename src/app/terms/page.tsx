import { LegalPage } from "@/components/legal-page/legal-page";
import { termsPage } from "@/content/terms";
import { pageMetadata } from "@/lib/site";

// Layout B, picked by Nithish on 26 November 2026 (shared with Privacy). Copy:
// the copy team's, in src/content/terms.tsx.
export const metadata = pageMetadata({
  path: termsPage.path,
  title: termsPage.title,
  description: termsPage.description,
});

export default function TermsPage() {
  return <LegalPage content={termsPage} />;
}
