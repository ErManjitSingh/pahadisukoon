import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function LegalPageLayout({ title, subtitle, children }) {
  return (
    <>
      <div className="bg-dark pt-36 pb-16 md:pt-40 md:pb-20">
        <div className="max-w-4xl mx-auto px-5 md:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-secondary transition-colors mb-6"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          <h1 className="font-heading text-4xl md:text-5xl text-white font-medium mb-3">{title}</h1>
          {subtitle && <p className="text-white/60 text-base md:text-lg">{subtitle}</p>}
        </div>
      </div>

      <section className="py-12 md:py-16 bg-background min-h-[50vh]">
        <div className="max-w-4xl mx-auto px-5 md:px-8">
          <div className="bg-white rounded-3xl shadow-luxury p-6 md:p-10 border border-gray-100/80">
            {children}
          </div>
        </div>
      </section>
    </>
  );
}
