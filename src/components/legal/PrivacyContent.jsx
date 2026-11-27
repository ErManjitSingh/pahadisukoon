import { SITE } from "../../utils/constants";
import { handleCallClick } from "../../utils/ads";

export default function PrivacyContent({ showTitle = true }) {
  const telUrl = `tel:${SITE.phone.replace(/\s+/g, "")}`;
  return (
    <div className="text-text leading-relaxed">
      {showTitle ? (
        <>
          <h2 className="font-heading text-3xl md:text-4xl text-primary mb-3">Privacy Policy</h2>
          <p className="text-sm text-text/70 mb-6">Last updated: November 27, 2026</p>
        </>
      ) : (
        <p className="text-sm text-text/70 mb-6">Last updated: November 27, 2026</p>
      )}

      <p className="mb-6">
        This Privacy Policy explains how Pahadi Sukoon (“we”, “us”) uses information when you visit{" "}
        {SITE.name === "PAHADI SUKOON" ? "pahadisukoon.com" : "our website"} or contact us about a stay.
      </p>

      <div className="space-y-6">
        <div>
          <h3 className="font-heading text-xl text-primary mb-2">Information We Collect</h3>
          <p>
            We do not require login or account registration on this website. If you contact us by phone,
            WhatsApp, or email, we only use the details you share (such as name, phone number, and stay
            dates) to respond to your enquiry or booking.
          </p>
        </div>

        <div>
          <h3 className="font-heading text-xl text-primary mb-2">Cookies &amp; Advertising</h3>
          <p className="mb-2">
            We use Google Ads (tag ID AW-18379199827) and related cookies / pixels to:
          </p>
          <ul className="list-disc pl-5 space-y-1 mb-2">
            <li>Measure conversions such as click-to-call, WhatsApp enquiries, and Book Now clicks</li>
            <li>Understand which ads and keywords lead to enquiries</li>
            <li>Improve campaign performance and show relevant ads</li>
          </ul>
          <p>
            Google may process data according to its own policies. You can learn more at{" "}
            <a
              className="text-primary hover:text-secondary transition-colors"
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Privacy Policy
            </a>
            {" "}and manage ad personalization via Google’s ad settings.
          </p>
        </div>

        <div>
          <h3 className="font-heading text-xl text-primary mb-2">Third-Party Booking</h3>
          <p>
            Bookings may be completed on our booking engine (pripgo / Bookingjini) or other platforms.
            Those services have their own privacy policies. We only receive reservation details needed
            to host your stay.
          </p>
        </div>

        <div>
          <h3 className="font-heading text-xl text-primary mb-2">Data Sharing</h3>
          <p>
            We do not sell or rent your personal information. We may share information with service
            providers (such as Google for advertising measurement) or when required by law.
          </p>
        </div>

        <div>
          <h3 className="font-heading text-xl text-primary mb-2">Contact</h3>
          <p className="mb-2">For privacy-related questions:</p>
          <ul className="space-y-1">
            <li><strong>Pahadi Sukoon</strong></li>
            <li>{SITE.address}</li>
            <li>
              Email:{" "}
              <a className="text-primary hover:text-secondary transition-colors" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
            </li>
            <li>
              Phone:{" "}
              <a
                className="text-primary hover:text-secondary transition-colors"
                href={telUrl}
                onClick={(e) => handleCallClick(e, telUrl)}
              >
                {SITE.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
