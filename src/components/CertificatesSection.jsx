import React from 'react';
import { Award, ShieldCheck, Factory } from 'lucide-react';
import ExportCredentials from './ExportCredentials';

export default function CertificatesSection() {
  return (
    <section id="certificates" className="py-10 sm:py-14 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
            Certifications
          </h2>
        </div>

        <div className="mb-6 sm:mb-8 max-w-4xl mx-auto">
          <ExportCredentials variant="documents" />
        </div>

        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-xs grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-amber-100 border border-amber-300 text-amber-700 shrink-0">
              <Award className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900">ISO 9001:2015 Certified</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">Rigorous quality control audits across automated splint dipping, box assembly, and head chemical formula stability.</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-700 shrink-0">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900">BIS IS 2653 Standard</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">Complying with Bureau of Indian Standards safety guidelines: non-splintering wooden splints & non-toxic strike head compounds.</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-blue-100 border border-blue-300 text-blue-700 shrink-0">
              <Factory className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900">EU REACH & Environmental</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">Free from heavy metals, chlorate balance compliance, and eco-friendly recyclable packaging options.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
