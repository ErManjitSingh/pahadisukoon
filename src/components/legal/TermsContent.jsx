import { SITE } from "../../utils/constants";
import { handleCallClick } from "../../utils/ads";

export default function TermsContent({ showTitle = true }) {
  const telUrl = `tel:${SITE.phone.replace(/\s+/g, "")}`;

  return (
    <div className="text-text leading-relaxed">
      {showTitle ? (
        <>
          <h2 className="font-heading text-3xl md:text-4xl text-primary mb-3">Terms & Conditions</h2>
          <p className="text-sm text-text/70 mb-6">Last updated: July 9, 2026</p>
        </>
      ) : (
        <p className="text-sm text-text/70 mb-6">Last updated: July 9, 2026</p>
      )}

      <p className="mb-6">
        Please read these terms before booking a stay or visiting Pahadi Sukoon. By confirming a
        booking, you agree to the terms outlined below.
      </p>

      <div className="space-y-6">
        <div>
          <h3 className="font-heading text-xl text-primary mb-2">Property</h3>
          <p>
            Pahadi Sukoon is an eco-luxury cottage property located near McLeod Ganj, Dharamshala,
            Himachal Pradesh. Our cottages blend modern Russian-style architecture with traditional
            Indian eco-friendly construction.
          </p>
        </div>

        <div>
          <h3 className="font-heading text-xl text-primary mb-2">Booking</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li>Bookings can be made via phone, WhatsApp, email, or Booking.com.</li>
            <li>A booking is confirmed only after we provide written confirmation.</li>
            <li>A valid government-issued photo ID (Aadhaar, Passport, or Driving Licence) is required at check-in.</li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-xl text-primary mb-2">Check-In & Check-Out</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Check-in:</strong> 1:00 PM to 11:00 PM</li>
            <li><strong>Check-out:</strong> By 11:00 AM</li>
            <li>Please inform us in advance for late arrivals or early check-in requests.</li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-xl text-primary mb-2">Payment</h3>
          <p>
            All rates are quoted in Indian Rupees (INR) and applicable GST may be charged separately.
            Advance payment may be required to confirm a booking. We accept UPI, bank transfer, cash,
            and card payments.
          </p>
        </div>

        <div>
          <h3 className="font-heading text-xl text-primary mb-2">Cancellation</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li>More than 7 days before check-in: full refund of advance (minus INR 500 processing fee)</li>
            <li>3 to 7 days before check-in: 50% refund</li>
            <li>Less than 3 days before check-in: no refund</li>
            <li>For Booking.com reservations, the platform's cancellation policy applies</li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-xl text-primary mb-2">Guest Rules</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li>Smoking is not permitted inside the cottages.</li>
            <li>Guests are liable for any damage caused to the property or furnishings.</li>
            <li>Illegal activities are strictly prohibited.</li>
            <li>Pets are not allowed on the property.</li>
            <li>The maximum number of guests must not exceed the cottage capacity.</li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-xl text-primary mb-2">Liability</h3>
          <p>
            Pahadi Sukoon is not responsible for incidents arising from natural disasters, road
            blockages, weather conditions, or outdoor activities such as trekking. Guests are
            responsible for their own safety during such activities.
          </p>
        </div>

        <div>
          <h3 className="font-heading text-xl text-primary mb-2">Contact</h3>
          <p className="mb-2">For booking enquiries or policy questions:</p>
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
              Phone / WhatsApp:{" "}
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
