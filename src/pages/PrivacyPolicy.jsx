import LegalPageLayout from "../components/legal/LegalPageLayout";
import PrivacyContent from "../components/legal/PrivacyContent";

export default function PrivacyPolicy() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      subtitle="How Pahadi Sukoon handles your information"
    >
      <PrivacyContent showTitle={false} />
    </LegalPageLayout>
  );
}
