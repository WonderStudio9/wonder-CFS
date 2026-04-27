import { SITE, buildWhatsAppUrl } from '@/lib/constants';

export const Footer = () => (
  <footer className="border-t border-border py-12 px-6">
    <div className="max-w-6xl mx-auto">
      <div className="grid md:grid-cols-3 gap-8 mb-8">
        <div>
          <div className="font-display font-extrabold text-base tracking-[0.18em] uppercase mb-2">
            <span className="text-lime">Wonder</span> Creative Studio
          </div>
          <p className="text-xs text-text-muted leading-relaxed">
            {SITE.parent}
            <br />
            {SITE.city}
          </p>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-text-muted mb-3 font-bold">Product</div>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>
              <a href="#playground" className="hover:text-lime">
                Live Demo
              </a>
            </li>
            <li>
              <a href="#pricing" className="hover:text-lime">
                Pricing
              </a>
            </li>
            <li>
              <a href="#addons" className="hover:text-lime">
                Add-ons
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-lime">
                FAQ
              </a>
            </li>
          </ul>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-text-muted mb-3 font-bold">Contact</div>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>
              <a href={`mailto:${SITE.email}`} className="hover:text-lime">
                {SITE.email}
              </a>
            </li>
            <li>
              <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-lime">
                WhatsApp +91 6362765811
              </a>
            </li>
            <li>
              <a href={SITE.ghlBookingUrl} target="_blank" rel="noopener noreferrer" className="hover:text-lime">
                Book a demo
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border pt-6 flex flex-wrap gap-3 items-center justify-between text-xs text-text-muted">
        <div>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</div>
        <div>Interior Design · Real Estate · Healthcare</div>
      </div>
    </div>
  </footer>
);
