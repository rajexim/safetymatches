import React, { useState, useRef, useEffect } from 'react';
import { Link, useRouter } from '../router/Router';
import { ChevronRight, Menu, X, ChevronDown, Phone, Mail, ArrowRight } from 'lucide-react';
import { useContent } from '../content/ContentContext';
import { useLocale } from '../i18n/LocaleContext';
import SmartImage from './SmartImage';
import { WhatsAppIcon } from './WhatsAppFloat';

const PRODUCT_TYPES = [
  {
    id: 'household',
    path: '/household-matches',
    nameKey: 'nav.household',
    defaultName: 'Household Safety Matches',
    desc: 'Wooden splints in 40mm & 42mm'
  },
  {
    id: 'wax',
    path: '/wax-matches',
    nameKey: 'nav.wax',
    defaultName: 'Moisture-Proof Wax Matches',
    desc: 'Paraffin kraft splints for damp climates'
  },
  {
    id: 'promotional',
    path: '/promotional-matches',
    nameKey: 'nav.promotional',
    defaultName: 'Promotional & Hotel Matches',
    desc: 'Custom branded book & box matches'
  },
  {
    id: 'kitchen',
    path: '/kitchen-matches',
    nameKey: 'nav.kitchen',
    defaultName: 'Extra Long Kitchen Matches',
    desc: '110mm extra-long sturdy sticks'
  },
  {
    id: 'barbeque',
    path: '/barbeque-matches',
    nameKey: 'nav.barbeque',
    defaultName: 'Barbeque (BBQ) Matches',
    desc: 'Heavy duty long matches up to 280mm'
  }
];

