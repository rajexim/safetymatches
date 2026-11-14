import React, { useState } from 'react';
import { Package, Check, ArrowRight } from 'lucide-react';
import { useContent } from '../content/ContentContext';
import SmartImage from './SmartImage';

export default function ProductCatalog({ onOpenRfq }) {
  const { content } = useContent();
  const PRODUCTS = content.products || [];
  const [activeTab, setActiveTab] = useState('all');

  const filteredProducts = activeTab === 'all'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.id === activeTab);

  return (
    <section id="products" className="py-8 sm:py-10 bg-white border-b border-slate-200">
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-8 gap-4 sm:gap-6">
          <div>
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-yellow-100 text-yellow-900 border border-yellow-300 text-sm font-bold mb-3 shadow-xs">
              <Package className="w-4 h-4 text-yellow-600" />
              <span>Glovel Matches LLP Factory Line</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-heading">
              Export-Grade <span className="flame-gradient-text">Safety Match Catalog</span>
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-yellow-400 text-slate-950 shadow-md scale-[1.02]'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              All Range
            </button>
            {PRODUCTS.map(p => (
              <button
                key={p.id}
                onClick={() => setActiveTab(p.id)}
                className={`px-4.5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                  activeTab === p.id
                    ? 'bg-yellow-400 text-slate-950 shadow-md scale-[1.02]'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {p.category}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className={`grid gap-8 ${
          filteredProducts.length === 1
            ? 'grid-cols-1 max-w-xl mx-auto'
            : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
        }`}>
          {filteredProducts.map((p) => (
            <div key={p.id} className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between group hover:border-yellow-400 shadow-sm hover:shadow-lg transition-all">
              <div>
                <div className="relative aspect-square w-full rounded-2xl overflow-hidden mb-6 bg-white border border-slate-200 p-4 sm:p-6 flex items-center justify-center">
                  <SmartImage
                    src={p.image}
                    alt={`${p.title} manufactured and exported by Glovel Matches LLP, Sivakasi, India`}
                    sizes="(max-width: 768px) 92vw, (max-width: 1024px) 50vw, (max-width: 1280px) 35vw, 600px"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3.5 right-3.5 bg-slate-900/90 text-yellow-400 text-sm font-bold px-3.5 py-1.5 rounded-full border border-slate-700 backdrop-blur-md shadow-xs">
                    {p.category}
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3 group-hover:text-yellow-700 transition-colors">
                  {p.title}
                </h3>

                <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-5">
                  {p.desc}
                </p>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm sm:text-base font-mono text-slate-800 mb-6 leading-relaxed">
                  {p.specs}
                </div>

                <ul className="space-y-2.5 mb-6">
                  {(p.features || []).map((f, i) => (
                    <li key={i} className="flex items-center gap-3 text-base font-medium text-slate-800">
                      <Check className="w-5 h-5 text-yellow-600 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => onOpenRfq(p.title)}
                className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-extrabold py-4 sm:py-4.5 rounded-xl text-base sm:text-lg transition-colors shadow-sm cursor-pointer"
              >
                <span>Request Spec & Quote</span>
                <ArrowRight className="w-5 h-5 text-yellow-400" />
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
