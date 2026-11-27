import { SITE } from "../../utils/constants";

export default function PrivacyContent({ showTitle = true }) {
  return (
    <div className="text-text leading-relaxed">
      {showTitle ? (
        <>
          <h2 className="font-heading text-3xl md:text-4xl text-primary mb-3">Privacy Policy</h2>
          <p className="text-sm text-text/70 mb-6">Last updated: July 9, 2026</p>
        </>
      ) : (
        <p className="text-sm text-text/70 mb-6">Last updated: July 9, 2026</p>
      )}

      <p className="mb-6">
        The Pahadi Sukoon website is for informational purposes only. We do not use login systems,
        registration forms, payment forms, or any automated data collection on this website.
      </p>

      <div className="space-y-6">
        <div>
          <h3 className="font-heading text-xl text-primary mb-2">Website Data Collection</h3>
          <p>
            When you browse our website, we do not automatically collect your name, email, phone number,
            or any personal data. This website does not use tracking cookies, analytics tools, or user
            accounts.
          </p>
        </div>

        <div>
          <h3 className="font-heading text-xl text-primary mb-2">When You Contact Us</h3>
          <p>
            If you contact us by phone, WhatsApp, or email, we only use the information you voluntarily
            share (such as your name, contact number, and booking dates) to respond to your enquiry or
            process your booking.
          </p>
        </div>

        <div>
          <h3 className="font-heading text-xl text-primary mb-2">Bookings via Booking.com</h3>
          <p>
            If you book through Booking.com or any third-party platform, their own privacy policy
            applies. We only receive the details necessary to confirm and manage your reservation.
          </p>
        </div>

        <div>
          <h3 className="font-heading text-xl text-primary mb-2">Data Sharing</h3>
          <p>
            We do not sell or rent your personal information to third parties. Information may only be
            shared when required by law.
          </p>
        </div>

        <div>
          <h3 className="font-heading text-xl text-primary mb-2">Contact</h3>
          <p className="mb-2">For any privacy-related questions, please contact us:</p>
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
              <a className="text-primary hover:text-secondary transition-colors" href={`tel:${SITE.phone}`}>
                {SITE.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
