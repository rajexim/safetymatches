import React, { useState } from 'react';
import { Play, Video, ArrowRight, ExternalLink } from 'lucide-react';

const YOUTUBE_VIDEOS = [
  {
    id: '0V-VnHGNojU',
    url: 'https://youtu.be/0V-VnHGNojU',
    title: 'Safety Matches Manufacturing & Quality Testing',
    category: 'Quality Testing',
    description: 'Instant flame ignition, zero afterglow safety, and moisture-proof match performance.',
    thumbnail: 'https://img.youtube.com/vi/0V-VnHGNojU/hqdefault.jpg'
  },
  {
    id: '4IgDjNgUJvg',
    url: 'https://youtu.be/4IgDjNgUJvg?si=yDmkZdLRKYFm7Hhw',
    title: 'Match Box Filling & FCL Container Stuffing',
    category: 'Export Stuffing',
    description: 'Direct 20FT & 40FT container stuffing and cargo inspection at Sivakasi plant.',
    thumbnail: 'https://img.youtube.com/vi/4IgDjNgUJvg/hqdefault.jpg'
  },
  {
    id: '2unZ_3dE258',
    url: 'https://youtu.be/2unZ_3dE258?si=Lh48z5H4bzlFmE45',
    title: 'Automated Safety Matches Production Line',
    category: 'Factory Line',
    description: 'High-speed automated safety matches production and precision chemical dipping.',
    thumbnail: 'https://img.youtube.com/vi/2unZ_3dE258/hqdefault.jpg'
  },
  {
    id: 'uREEXnp7ofo',
    url: 'https://youtu.be/uREEXnp7ofo?si=MZb0VsnLegyUHOOO',
    title: 'Printing & Screening for Match Boxes',
    category: 'OEM Printing',
    description: 'Outer box offset printing, inner tray friction screening, and private labels.',
    thumbnail: 'https://img.youtube.com/vi/uREEXnp7ofo/hqdefault.jpg'
  }
];

export default function HomeVideosSection({ onOpenRfq }) {
  const [playingVideoId, setPlayingVideoId] = useState(null);

  const handlePlay = (id) => {
    setPlayingVideoId(id);
  };

  return (
    <section id="our-videos" className="py-10 sm:py-14 bg-white relative border-t border-slate-200">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 text-xs font-bold mb-2.5 shadow-2xs">
            <Video className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>Factory Tour & Video Showcase</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight font-heading">
            Our <span className="flame-gradient-text">Videos</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed max-w-xl mx-auto">
            Watch our automated safety match manufacturing lines, precision chemical dipping, private label printing, and FCL container loading in Sivakasi.
          </p>
        </div>

        {/* Compact 4-Column Video Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 xl:gap-6">
          {YOUTUBE_VIDEOS.map((video, index) => {
            const isPlaying = playingVideoId === video.id;

            return (
              <div
                key={video.id}
                className="glass-card rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-xs hover:shadow-lg hover:border-yellow-400 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Thumbnail / iFrame Container */}
                  <div className="relative aspect-16/9 bg-slate-950 overflow-hidden border-b border-slate-200">
                    {isPlaying ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0`}
                        title={video.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        className="w-full h-full border-0"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => handlePlay(video.id)}
                        className="relative w-full h-full block cursor-pointer group/thumb text-left focus:outline-none"
                        aria-label={`Play ${video.title}`}
                      >
                        <img
                          src={video.thumbnail}
                          alt={video.title}
                          loading={index < 2 ? 'eager' : 'lazy'}
                          className="w-full h-full object-cover group-hover/thumb:scale-105 transition-transform duration-500 ease-out"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent group-hover/thumb:from-slate-950/90 transition-colors" />

                        {/* Top Badges */}
                        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                          <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-yellow-400 text-slate-950 shadow-xs">
                            #{index + 1}
                          </span>
                        </div>

                        {/* Scaled Compact YouTube Red Play Button in Center */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-10 h-7 sm:w-11 sm:h-7.5 rounded-lg bg-[#FF0000] hover:bg-red-700 group-hover/thumb:scale-110 transition-all duration-300 flex items-center justify-center shadow-lg shadow-black/40">
                            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white text-white translate-x-0.5" viewBox="0 0 24 24">
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </div>
                        </div>

                        {/* Bottom Overlay Buttons */}
                        <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[10px] text-white/90">
                          <span className="font-semibold flex items-center gap-1 bg-black/70 backdrop-blur-xs px-2 py-0.5 rounded text-[9px]">
                            <Play className="w-2 h-2 fill-red-500 text-red-500" />
                            Play
                          </span>
                          <span className="inline-flex items-center gap-1 bg-[#FF0000] text-white font-bold px-1.5 py-0.5 rounded text-[9px] shadow-xs">
                            <svg className="w-2 h-2 fill-white" viewBox="0 0 24 24">
                              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                            </svg>
                            <span>YouTube</span>
                          </span>
                        </div>
                      </button>
                    )}
                  </div>

                  {/* Compact Video Meta Info */}
                  <div className="p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-yellow-100 text-yellow-900 border border-yellow-300 inline-block">
                        {video.category}
                      </span>
                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-red-600 hover:text-red-700 transition-colors"
                        title="Watch on YouTube"
                      >
                        <svg className="w-3.5 h-3.5 fill-red-600 shrink-0" viewBox="0 0 24 24">
                          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                        </svg>
                        <span>YouTube</span>
                        <ExternalLink className="w-3 h-3 text-slate-400" />
                      </a>
                    </div>
                    
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-yellow-700 transition-colors mb-1.5 leading-snug line-clamp-2 min-h-[2.5rem]">
                      {video.title}
                    </h3>
                    <p className="text-slate-600 text-xs leading-relaxed line-clamp-2">
                      {video.description}
                    </p>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="p-4 sm:p-5 pt-0 flex items-center gap-2">
                  {!isPlaying ? (
                    <button
                      type="button"
                      onClick={() => handlePlay(video.id)}
                      className="flex-1 flex items-center justify-center gap-1.5 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-bold py-2 px-2.5 rounded-xl text-xs transition-all shadow-2xs cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-slate-950" />
                      <span>Play</span>
                    </button>
                  ) : (
                    <div className="flex-1 flex items-center justify-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold py-2 px-2.5 rounded-xl text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Playing</span>
                    </div>
                  )}

                  {/* Dedicated YouTube Button */}
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 bg-[#FF0000] hover:bg-red-700 text-white font-bold py-2 px-2.5 rounded-xl text-xs transition-colors shadow-2xs cursor-pointer whitespace-nowrap"
                    title="Watch on YouTube"
                  >
                    <svg className="w-3.5 h-3.5 fill-white shrink-0" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                    <span>YouTube</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onOpenRfq && onOpenRfq(`Inquiry regarding ${video.title}`)}
                    className="flex-1 flex items-center justify-center gap-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-2 px-2 rounded-xl text-xs transition-colors shadow-2xs cursor-pointer whitespace-nowrap"
                  >
                    <span>Inquire</span>
                    <ArrowRight className="w-3.5 h-3.5 text-yellow-400" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