export default function Navbar({ onOpenRfq }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const { routePath } = useRouter();
  const { content } = useContent();
  const { t, locale, switchLocale, locales } = useLocale();
  const site = content.site || {};

  // Close dropdown on clicks outside the dropdown container
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProductsDropdownOpen(false);
      }
    }
    if (productsDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [productsDropdownOpen]);

  // Close dropdown on route changes (e.g. navigation, back/forward)
  useEffect(() => {
    setProductsDropdownOpen(false);
    setMobileMenuOpen(false);
  }, [routePath]);

  const isActive = (targetPath) => {
    if (targetPath === '/blog') {
      return routePath === '/blog' || routePath.startsWith('/blog/');
    }
    return routePath === targetPath || routePath === `${targetPath}/`;
  };

  const productsActive =
    routePath === '/our-products' ||
    [
      '/household-matches',
      '/wax-matches',
      '/kitchen-matches',
      '/barbeque-matches',
      '/promotional-matches'
    ].includes(routePath);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      
      {/* Top Contact Bar */}
      <div className="bg-slate-900 text-slate-200 py-2.5 sm:py-3 border-b border-slate-800 shadow-inner">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 font-medium shrink-0">
            <span className="font-black text-yellow-400 text-sm sm:text-base lg:text-lg tracking-wide whitespace-nowrap">Glovel Matches LLP</span>
            <span className="text-slate-600 hidden sm:inline">|</span>
            <span className="font-semibold text-slate-300 text-xs sm:text-sm whitespace-nowrap hidden sm:inline">{site.brandTagline || t('hero.trustFallback')}</span>
          </div>

          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium flex-wrap">
            <a href={`mailto:${site.email || 'sales@glovel.in'}`} className="hover:text-yellow-400 transition-colors flex items-center gap-1.5 bg-slate-800/90 px-3 py-1.5 rounded-lg border border-slate-700 font-sans font-semibold whitespace-nowrap shrink-0">
              <Mail className="w-4 h-4 text-yellow-400 shrink-0" />
              <span>{site.email || 'sales@glovel.in'}</span>
            </a>
            <a
              href={`https://wa.me/${(site.whatsappTel || '+919952538046').replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-300 text-emerald-400 transition-colors flex items-center gap-1.5 bg-emerald-950/60 hover:bg-emerald-950/90 px-3 py-1.5 rounded-lg border border-emerald-500/50 font-sans font-bold whitespace-nowrap shrink-0"
              title="Chat on WhatsApp (+91 99525 38046)"
              aria-label={`Chat on WhatsApp at ${site.whatsappDisplay || '+91 99525 38046'}`}
            >
              <WhatsAppIcon className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{site.whatsappDisplay || '+91 99525 38046'}</span>
            </a>
            <a href={`tel:${site.phoneTel || '+919994947056'}`} className="hover:text-yellow-400 transition-colors flex items-center gap-1.5 bg-slate-800/90 px-3 py-1.5 rounded-lg border border-slate-700 font-sans font-semibold whitespace-nowrap shrink-0">
              <Phone className="w-4 h-4 text-yellow-400 shrink-0" />
              <span>{site.phoneDisplay || '+91 99949 47056'}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header Row with Dead-Center Navigation */}
      <div className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="flex items-center justify-between h-20 sm:h-24 gap-4">
          
          {/* 1. Left: Company Logo */}
          <div className="flex items-center shrink-0 z-10">
            <Link to="/" className="flex items-center gap-3 sm:gap-3.5 group">
              <SmartImage
                src="/assets/images/galleries/safety-Matches-logo.jpg"
                alt="Glovel Matches LLP — safety match manufacturer and exporter, Sivakasi, India"
                sizes="140px"
                loading="eager"
                width={140}
                height={56}
                className="h-12 sm:h-14 lg:h-15 w-auto object-contain rounded-xl border border-slate-200 p-1 group-hover:scale-105 transition-transform bg-white shrink-0 shadow-xs"
              />
              <div className="shrink-0">
                <div className="flex items-center gap-2">
                  <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 font-heading whitespace-nowrap">GLOVEL MATCHES</span>
                  <span className="text-xs px-2 py-0.5 rounded-md bg-yellow-400 text-slate-950 font-black shadow-xs shrink-0 whitespace-nowrap">LLP</span>
                </div>
                <p className="text-xs text-slate-500 font-medium tracking-wide mt-0.5 whitespace-nowrap">safetymatches.in • {t('common.sivakasiIndia')}</p>
              </div>
            </Link>
          </div>

          {/* 2. Center: Horizontally CENTERED Navigation Box (Clean White + Golden Yellow) */}
          <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center justify-center pointer-events-none z-20">
            <nav
              className="pointer-events-auto inline-flex items-center gap-1 xl:gap-1.5 bg-white border border-slate-200/90 text-slate-800 p-1.5 rounded-2xl shadow-md shadow-slate-900/5"
              aria-label="Main Navigation"
            >
              {/* Home */}
              <Link
                to="/"
                className={`px-3.5 xl:px-4 py-2 text-xs xl:text-sm font-bold rounded-xl transition-all duration-200 whitespace-nowrap ${
                  isActive('/')
                    ? 'bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500 text-slate-950 shadow-md shadow-yellow-500/25 font-black'
                    : 'text-slate-700 hover:text-yellow-600 hover:bg-yellow-50/80'
                }`}
              >
                {t('nav.home')}
              </Link>

              {/* About Us */}
              <Link
                to="/about-us"
                className={`px-3.5 xl:px-4 py-2 text-xs xl:text-sm font-bold rounded-xl transition-all duration-200 whitespace-nowrap ${
                  isActive('/about-us')
                    ? 'bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500 text-slate-950 shadow-md shadow-yellow-500/25 font-black'
                    : 'text-slate-700 hover:text-yellow-600 hover:bg-yellow-50/80'
                }`}
              >
                {t('nav.about')}
              </Link>

              {/* Products (with Dropdown) */}
              <div
                className="relative"
                ref={dropdownRef}
              >
                <button
                  type="button"
                  onClick={() => setProductsDropdownOpen((prev) => !prev)}
                  className={`flex items-center gap-1.5 px-3.5 xl:px-4 py-2 text-xs xl:text-sm font-bold rounded-xl transition-all duration-200 whitespace-nowrap cursor-pointer ${
                    productsActive || productsDropdownOpen
                      ? 'bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500 text-slate-950 shadow-md shadow-yellow-500/25 font-black'
                      : 'text-slate-700 hover:text-yellow-600 hover:bg-yellow-50/80'
                  }`}
                  aria-expanded={productsDropdownOpen}
                  aria-haspopup="true"
                >
                  <span>{t('nav.products')}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${productsDropdownOpen ? 'rotate-180 text-slate-950' : ''}`} />
                </button>

                {productsDropdownOpen && (
                  <div
                    className="absolute top-full left-0 mt-3 w-80 bg-white border border-slate-200/90 rounded-2xl shadow-xl py-2 px-2 z-50 text-slate-800 animate-in fade-in zoom-in-95 duration-150"
                    role="menu"
                    aria-label="Products Submenu"
                  >
                    <div className="space-y-1">
                      {PRODUCT_TYPES.map((type) => {
                        const displayName = t(type.nameKey) || type.defaultName;
                        const isCurrent = routePath === type.path;

                        return (
                          <Link
                            key={type.id}
                            to={type.path}
                            onClick={() => setProductsDropdownOpen(false)}
                            className={`w-full text-left px-3.5 py-2.5 rounded-xl transition-all flex items-center justify-between group cursor-pointer ${
                              isCurrent
                                ? 'bg-amber-50 text-amber-900 font-black'
                                : 'text-slate-700 hover:text-slate-950 hover:bg-slate-50 font-bold'
                            }`}
                          >
                            <div className="min-w-0 pr-2">
                              <div className="text-sm font-extrabold truncate flex items-center gap-2">
                                <span className={`w-2 h-2 rounded-full shrink-0 ${isCurrent ? 'bg-amber-500' : 'bg-slate-300 group-hover:bg-amber-400'}`} />
                                <span className="truncate">{displayName}</span>
                              </div>
                              <div className="text-xs text-slate-500 font-medium truncate mt-0.5 pl-4">
                                {type.desc}
                              </div>
                            </div>
                            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-amber-500 group-hover:translate-x-0.5 transition-transform shrink-0" />
                          </Link>
                        );
                      })}

                      <div className="pt-1.5 border-t border-slate-100 my-1">
                        <Link
                          to="/our-products"
                          onClick={() => setProductsDropdownOpen(false)}
                          className="flex items-center justify-between px-3.5 py-2.5 text-sm font-black text-amber-700 hover:text-amber-900 bg-amber-50 hover:bg-amber-100/80 rounded-xl transition-colors"
                        >
                          <span>{t('nav.productsOverview')}</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Our Team */}
              <Link
                to="/our-teams"
                className={`px-3.5 xl:px-4 py-2 text-xs xl:text-sm font-bold rounded-xl transition-all duration-200 whitespace-nowrap ${
                  isActive('/our-teams')
                    ? 'bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500 text-slate-950 shadow-md shadow-yellow-500/25 font-black'
                    : 'text-slate-700 hover:text-yellow-600 hover:bg-yellow-50/80'
                }`}
              >
                {t('nav.team')}
              </Link>

              {/* Clients & Export */}
              <Link
                to="/our-clients"
                className={`px-3.5 xl:px-4 py-2 text-xs xl:text-sm font-bold rounded-xl transition-all duration-200 whitespace-nowrap ${
                  isActive('/our-clients')
                    ? 'bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500 text-slate-950 shadow-md shadow-yellow-500/25 font-black'
                    : 'text-slate-700 hover:text-yellow-600 hover:bg-yellow-50/80'
                }`}
              >
                {t('nav.clients')}
              </Link>

              {/* Blog */}
              <Link
                to="/blog"
                className={`px-3.5 xl:px-4 py-2 text-xs xl:text-sm font-bold rounded-xl transition-all duration-200 whitespace-nowrap ${
                  isActive('/blog')
                    ? 'bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500 text-slate-950 shadow-md shadow-yellow-500/25 font-black'
                    : 'text-slate-700 hover:text-yellow-600 hover:bg-yellow-50/80'
                }`}
              >
                {t('nav.blog')}
              </Link>

              {/* Contact Us */}
              <Link
                to="/contact-us"
                className={`px-3.5 xl:px-4 py-2 text-xs xl:text-sm font-bold rounded-xl transition-all duration-200 whitespace-nowrap ${
                  isActive('/contact-us')
                    ? 'bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500 text-slate-950 shadow-md shadow-yellow-500/25 font-black'
                    : 'text-slate-700 hover:text-yellow-600 hover:bg-yellow-50/80'
                }`}
              >
                {t('nav.contact')}
              </Link>
            </nav>
          </div>

          {/* 3. Right: Language Selector + Get Quote CTA */}
          <div className="hidden lg:flex items-center justify-end gap-3 shrink-0 z-10">
            {/* Language Selector on Right Side */}
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 text-slate-800 rounded-xl px-3 py-2 shadow-xs">
              <label className="sr-only" htmlFor="header-lang-switcher">{t('lang.switcherLabel')}</label>
              <select
                id="header-lang-switcher"
                value={locale}
                onChange={(e) => switchLocale(e.target.value)}
                className="bg-transparent text-slate-800 text-xs xl:text-sm font-sans font-bold cursor-pointer outline-none pe-1"
                aria-label={t('lang.switcherLabel')}
              >
                {locales.map((l) => (
                  <option key={l.code} value={l.code} className="bg-white text-slate-900 font-bold">
                    {l.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Get Quote / RFQ Action */}
            <button
              type="button"
              onClick={onOpenRfq}
              className="flex items-center gap-1.5 bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-500 hover:from-yellow-500 hover:to-amber-600 text-slate-950 font-extrabold px-4 sm:px-5 py-2.5 rounded-xl shadow-md shadow-yellow-500/20 hover:shadow-lg transition-all text-xs xl:text-sm group cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{t('nav.getQuote')}</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform rtl:rotate-180 shrink-0" />
            </button>
          </div>

          {/* Mobile & Tablet Controls (Below lg breakpoint) */}
          <div className="flex lg:hidden items-center gap-2.5 shrink-0 z-10">
            <select
              value={locale}
              onChange={(e) => switchLocale(e.target.value)}
              className="bg-white border border-slate-200 text-slate-800 text-xs font-bold px-2.5 py-1.5 rounded-xl shadow-xs"
              aria-label={t('lang.switcherLabel')}
            >
              {locales.map((l) => (
                <option key={l.code} value={l.code} className="bg-white text-slate-900">
                  {l.code.toUpperCase()}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-800 hover:text-slate-950 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors focus:outline-none shrink-0"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile & Tablet Slide-down Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-4 pb-6 space-y-2 shadow-2xl text-slate-800">
          <div className="flex gap-2 py-2 border-b border-slate-100 flex-wrap">
            {locales.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => { switchLocale(l.code); setMobileMenuOpen(false); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                  locale === l.code
                    ? 'bg-yellow-400 border-yellow-500 text-slate-950 font-black'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:text-yellow-600'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2.5 px-3 rounded-xl font-bold transition-colors ${
              isActive('/') ? 'bg-yellow-400 text-slate-950 font-black' : 'text-slate-800 hover:text-yellow-600 hover:bg-yellow-50'
            }`}
          >
            {t('nav.home')}
          </Link>
          <Link
            to="/about-us"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2.5 px-3 rounded-xl font-bold transition-colors ${
              isActive('/about-us') ? 'bg-yellow-400 text-slate-950 font-black' : 'text-slate-800 hover:text-yellow-600 hover:bg-yellow-50'
            }`}
          >
            {t('nav.about')}
          </Link>
          {/* Mobile Products Accordion */}
          <div className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50/50">
            <button
              type="button"
              onClick={() => setMobileProductsOpen((prev) => !prev)}
              className={`w-full flex items-center justify-between py-2.5 px-3 font-bold transition-colors cursor-pointer text-left ${
                productsActive
                  ? 'bg-yellow-400 text-slate-950 font-black'
                  : 'text-slate-800 hover:text-yellow-600 hover:bg-yellow-50'
              }`}
              aria-expanded={mobileProductsOpen}
            >
              <span className="flex items-center gap-2">
                <span>{t('nav.products')}</span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-900/10 text-slate-700">5 Types</span>
              </span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileProductsOpen ? 'rotate-180' : ''}`} />
            </button>

            {mobileProductsOpen && (
              <div className="p-2 space-y-1 bg-white border-t border-slate-200">
                <Link
                  to="/our-products"
                  onClick={() => { setMobileMenuOpen(false); setMobileProductsOpen(false); }}
                  className="block px-3 py-2.5 text-sm font-black text-amber-700 hover:bg-amber-50 rounded-lg border border-amber-200/60 mb-1"
                >
                  {t('nav.productsOverview')} →
                </Link>

                {PRODUCT_TYPES.map((type) => {
                  const displayName = t(type.nameKey) || type.defaultName;
                  const isCurrent = routePath === type.path;

                  return (
                    <Link
                      key={type.id}
                      to={type.path}
                      onClick={() => { setMobileMenuOpen(false); setMobileProductsOpen(false); }}
                      className={`block px-3 py-2 text-sm font-bold rounded-lg transition-colors ${
                        isCurrent
                          ? 'bg-amber-50 text-amber-900 font-black'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {displayName}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
          <Link
            to="/our-teams"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2.5 px-3 rounded-xl font-bold transition-colors ${
              isActive('/our-teams') ? 'bg-yellow-400 text-slate-950 font-black' : 'text-slate-800 hover:text-yellow-600 hover:bg-yellow-50'
            }`}
          >
            {t('nav.team')}
          </Link>
          <Link
            to="/our-clients"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2.5 px-3 rounded-xl font-bold transition-colors ${
              isActive('/our-clients') ? 'bg-yellow-400 text-slate-950 font-black' : 'text-slate-800 hover:text-yellow-600 hover:bg-yellow-50'
            }`}
          >
            {t('nav.clients')}
          </Link>
          <Link
            to="/blog"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2.5 px-3 rounded-xl font-bold transition-colors ${
              isActive('/blog') ? 'bg-yellow-400 text-slate-950 font-black' : 'text-slate-800 hover:text-yellow-600 hover:bg-yellow-50'
            }`}
          >
            {t('nav.blog')}
          </Link>
          <Link
            to="/contact-us"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2.5 px-3 rounded-xl font-bold transition-colors ${
              isActive('/contact-us') ? 'bg-yellow-400 text-slate-950 font-black' : 'text-slate-800 hover:text-yellow-600 hover:bg-yellow-50'
            }`}
          >
            {t('nav.contact')}
          </Link>

          <div className="pt-3 space-y-2">
            <a
              href={`https://wa.me/${(site.whatsappTel || '+919952538046').replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-center shadow-xs text-sm"
              aria-label="WhatsApp B2B Desk"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>WhatsApp: {site.whatsappDisplay || '+91 99525 38046'}</span>
            </a>
            <button
              type="button"
              onClick={() => { setMobileMenuOpen(false); onOpenRfq(); }}
              className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 text-slate-950 font-extrabold py-3 rounded-xl text-center shadow-md cursor-pointer"
            >
              {t('nav.requestQuote')}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
