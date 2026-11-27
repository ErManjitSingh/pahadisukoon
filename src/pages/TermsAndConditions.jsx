import LegalPageLayout from "../components/legal/LegalPageLayout";
import TermsContent from "../components/legal/TermsContent";

export default function TermsAndConditions() {
  return (
    <LegalPageLayout
      title="Terms & Conditions"
      subtitle="Rules and policies for your stay at Pahadi Sukoon"
    >
      <TermsContent showTitle={false} />
    </LegalPageLayout>
  );
}
