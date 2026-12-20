import { MapPin, Phone, Clock } from 'lucide-react';
import { SHOP_DETAILS, type PageRoute } from '../data/catalog';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#B89246]/25 bg-[#0B2219] text-[#EAE4D8]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand summary */}
          <div className="md:col-span-5">
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#FAF7F2]">
              Al-Noor Dry Fruits House
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#CFC8B9]">
              Hand-graded almonds, pistachios, mountain walnuts, dates, and keepsake gift boxes
              sourced with care and delivered across Pakistan from Blue Area, Islamabad.
            </p>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#CBA962] uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className="text-[#EAE4D8]/90 transition-colors hover:text-[#CBA962]"
                >
                  Home & Products
                </a>
              </li>
              <li>
                <a
                  href="#/mcp"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('mcp');
                  }}
                  className="text-[#EAE4D8]/90 transition-colors hover:text-[#CBA962]"
                >
                  Dukaan-Daar MCP Service
                </a>
              </li>
              <li>
                <a
                  href="#/agent"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('agent');
                  }}
                  className="text-[#EAE4D8]/90 transition-colors hover:text-[#CBA962]"
                >
                  AI Shopping Assistant
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & hours */}
          <div className="md:col-span-4">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#CBA962] uppercase">
              Visit Blue Area
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#EAE4D8]/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#CBA962]" aria-hidden="true" />
                <span>{SHOP_DETAILS.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#CBA962]" aria-hidden="true" />
                <a
                  href={SHOP_DETAILS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums transition-colors hover:text-[#CBA962]"
                >
                  {SHOP_DETAILS.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#CBA962]" aria-hidden="true" />
                <span>Mon–Thu 10 AM – 9 PM · Sat till 10 PM · Sun 11 AM – 7 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#FAF7F2]/12 pt-6 text-xs text-[#BEB6A7] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Al-Noor Dry Fruits House. Islamabad, Pakistan.</p>
          <p>Free delivery across Pakistan on orders above Rs 5,000.</p>
        </div>
      </div>
    </footer>
  );
}
