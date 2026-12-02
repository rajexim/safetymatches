import React from 'react';
import { Link } from '../router/Router';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { useContent } from '../content/ContentContext';
import SmartImage from './SmartImage';
import { WhatsAppIcon } from './WhatsAppFloat';

export default function Footer({ onOpenRfq }) {
  const { content } = useContent();
  const site = content.site || {};

  return (
    <footer className="bg-slate-950 text-slate-400 pt-12 sm:pt-16 pb-8 sm:pb-12 border-t border-slate-800 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 mb-10 sm:mb-12">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <SmartImage
                src="/assets/images/galleries/footer-logo.jpg"
                alt="Glovel Matches LLP logo"
                sizes="160px"
                loading="lazy"
                decoding="async"
                className="h-11 sm:h-13 w-auto rounded-xl border border-slate-800 p-1.5 bg-white"
              />
              <div>
                <span className="text-lg sm:text-xl font-extrabold text-white tracking-tight font-heading">GLOVEL MATCHES</span>
                <span className="ml-1.5 text-xs px-2 py-0.5 rounded-md bg-yellow-400 text-slate-950 font-black">LLP</span>
                <p className="text-xs text-slate-400 mt-0.5">safetymatches.in • Madurai, Tamil Nadu</p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
              Glovel Matches LLP is a leading Indian safety match manufacturer & exporter. Delivering high ignition safety matches, wax matches, kitchen matches, and promotional matchbooks to 52+ nations worldwide.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <SmartImage
                src="/assets/images/buyers/ISO-CERTIFICATE-SAFETY-MATCHES-LLP.png"
                alt="ISO 9001:2015 quality management certificate issued to Glovel Matches LLP"
                sizes="120px"
                loading="lazy"
                decoding="async"
                className="h-10 sm:h-11 w-auto rounded-lg border border-slate-800 bg-white p-1"
              />
              <SmartImage
                src="/assets/images/buyers/CAPEXIL-Certificate-Glovel.jpg"
                alt="CAPEXIL export promotion council membership certificate for Glovel Matches LLP"
                sizes="120px"
                loading="lazy"
                decoding="async"
                className="h-10 sm:h-11 w-auto rounded-lg border border-slate-800 bg-white p-1"
              />
              <div className="text-xs text-slate-300 font-mono">
                <div className="text-white font-bold">ISO 9001:2015</div>
                <div>CAPEXIL Member</div>
              </div>
            </div>

            <div className="pt-3">
              <img
                src="/assets/images/raj-exim-group.jpg"
                alt="Raj Exim Consumables India LLP"
                width={886}
                height={310}
                loading="lazy"
                decoding="async"
                className="h-auto w-full max-w-[280px] rounded-lg bg-white object-contain object-left"
              />
              <p className="mt-2 text-[11px] sm:text-xs font-bold tracking-[0.14em] text-slate-200">
                RAJ EXIM GROUP OF COMPANIES
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-bold text-xs sm:text-sm mb-4 uppercase tracking-wider font-heading">Navigation</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li><Link to="/" className="hover:text-yellow-400 transition-colors">Home</Link></li>
              <li><Link to="/about-us" className="hover:text-yellow-400 transition-colors">About Us</Link></li>
              <li><Link to="/our-products" className="hover:text-yellow-400 transition-colors">Our Products</Link></li>
              <li><Link to="/our-teams" className="hover:text-yellow-400 transition-colors">Our Team</Link></li>
              <li><Link to="/our-clients" className="hover:text-yellow-400 transition-colors">Clients & Export</Link></li>
              <li><Link to="/blog" className="hover:text-yellow-400 transition-colors">Blog</Link></li>
              <li><Link to="/contact-us" className="hover:text-yellow-400 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Product Lines */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-bold text-xs sm:text-sm mb-4 uppercase tracking-wider font-heading">Product Lines</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li><Link to="/household-matches" className="hover:text-yellow-400 transition-colors">Household Safety Matches</Link></li>
              <li><Link to="/wax-matches" className="hover:text-yellow-400 transition-colors">Moisture-Proof Wax Matches</Link></li>
              <li><Link to="/promotional-matches" className="hover:text-yellow-400 transition-colors">Promotional & Hotel Matches</Link></li>
              <li><Link to="/kitchen-matches" className="hover:text-yellow-400 transition-colors">Kitchen Safety Matches</Link></li>
              <li><Link to="/barbeque-matches" className="hover:text-yellow-400 transition-colors">Barbeque & Fireplace Matches</Link></li>
            </ul>
          </div>

          {/* Contact Direct */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-bold text-xs sm:text-sm mb-4 uppercase tracking-wider font-heading">Head Office</h4>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">No. 3, Balaji Street, M. G. M. Nagar, Avaniyapuram Bye Pass, Madurai, Tamil Nadu 625012, India</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-yellow-400 shrink-0" />
                <a href={`mailto:${site.email || 'sales@glovel.in'}`} className="hover:text-yellow-400 break-all">{site.email || 'sales@glovel.in'}</a>
              </li>
              <li className="flex items-center gap-2.5 font-mono">
                <WhatsAppIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={`https://wa.me/${(site.whatsappTel || '+919952538046').replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-300 text-emerald-400 font-semibold inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <span className="whitespace-nowrap">{site.whatsappDisplay || '+91 99525 38046'}</span>
                  <span className="text-[10px] font-sans font-bold bg-emerald-900/60 border border-emerald-500/40 text-emerald-300 px-1.5 py-0.5 rounded shrink-0">WhatsApp</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5 font-mono">
                <Phone className="w-4 h-4 text-yellow-400 shrink-0" />
                <a href={`tel:${site.phoneTel || '+919994947056'}`} className="hover:text-yellow-400 whitespace-nowrap">{site.phoneDisplay || '+91 99949 47056'}</a>
              </li>
              <li className="pt-2">
                <button
                  onClick={() => onOpenRfq?.('Footer Direct Enquiry')}
                  className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600 text-slate-950 font-extrabold py-3 rounded-xl text-xs sm:text-sm transition-colors shadow-md cursor-pointer"
                >
                  Request Container Quote
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-6 sm:pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <div>
            © {new Date().getFullYear()} <span className="text-white font-bold">Glovel Matches LLP</span>. All Rights Reserved.
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <a href="/llms.txt" target="_blank" className="hover:text-yellow-400 flex items-center gap-1.5">
              <span>llms.txt</span>
              <ExternalLink className="w-3.5 h-3.5 text-yellow-400" />
            </a>
            <span>•</span>
            <span className="text-slate-400">Madurai Head Office</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
