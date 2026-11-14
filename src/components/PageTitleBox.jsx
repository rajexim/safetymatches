import React from 'react';

export default function PageTitleBox({
  badgeIcon: BadgeIcon,
  badgeText,
  title,
  subtitle,
  className = ''
}) {
  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-10 lg:mb-12 ${className}`}>
      <div className="max-w-4xl mx-auto">
        <div className="relative bg-white rounded-2xl sm:rounded-3xl border border-amber-200/80 shadow-md shadow-amber-500/5 p-6 sm:p-8 lg:p-10 text-center overflow-hidden">
          {/* Elegant warm golden top accent bar */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500" />

          {/* Subtle warm glow background accent */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-32 bg-amber-200/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center">
            {/* Eyebrow Badge */}
            {badgeText && (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 text-xs font-bold mb-3 shadow-2xs">
                {BadgeIcon && <BadgeIcon className="w-3.5 h-3.5 text-amber-600 shrink-0" />}
                <span>{badgeText}</span>
              </div>
            )}

            {/* Main Page Heading */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight font-heading leading-tight">
              {title}
            </h1>

            {/* Subtitle */}
            {subtitle && (
              <p className="text-xs sm:text-sm lg:text-base text-slate-600 mt-3 leading-relaxed max-w-2xl mx-auto">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

