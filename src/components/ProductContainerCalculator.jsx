import React, { useState } from 'react';
import { Container, Calculator, Ship, ArrowRight, CheckCircle2, Info, Package } from 'lucide-react';

export default function ProductContainerCalculator({ title, models, onOpenRfq }) {
  const [selectedModelIndex, setSelectedModelIndex] = useState(0);
  const [containerSize, setContainerSize] = useState('20ft');

  const model = models[selectedModelIndex] || models[0];

  const totalCartons = containerSize === '20ft' 
    ? (model.load20ft || 1000)
    : (model.load40ft || 2300);

  const boxesPerCarton = model.boxesPerCarton || 1000;
  const totalIndividualBoxes = totalCartons * boxesPerCarton;

  return (
    <div className="my-10 glass-card p-5 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-xs">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-100 pb-5">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-300 text-xs font-bold mb-2 shadow-2xs">
            <Calculator className="w-3.5 h-3.5 text-amber-600" />
            <span>Product Freight Loadability Estimator</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            {title || 'Container Load Calculator'}
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Official export container packaging & volume estimates based on Glovel Matches LLP factory specifications.
          </p>
        </div>

        {/* Container Size Selector */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-xl border border-slate-200 self-start md:self-auto">
          <button
            onClick={() => setContainerSize('20ft')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              containerSize === '20ft'
                ? 'bg-amber-500 text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            20FT FCL Container
          </button>
          <button
            onClick={() => setContainerSize('40ft')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              containerSize === '40ft'
                ? 'bg-amber-500 text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            40FT High Cube (HC)
          </button>
        </div>
      </div>

      {/* Model Selection Tabs */}
      <div className="mb-6">
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
          Select Matchbox Model / Size Specification:
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {models.map((m, idx) => (
            <button
              key={m.name}
              onClick={() => setSelectedModelIndex(idx)}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                selectedModelIndex === idx
                  ? 'bg-amber-50 border-amber-500 text-amber-900 font-bold shadow-xs ring-1 ring-amber-400/40'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <div className="text-xs font-bold text-slate-900">{m.name}</div>
              <div className="text-[11px] text-slate-500 font-medium mt-0.5">{m.boxSize}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Spec Breakdown & Output Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Model Spec Details */}
        <div className="lg:col-span-6 bg-slate-50 p-5 sm:p-6 rounded-2xl border border-slate-200 text-xs sm:text-sm space-y-3">
          <h4 className="font-bold text-slate-900 text-sm sm:text-base border-b border-slate-200 pb-2.5 flex items-center gap-2">
            <Package className="w-4 h-4 text-amber-600" />
            <span>Packing Specification for {model.name}</span>
          </h4>

          <div className="flex justify-between border-b border-slate-200/80 pb-2">
            <span className="text-slate-600">Box Dimensions</span>
            <span className="font-bold text-slate-950">{model.boxSize}</span>
          </div>

          <div className="flex justify-between border-b border-slate-200/80 pb-2">
            <span className="text-slate-600">Splint Length / Material</span>
            <span className="font-bold text-slate-950">{model.splintSize}</span>
          </div>

          <div className="flex justify-between border-b border-slate-200/80 pb-2">
            <span className="text-slate-600">Stick Count per Box</span>
            <span className="font-bold text-slate-950">{model.sticks}</span>
          </div>

          <div className="flex justify-between border-b border-slate-200/80 pb-2">
            <span className="text-slate-600">Master Packing</span>
            <span className="font-bold text-slate-950">{model.packing}</span>
          </div>

          <div className="flex justify-between pt-1">
            <span className="text-slate-600">Total Boxes per Carton</span>
            <span className="font-extrabold text-amber-800">{boxesPerCarton.toLocaleString()} Matchboxes</span>
          </div>
        </div>

        {/* Freight Load Result */}
        <div className="lg:col-span-6 bg-slate-900 text-white p-5 sm:p-6 rounded-2xl border border-slate-800 flex flex-col justify-between shadow-lg">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <span className="text-xs text-slate-300 font-semibold">Estimated Freight Capacity</span>
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                {containerSize === '20ft' ? '20FT' : '40FT'} FCL Ready
              </span>
            </div>

            <div className="space-y-3 mb-5">
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
                <div>
                  <div className="text-xs text-slate-400 font-medium">Total Shipping Cartons</div>
                  <div className="text-xl sm:text-2xl font-extrabold text-amber-400">{totalCartons.toLocaleString()} Cartons</div>
                </div>
                <Ship className="w-6 h-6 text-slate-500" />
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
                <div>
                  <div className="text-xs text-slate-400 font-medium">Total Individual Matchboxes</div>
                  <div className="text-lg sm:text-xl font-extrabold text-white">{totalIndividualBoxes.toLocaleString()} Units</div>
                </div>
                <CheckCircle2 className="w-6 h-6 text-emerald-400" />
              </div>
            </div>
          </div>

          <button
            onClick={() => onOpenRfq(`Container Order (${title} - ${model.name}, ${containerSize} Container)`)}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-bold py-3 rounded-xl shadow-md text-xs sm:text-sm transition-all cursor-pointer"
          >
            <span>Request Freight Quote for {model.name} ({containerSize.toUpperCase()})</span>
            <ArrowRight className="w-4 h-4" />
          </button>

        </div>

      </div>
    </div>
  );
}
