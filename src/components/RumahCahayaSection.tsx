import React from "react";
import { RumahCahayaEmblem } from "./Logos";
import {
  Home,
  CheckCircle,
  ShieldAlert,
  Coins,
  MapPin,
  Trees,
  Sun,
  Layers,
  Heart,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export const RumahCahayaSection: React.FC = () => {
  return (
    <section id="rumah-cahaya" className="py-16 lg:py-24 bg-white border-b border-gray-200 text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#fef8e7] text-[#996e13] text-xs font-bold tracking-[0.2em] uppercase mb-3 border border-[#fae8b4]">
            <Sun className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>PROGRAM UNGGULAN NASIONAL</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#163024] tracking-tight">
            Rumah Cahaya (Noor House Project)
          </h2>
          <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
            Sebuah wujud nyata pengentasan kemiskinan dan pemuliaan martabat para pejuang bangsa dengan menghadirkan hunian permanen yang sehat, aman, dan penuh berkah.
          </p>
        </div>

        {/* Highlight Banner: 30 Houses / IDR 9 Miliar Verified Allocation */}
        <div className="rounded-2xl bg-[#fbf9f2] text-gray-900 p-6 sm:p-10 shadow-md border border-gray-200 mb-12 relative overflow-hidden">
          {/* Top Accent Line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-[#163024]" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#163024] text-white text-[10px] font-bold tracking-wider uppercase">
                <span>DONASI TAHAP I (BATCH 1)</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-ping" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#163024] tracking-tight">
                30 Rumah Cahaya Senilai Rp 9.000.000.000 (IDR 9 Miliar)
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                Yayasan PHSI mendonasikan batch perdana 30 unit Rumah Cahaya dengan estimasi nilai <strong>Rp 300 Juta per unit</strong>. Program ini didedikasikan langsung kepada 30 Pahlawan Rakyat Indonesia (Indonesian Unrecognised Heroes) yang telah berjuang tanpa pamrih bagi masyarakat.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-2 text-xs text-gray-700 bg-white p-3 rounded-lg border border-gray-200 shadow-sm">
                  <CheckCircle className="w-4 h-4 text-[#163024] shrink-0" />
                  <span><strong className="text-gray-900">Rp 300 Juta / Rumah:</strong> Konstruksi kokoh, layak huni, dan sanitasi bersih</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-700 bg-white p-3 rounded-lg border border-gray-200 shadow-sm">
                  <CheckCircle className="w-4 h-4 text-[#163024] shrink-0" />
                  <span><strong className="text-gray-900">100% Hak Milik:</strong> Dihibahkan secara penuh tanpa beban biaya bagi pahlawan</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white rounded-xl p-6 border border-gray-200 shadow-sm text-center flex flex-col items-center justify-center">
              <RumahCahayaEmblem size="sm" darkBackground={false} className="mb-3" />
              <div className="text-3xl font-black text-[#163024] tracking-tight">IDR 9 MILIAR</div>
              <div className="text-xs text-[#996e13] font-bold uppercase tracking-wider mt-1">Komitmen Donasi Batch Pertama</div>
              <a
                href="#form-nominasi"
                className="mt-4 inline-flex items-center gap-1.5 bg-[#163024] hover:bg-[#0f2319] text-white font-bold uppercase tracking-wider text-xs px-5 py-2.5 rounded-md shadow-sm transition-colors"
              >
                <span>Usulkan Calon Penerima</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#d4af37]" />
              </a>
            </div>
          </div>
        </div>

        {/* 3 Pillars of President Prabowo's 3 Million Houses Alignment */}
        <div className="mb-14">
          <div className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-[#163024] tracking-tight">
              Sinergi dengan Program 3 Juta Rumah Nasional
            </h3>
            <p className="text-sm text-gray-600 max-w-2xl mx-auto mt-1">
              Rumah Cahaya dirancang selaras dengan visi pemerataan hunian Presiden Republik Indonesia:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#fbf9f2] hover:bg-[#f8f5ea] rounded-xl p-6 border border-gray-200 shadow-sm transition-all">
              <div className="w-12 h-12 rounded-xl bg-white border border-gray-200 text-[#163024] flex items-center justify-center font-bold text-lg mb-4 shadow-sm">
                <Trees className="w-6 h-6" />
              </div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#996e13] mb-1">
                Wilayah Pedesaan
              </div>
              <h4 className="text-lg font-bold text-[#163024] mb-2">1 Juta Rumah di Pedesaan</h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                Menjangkau pelosok desa, guru honorer perintis, petani teladan, dan relawan kemanusiaan yang menjaga ketahanan pangan dan kearifan lokal.
              </p>
            </div>

            <div className="bg-[#fbf9f2] hover:bg-[#f8f5ea] rounded-xl p-6 border border-gray-200 shadow-sm transition-all">
              <div className="w-12 h-12 rounded-xl bg-white border border-gray-200 text-[#b91c1c] flex items-center justify-center font-bold text-lg mb-4 shadow-sm">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#b91c1c] mb-1">
                Wilayah Pesisir & Pulau
              </div>
              <h4 className="text-lg font-bold text-[#163024] mb-2">1 Juta Rumah di Pesisir</h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                Membantu nelayan pejuang bahari, penjaga ekosistem pesisir, dan masyarakat pesisir kepulauan yang rentan abrasi dan bencana alam.
              </p>
            </div>

            <div className="bg-[#fbf9f2] hover:bg-[#f8f5ea] rounded-xl p-6 border border-gray-200 shadow-sm transition-all">
              <div className="w-12 h-12 rounded-xl bg-white border border-gray-200 text-[#163024] flex items-center justify-center font-bold text-lg mb-4 shadow-sm">
                <Home className="w-6 h-6" />
              </div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#996e13] mb-1">
                Wilayah Perkotaan
              </div>
              <h4 className="text-lg font-bold text-[#163024] mb-2">1 Juta Rumah di Perkotaan</h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                Menyasar pejuang sosial perkotaan, pekerja lingkungan kebersihan, relawan panti difabel, dan keluarga veteran yang hidup di hunian tidak layak.
              </p>
            </div>
          </div>
        </div>

        {/* Specifications & Dignified Living Features */}
        <div className="bg-[#fbf9f2] rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 text-[#b91c1c] flex items-center justify-center shadow-sm">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <h5 className="font-bold text-sm text-[#163024]">Konstruksi Ramah Gempa</h5>
              <p className="text-xs text-gray-600">
                Struktur berstandar SNI dengan pondasi kokoh, ventilasi silang alami, dan dinding tahan cuaca ekstrem.
              </p>
            </div>

            <div className="space-y-2">
              <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 text-[#163024] flex items-center justify-center shadow-sm">
                <Sun className="w-4 h-4" />
              </div>
              <h5 className="font-bold text-sm text-[#163024]">Sanitasi & Air Bersih</h5>
              <p className="text-xs text-gray-600">
                Fasilitas mandi cuci kakus (MCK) higienis, sistem resapan air mandiri, dan instalasi listrik mandiri.
              </p>
            </div>

            <div className="space-y-2">
              <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 text-[#996e13] flex items-center justify-center shadow-sm">
                <Heart className="w-4 h-4" />
              </div>
              <h5 className="font-bold text-sm text-[#163024]">Sertifikasi Hak Milik</h5>
              <p className="text-xs text-gray-600">
                Legalitas kepemilikan tanah dan bangunan diserahkan penuh secara transparan kepada pahlawan penerima manfaat.
              </p>
            </div>

            <div className="space-y-2">
              <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 text-[#163024] flex items-center justify-center shadow-sm">
                <Layers className="w-4 h-4" />
              </div>
              <h5 className="font-bold text-sm text-[#163024]">Pendampingan Sosial</h5>
              <p className="text-xs text-gray-600">
                Didukung program pendampingan ekonomi keluarga dan akses pendidikan beasiswa dari PHSI Foundation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
