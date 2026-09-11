import React from "react";
import { THREE_PILLARS } from "../data/content";
import { Home, HeartHandshake, GraduationCap, CheckCircle2, ShieldCheck } from "lucide-react";
import { RumahCahayaEmblem } from "./Logos";

export const ThreePillarsSection: React.FC = () => {
  const getPillarIcon = (name: string) => {
    switch (name) {
      case "Home":
        return <Home className="w-6 h-6 text-[#163024]" />;
      case "HeartHandshake":
        return <HeartHandshake className="w-6 h-6 text-[#b91c1c]" />;
      case "GraduationCap":
        return <GraduationCap className="w-6 h-6 text-[#c49826]" />;
      default:
        return <Home className="w-6 h-6 text-[#163024]" />;
    }
  };

  return (
    <section id="pilar" className="py-16 lg:py-24 bg-[#fbf9f2] border-b border-gray-200 text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#eef5f0] text-[#163024] text-xs font-bold tracking-[0.2em] uppercase mb-3 border border-emerald-900/10">
            <ShieldCheck className="w-3.5 h-3.5 text-[#163024]" />
            <span>FOKUS UTAMA GERAKAN PHSI</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#163024] tracking-tight">
            3 Pilar Utama PHSI Foundation
          </h2>
          <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
            Tiga pilar strategis dalam mewujudkan pengentasan kemiskinan dan keadilan sosial bagi masyarakat Indonesia menyongsong Indonesia Emas 2045.
          </p>
        </div>

        {/* Layout matching Presentation Slide 3 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Hero Box */}
          <div className="lg:col-span-4 rounded-2xl bg-white text-gray-900 p-7 sm:p-8 flex flex-col justify-between border-l-4 border-[#163024] border-y border-r border-gray-200 shadow-md relative overflow-hidden">
            <div className="space-y-6">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#996e13] font-bold">
                  Inisiatif Donasi Perdana
                </span>
                <h3 className="text-3xl font-black text-[#163024] mt-1 uppercase tracking-tight">
                  DONATE A HOUSE
                </h3>
              </div>

              <div className="p-4 rounded-xl bg-[#fef8e7] border border-[#fae8b4] space-y-2">
                <p className="text-xs sm:text-sm text-gray-800 leading-relaxed">
                  Yayasan PHSI mendonasikan <strong className="text-[#163024]">Batch 1 sebanyak 30 unit rumah senilai Rp 9 Miliar (Rp 300 Juta per unit)</strong> untuk diserahkan kepada 30 Pahlawan Rakyat Indonesia (People&apos;s Heroes).
                </p>
                <div className="pt-2 border-t border-[#fae8b4] flex items-center justify-between text-xs text-[#996e13] font-bold uppercase tracking-wider">
                  <span>30 Pahlawan Terpilih</span>
                  <span>IDR 9 Miliar</span>
                </div>
              </div>

              <div className="space-y-2.5 text-xs text-gray-600">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#163024] shrink-0" />
                  <span>Mendukung penuh Visi Presiden RI</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#163024] shrink-0" />
                  <span>Program Berkelanjutan Menuju 2045</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#163024] shrink-0" />
                  <span>Transparan, Akuntabel & Tervalidasi</span>
                </div>
              </div>
            </div>

            {/* Bottom Noor House Branding */}
            <div className="pt-6 mt-6 border-t border-gray-100 flex flex-col items-center">
              <RumahCahayaEmblem size="sm" darkBackground={false} />
            </div>
          </div>

          {/* Right Column: 3 Pillar Detail Cards */}
          <div className="lg:col-span-8 space-y-5">
            {THREE_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.id}
                className="bg-white hover:bg-[#fafaf8] rounded-2xl p-6 sm:p-7 border border-gray-200 hover:border-gray-300 shadow-sm transition-all group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#eef5f0] shadow-sm border border-emerald-900/10 flex items-center justify-center shrink-0">
                      {getPillarIcon(pillar.iconName)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#163024] text-white uppercase tracking-wider">
                          Pilar 0{idx + 1}
                        </span>
                        <h4 className="text-lg sm:text-xl font-extrabold text-[#163024] tracking-tight">
                          {pillar.title}
                        </h4>
                      </div>
                      <p className="text-xs font-bold text-[#996e13] mt-0.5 uppercase tracking-wider">
                        {pillar.titleIndonesian}
                      </p>
                    </div>
                  </div>

                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest bg-gray-100 px-3 py-1 rounded border border-gray-200 self-start sm:self-auto">
                    {pillar.tagline}
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {pillar.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#163024] mt-2 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
