import React from 'react';

export default function PageTitleBox({
  badgeIcon: BadgeIcon,
  badgeText,
  title,
  subtitle,
  className = ''
}) {
  return (
    <div className={`w-full px-4 sm:px-8 lg:px-12 xl:px-16 mb-12 lg:mb-16 ${className}`}>
      <div className="max-w-5xl mx-auto">
        <div className="relative bg-white rounded-2xl sm:rounded-3xl border border-amber-200/80 shadow-md shadow-amber-500/5 p-8 sm:p-12 text-center overflow-hidden">
          {/* Elegant warm golden top accent bar */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500" />

          {/* Subtle warm glow background accent */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-32 bg-amber-200/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center">
            {/* Eyebrow Badge */}
            {badgeText && (
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200 text-xs sm:text-sm font-bold mb-4 shadow-2xs">
                {BadgeIcon && <BadgeIcon className="w-4 h-4 text-amber-600 shrink-0" />}
                <span>{badgeText}</span>
              </div>
            )}

            {/* Main Page Heading */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight font-heading leading-tight">
              {title}
            </h1>

            {/* Subtitle */}
            {subtitle && (
              <p className="text-base sm:text-lg text-slate-600 mt-4 leading-relaxed max-w-3xl mx-auto">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

