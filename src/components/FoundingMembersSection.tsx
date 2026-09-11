import React from "react";
import { FOUNDING_MEMBERS } from "../data/content";
import { UserCheck, Mail, Phone, MapPin, Building, ShieldCheck, Award, Users, FileCheck2 } from "lucide-react";

export const FoundingMembersSection: React.FC = () => {
  return (
    <section id="pendiri" className="py-16 lg:py-24 bg-[#fbf9f2] border-b border-gray-200 text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#eef5f0] text-[#163024] text-xs font-bold tracking-[0.2em] uppercase mb-3 border border-emerald-900/10">
            <Award className="w-3.5 h-3.5 text-[#163024]" />
            <span>DEWAN PENDIRI & PIMPINAN YAYASAN</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#163024] tracking-tight">
            Struktur Dewan Pendiri PHSI Foundation
          </h2>
          <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
            Dipimpin oleh para tokoh berintegritas dan berdedikasi tinggi dalam aksi kemanusiaan, advokasi kesejahteraan sosial, serta pembangunan masa depan Indonesia menuju Indonesia Emas 2045.
          </p>
        </div>

        {/* Official Founders Photo from Cloudinary */}
        <div className="mb-14 max-w-4xl mx-auto bg-white rounded-2xl p-4 sm:p-6 border border-gray-200 shadow-md">
          <div className="flex flex-col items-center text-center">
            <div className="relative w-full max-w-2xl overflow-hidden rounded-xl bg-white border border-gray-100 flex items-center justify-center p-2">
              <img
                src="https://res.cloudinary.com/gfklcyey/image/upload/f_auto,q_auto/foto"
                alt="Dewan Pendiri PHSI Foundation: Hashim Djojohadikusumo, Iskandar Purnomohadi, Sofia Koswara"
                className="w-full max-h-[520px] object-contain rounded-lg shadow-sm"
                referrerPolicy="no-referrer"
                loading="eager"
              />
            </div>

            <div className="mt-4 pt-3 border-t border-gray-100 w-full flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600">
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#163024] uppercase tracking-wider">Potret Resmi Dewan Pendiri</span>
                <span className="text-gray-400">&bull;</span>
                <span>Akta Pendirian No. 14 / 2024</span>
              </div>
              <div className="flex items-center gap-1.5 text-[#163024] font-semibold bg-[#eef5f0] px-3 py-1 rounded-full text-[11px] border border-emerald-900/10">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Kemenkumham RI Terdaftar</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Founding Member Profile Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FOUNDING_MEMBERS.map((member, index) => (
            <div
              key={member.name}
              className="bg-white hover:bg-[#fafaf8] rounded-2xl p-6 sm:p-7 border border-gray-200 hover:border-gray-300 shadow-sm transition-all duration-200 flex flex-col justify-between relative overflow-hidden group"
            >
              {/* Top Accent Line */}
              <div
                className={`absolute top-0 left-0 right-0 h-1.5 ${
                  index === 0
                    ? "bg-[#163024]"
                    : index === 1
                    ? "bg-[#996e13]"
                    : "bg-[#0284c7]"
                }`}
              />

              <div className="space-y-4">
                {/* Header Profile Info */}
                <div className="flex items-start gap-3 pt-2">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center font-extrabold text-base text-white shrink-0 shadow-sm ${
                      index === 0
                        ? "bg-[#163024] text-white"
                        : index === 1
                        ? "bg-[#996e13] text-white"
                        : "bg-[#0284c7] text-white"
                    }`}
                  >
                    {member.name.charAt(0)}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">
                      Struktur No. 0{index + 1}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#163024] leading-tight mt-0.5">
                      {member.name}
                    </h3>
                    <span className="text-xs font-bold text-[#996e13] block mt-1 uppercase tracking-wider">
                      {member.role}
                    </span>
                    <span className="text-[11px] text-gray-500 block font-medium">
                      {member.title}
                    </span>
                  </div>
                </div>

                <div className="p-3.5 bg-[#fbf9f2] rounded-xl border border-gray-200/80">
                  <p className="text-xs text-gray-700 leading-relaxed italic">
                    &ldquo;{member.bio}&rdquo;
                  </p>
                </div>

                {/* Contact & Office Directory */}
                <div className="space-y-2 pt-2 border-t border-gray-100 text-xs text-gray-600">
                  <div className="flex items-start gap-2">
                    <Building className="w-3.5 h-3.5 text-gray-400 mt-0.5 shrink-0" />
                    <span className="text-gray-700">Treasury Tower Lt. 16 Unit H, SCBD Lot 28, Jakarta</span>
                  </div>

                  {member.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                      <a
                        href={`tel:${member.phone.replace(/[^0-9+]/g, "")}`}
                        className="hover:text-[#163024] text-gray-700 font-medium font-mono"
                      >
                        {member.phone}
                      </a>
                    </div>
                  )}

                  {member.email && (
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                      <a
                        href={`mailto:${member.email}`}
                        className="hover:text-[#163024] text-gray-700 font-medium font-mono"
                      >
                        {member.email}
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* Verified Badge */}
              <div className="mt-6 pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
                <span className="flex items-center gap-1 text-[#163024] font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" /> Terdaftar Kemenkumham RI
                </span>
                <span className="text-gray-500 font-mono">Akta No. 14 / 2024</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
