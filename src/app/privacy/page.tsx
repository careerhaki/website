import { LegalPage } from "@/components/legal-page/legal-page";
import { privacyPage } from "@/content/privacy";
import { pageMetadata } from "@/lib/site";

// Layout B, picked by Nithish on 26 November 2026 (shared with Terms). Copy:
// the copy team's, in src/content/privacy.tsx.
export const metadata = pageMetadata({
  path: privacyPage.path,
  title: privacyPage.title,
  description: privacyPage.description,
});

export default function PrivacyPage() {
  return <LegalPage content={privacyPage} />;
}
