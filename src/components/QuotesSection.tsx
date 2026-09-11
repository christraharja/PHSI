import React from "react";
import { VIDEO_QUOTES } from "../data/content";
import { Quote, Sparkles, ShieldCheck } from "lucide-react";

export const QuotesSection: React.FC = () => {
  return (
    <section id="kutipan" className="py-16 lg:py-24 bg-white border-b border-gray-200 text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#fef8e7] text-[#996e13] text-xs font-bold tracking-[0.2em] uppercase mb-3 border border-[#fae8b4]">
            <Quote className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>KUTIPAN INSPIRATIF & PANDANGAN TOKOH</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#163024] tracking-tight">
            Pilar Pemikiran Menuju Indonesia Emas 2045
          </h2>
          <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
            Menghayati dedikasi pengorbanan para pahlawan bangsa sebagai fondasi moral pembangunan peradaban Indonesia yang adil dan makmur.
          </p>
        </div>

        {/* Leadership Quotes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {VIDEO_QUOTES.map((item) => (
            <div
              key={item.id}
              className="bg-[#fbf9f2] hover:bg-[#f8f5ea] rounded-2xl p-6 border border-gray-200 shadow-sm flex flex-col justify-between transition-all duration-200 relative group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-white border border-gray-200 text-[#d4af37] flex items-center justify-center shadow-sm">
                    <Quote className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-bold tracking-widest text-[#996e13] uppercase bg-[#fef8e7] px-2 py-0.5 rounded border border-[#fae8b4]">
                    {item.tag}
                  </span>
                </div>

                <blockquote className="text-xs sm:text-sm italic text-gray-800 leading-relaxed font-serif pt-1">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className="pt-4 mt-5 border-t border-gray-200/80">
                <div className="text-xs sm:text-sm font-extrabold text-[#163024] uppercase tracking-wide">
                  {item.author}
                </div>
                <div className="text-[11px] text-gray-600 font-medium mt-0.5 line-clamp-2">
                  {item.title}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
