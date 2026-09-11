import React from "react";
import { FOUNDATION_INFO } from "../data/content";
import {
  FileText,
  ShieldCheck,
  Building,
  Globe,
  MapPin,
  Calendar,
  Layers,
  Scale,
  Award,
  ExternalLink,
  CreditCard,
  Building2,
} from "lucide-react";

export const AboutLegalSection: React.FC = () => {
  return (
    <section id="tentang" className="py-16 lg:py-24 bg-[#fbf9f2] border-b border-gray-200 text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#eef5f0] text-[#163024] text-xs font-bold tracking-[0.2em] uppercase mb-3 border border-emerald-900/10">
            <ShieldCheck className="w-3.5 h-3.5 text-[#163024]" />
            <span>TRANSPARANSI & LEGALITAS HUKUM</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#163024] tracking-tight">
            Legalitas Yayasan PHSI & Domisili Resmi
          </h2>
          <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
            Yayasan didirikan secara sah di hadapan Notaris dan terdaftar pada Kementerian Hukum dan HAM Republik Indonesia dengan komitmen tata kelola sosial yang berintegritas dan transparan.
          </p>
        </div>

        {/* 2-Column Legal Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          {/* Left Column: Legal Specs Card */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#eef5f0] text-[#163024] flex items-center justify-center font-bold">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#163024]">Dokumen Akta Pendirian</h3>
                  <p className="text-xs text-gray-500">Kemenkumham RI Status Terverifikasi</p>
                </div>
              </div>
              <span className="px-3 py-1 bg-[#fef8e7] text-[#996e13] font-bold text-[10px] uppercase tracking-wider rounded border border-[#fae8b4]">
                Sah & Berlaku
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-[#fbf9f2] border border-gray-200/80">
                <span className="text-gray-500 uppercase tracking-wider text-[10px] font-bold block mb-1">
                  Nama Resmi Yayasan
                </span>
                <span className="font-extrabold text-[#163024] text-sm">
                  {FOUNDATION_INFO.name} ({FOUNDATION_INFO.subName})
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#fbf9f2] border border-gray-200/80">
                <span className="text-gray-500 uppercase tracking-wider text-[10px] font-bold block mb-1">
                  Nomor & Tanggal Akta
                </span>
                <span className="font-bold text-gray-900 text-sm">
                  {FOUNDATION_INFO.deedNumber} tanggal {FOUNDATION_INFO.deedDate}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#fbf9f2] border border-gray-200/80">
                <span className="text-gray-500 uppercase tracking-wider text-[10px] font-bold block mb-1">
                  Pejabat Pembuat Akta (Notaris)
                </span>
                <span className="font-bold text-gray-900 text-sm">
                  {FOUNDATION_INFO.notary}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#fbf9f2] border border-gray-200/80">
                <span className="text-gray-500 uppercase tracking-wider text-[10px] font-bold block mb-1">
                  Kategori Yayasan
                </span>
                <span className="font-bold text-[#163024] text-sm">
                  {FOUNDATION_INFO.aims}
                </span>
              </div>
            </div>

            {/* Registered Purpose statement */}
            <div className="p-4 rounded-xl bg-[#eef5f0] border border-emerald-900/10">
              <div className="flex items-start gap-2.5">
                <Scale className="w-4 h-4 text-[#163024] shrink-0 mt-0.5" />
                <p className="text-xs text-gray-700 leading-relaxed">
                  <strong className="text-[#163024]">Maksud & Tujuan Resmi:</strong> Yayasan PHSI didirikan dengan maksud dan tujuan di bidang Sosial, Kemanusiaan, dan Pendidikan untuk memajukan harkat hidup para pejuang kemanusiaan serta masyarakat prasejahtera di Indonesia.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Head Office & Official Contact */}
          <div className="lg:col-span-5 space-y-6">
            {/* Registered Address */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-gray-200 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#fef8e7] text-[#996e13] flex items-center justify-center font-bold">
                  <Building className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#163024]">Kantor Pusat Operasional</h3>
                  <p className="text-xs text-gray-500">Jakarta Selatan, Indonesia</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#fbf9f2] border border-gray-200/80 text-xs text-gray-700 space-y-2">
                <div className="font-bold text-gray-900">{FOUNDATION_INFO.location}</div>
                <div className="text-gray-600 leading-relaxed">{FOUNDATION_INFO.address}</div>
              </div>
            </div>

            {/* Official Contact & Verification */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-gray-200 shadow-sm space-y-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#163024]" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#163024]">
                  Sekretariat & Komunikasi Resmi
                </h4>
              </div>

              <div className="space-y-2.5 text-xs text-gray-700">
                <div className="flex items-center justify-between p-3 rounded-lg bg-[#eef5f0] border border-emerald-900/10">
                  <span className="font-semibold text-[#163024]">Portal Resmi</span>
                  <span className="font-mono font-bold text-[#163024]">phsifoundation.org</span>
                </div>

                <div className="p-3 rounded-lg bg-gray-50 border border-gray-200 space-y-1.5">
                  <div className="text-[11px] text-gray-500 font-semibold uppercase">Email Korespondensi:</div>
                  <a
                    href="mailto:support@phsifoundation.org"
                    className="font-mono text-gray-900 font-medium hover:text-[#163024] block"
                  >
                    support@phsifoundation.org
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
