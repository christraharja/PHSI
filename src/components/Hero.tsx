import React from "react";
import { RumahCahayaEmblem } from "./Logos";
import prabowoImage from "../assets/images/prabowo_subianto_salute_1788148454726.jpg";
import {
  Sparkles,
  HeartHandshake,
  Home,
  ShieldCheck,
  Building,
  Award,
  ChevronRight,
  Flame,
  CheckCircle2,
  Quote,
} from "lucide-react";

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-white text-gray-900 pt-10 pb-16 lg:pt-16 lg:pb-20 border-b border-gray-200">
      {/* Background Architectural Subtle Soft Yellow/Green Gradients */}
      <div
        className="absolute top-0 left-0 w-full h-full opacity-40 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 10% 20%, #eef5f0 0%, transparent 40%), radial-gradient(circle at 90% 80%, #fef8e7 0%, transparent 40%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Tagline Pills */}
        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mb-6">
          <span className="inline-block px-3 py-1 bg-[#fef8e7] text-[#996e13] text-xs font-extrabold tracking-[0.2em] uppercase rounded border border-[#fae8b4]">
            PROYEK RUMAH CAHAYA
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#eef5f0] text-[#163024] text-xs font-bold tracking-wider uppercase rounded border border-emerald-900/10">
            <Flame className="w-3.5 h-3.5 text-[#b91c1c]" />
            PAHLAWAN HILANG INDONESIA
          </span>
        </div>

        {/* Main Grid: Headline & President Photo / Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column (Headline, Description, Legal Box, Stats, CTAs) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="space-y-2">
              <span className="text-xs font-black uppercase tracking-[0.25em] text-[#163024] block">
                PHSI FOUNDATION
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-[#163024]">
                PENGHARGAAN <br className="hidden sm:inline" /> BAGI{" "}
                <span className="text-[#b91c1c]">PAHLAWAN</span> <br className="hidden sm:inline" /> YANG
                TERLUPAKAN.
              </h1>
            </div>

            <p className="text-base sm:text-lg text-gray-700 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              PHSI Foundation bergerak di bidang sosial, kemanusiaan, dan pendidikan berskala internasional, berkomitmen mewujudkan penghargaan nyata melalui inisiatif donasi hunian bermartabat <strong className="text-[#163024]">Rumah Cahaya (Noor House Project)</strong> bagi pejuang dan pahlawan tanpa tanda jasa di seluruh penjuru Indonesia.
            </p>

            {/* Akta Pendirian Yellow/Amber Left Bar Box (Reflected from Website Theme) */}
            <div className="p-5 sm:p-6 bg-[#fbf9f2] border-l-4 border-[#d4af37] rounded-r-xl max-w-2xl text-left shadow-sm">
              <div className="text-xs font-bold uppercase tracking-wider text-[#996e13] mb-2 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
                <span>LEGALITAS RESMI YAYASAN</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700">
                <div>
                  <strong className="text-gray-900 block">Akta Pendirian:</strong> No. 14 tanggal 20 Juni 2024
                </div>
                <div>
                  <strong className="text-gray-900 block">Notaris:</strong> Harra Meltuani Lubis
                </div>
                <div>
                  <strong className="text-gray-900 block">Domisili Hukum:</strong> SCBD Jakarta, Indonesia
                </div>
                <div>
                  <strong className="text-gray-900 block">Maksud & Tujuan:</strong> Sosial, Kemanusiaan & Pendidikan
                </div>
              </div>
            </div>

            {/* 3 Core Hero Metrics */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8 sm:gap-12 pt-1">
              <div className="flex flex-col text-left">
                <span className="text-4xl font-black text-[#163024] tracking-tight">30</span>
                <span className="text-[10px] uppercase tracking-widest text-gray-600 font-bold mt-0.5">
                  Rumah Batch Pertama
                </span>
              </div>
              <div className="flex flex-col text-left">
                <span className="text-4xl font-black text-[#b91c1c] tracking-tight">9M</span>
                <span className="text-[10px] uppercase tracking-widest text-gray-600 font-bold mt-0.5">
                  Total Donasi (IDR)
                </span>
              </div>
              <div className="flex flex-col text-left">
                <span className="text-4xl font-black text-[#d4af37] tracking-tight">300jt</span>
                <span className="text-[10px] uppercase tracking-widest text-gray-600 font-bold mt-0.5">
                  Per Unit Hunian
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href="#form-nominasi"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#163024] hover:bg-[#0f2319] text-white font-bold uppercase tracking-widest text-xs px-6 py-3.5 rounded-md shadow-sm transition-all transform hover:-translate-y-0.5"
              >
                <HeartHandshake className="w-4 h-4 text-[#d4af37]" />
                <span>Nominasikan Pahlawan</span>
                <ChevronRight className="w-4 h-4" />
              </a>

              <a
                href="#rumah-cahaya"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#fef8e7] hover:bg-[#fbf1d3] text-[#163024] font-bold uppercase tracking-widest text-xs px-5 py-3.5 rounded-md border border-[#fae8b4] transition-all"
              >
                <Home className="w-4 h-4 text-[#d4af37]" />
                <span>Pelajari Rumah Cahaya</span>
              </a>
            </div>

            {/* Micro verification pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-4 pt-1 text-[11px] text-gray-600">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#163024]" />
                Akta No. 14 tgl 20 Juni 2024
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#163024]" />
                Notaris Harra Meltuani Lubis
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#163024]" />
                Treasury Tower SCBD Jakarta
              </span>
            </div>
          </div>

          {/* Right Column: President Prabowo Portrait & 3 Million Houses Quote */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-[#fbf9f2] p-5 sm:p-6 border border-gray-200 shadow-xl overflow-hidden">
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#163024]" />

              {/* Photo of President Prabowo Subianto */}
              <div className="relative rounded-xl overflow-hidden shadow-md mb-4 bg-gray-100 aspect-[4/3]">
                <img
                  src={prabowoImage}
                  alt="Presiden Prabowo Subianto Memberikan Penghormatan"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-3 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#d4af37] block">
                    Presiden Republik Indonesia
                  </span>
                  <span className="text-sm font-extrabold tracking-wide">
                    Jenderal TNI (Purn.) H. Prabowo Subianto
                  </span>
                </div>
              </div>

              {/* Presidential Quote Box */}
              <div className="bg-white rounded-xl p-4 border border-gray-200/80 shadow-sm space-y-2 text-left">
                <div className="flex items-start gap-2">
                  <Quote className="w-5 h-5 text-[#d4af37] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm font-serif italic text-gray-800 leading-relaxed">
                    “Saudara-saudara, kita akan membangun 3 juta rumah bagi mereka yang tidak memiliki tempat tinggal. Satu juta di pedesaan, satu juta di pesisir, dan satu juta di perkotaan.”
                  </p>
                </div>
                <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[11px]">
                  <span className="font-extrabold uppercase tracking-wider text-[#163024]">
                    — PRABOWO SUBIANTO
                  </span>
                  <span className="text-[10px] font-semibold text-[#996e13] bg-[#fef8e7] px-2 py-0.5 rounded border border-[#fae8b4]">
                    Sinergi 3 Juta Rumah
                  </span>
                </div>
              </div>

              {/* Batch 1 Milestone Summary */}
              <div className="mt-4 pt-3 border-t border-gray-200/70 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#163024]" />
                  <span className="font-bold text-[#163024]">Batch I: 30 Unit Rumah Cahaya</span>
                </div>
                <span className="font-extrabold text-[#b91c1c]">IDR 9 Miliar</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

