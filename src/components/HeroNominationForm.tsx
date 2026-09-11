import React, { useState } from "react";
import { HERO_CATEGORIES } from "../data/content";
import { supabase } from "../lib/supabase";
import {
  HeartHandshake,
  Send,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  User,
  Mail,
  Phone,
  MapPin,
  Award,
  FileText,
  Link2,
  Sparkles,
  Download,
  Share2,
} from "lucide-react";
import { NominationData } from "../types";

interface HeroNominationFormProps {
  onSuccess?: () => void;
}

export const HeroNominationForm: React.FC<HeroNominationFormProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState<NominationData>({
    submitterName: "",
    submitterEmail: "",
    submitterPhone: "",
    submitterCity: "",
    heroName: "",
    heroCategory: HERO_CATEGORIES[0].label,
    heroCity: "",
    heroStory: "",
    supportingLinks: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState<{
    referenceCode: string;
    timestamp: string;
    heroName: string;
  } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Validation
    if (!formData.submitterName.trim()) {
      setErrorMessage("Mohon masukkan Nama Lengkap Pengusul.");
      return;
    }
    if (!formData.submitterEmail.trim() || !formData.submitterEmail.includes("@")) {
      setErrorMessage("Mohon masukkan Alamat Email yang valid.");
      return;
    }
    if (!formData.submitterPhone.trim() || formData.submitterPhone.length < 8) {
      setErrorMessage("Mohon masukkan Nomor Telepon / WhatsApp yang valid.");
      return;
    }
    if (!formData.submitterCity.trim()) {
      setErrorMessage("Mohon masukkan Kota Domisili Pengusul.");
      return;
    }
    if (!formData.heroName.trim()) {
      setErrorMessage("Mohon masukkan Nama Pahlawan yang dinominasikan.");
      return;
    }
    if (!formData.heroCity.trim()) {
      setErrorMessage("Mohon masukkan Daerah/Desa tempat Pahlawan mengabdi.");
      return;
    }
    if (!formData.heroStory.trim() || formData.heroStory.trim().length < 30) {
      setErrorMessage("Mohon ceritakan kisah pengabdian minimal 30 karakter agar dapat ditinjau dengan baik.");
      return;
    }

    setIsSubmitting(true);

    try {
      // 1. Try sending to local API proxy
      const response = await fetch("/api/nominate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const result = await response.json();
        setSubmittedResult({
          referenceCode: result.data?.referenceCode || `PHSI-${Math.floor(100000 + Math.random() * 900000)}`,
          timestamp: result.data?.createdAt || new Date().toISOString(),
          heroName: formData.heroName,
        });

        // Also save to local storage for instant offline viewing
        try {
          const localSaved = JSON.parse(localStorage.getItem("phsi_my_nominations") || "[]");
          localSaved.unshift({
            ...formData,
            referenceCode: result.data?.referenceCode || `PHSI-${Math.floor(100000 + Math.random() * 900000)}`,
            createdAt: result.data?.createdAt || new Date().toISOString(),
            status: "submitted",
          });
          localStorage.setItem("phsi_my_nominations", JSON.stringify(localSaved));
        } catch (e) {}

        if (onSuccess) {
          onSuccess();
        }
        return;
      }
      throw new Error("Proxy error");
    } catch (err) {
      console.warn("API proxy submission fallback to direct Supabase client / local save", err);

      // Direct fallback to Supabase client
      const fallbackCode = `PHSI-${Math.floor(100000 + Math.random() * 900000)}`;
      const fallbackTime = new Date().toISOString();

      try {
        await supabase.from("nominations").insert([
          {
            reference_code: fallbackCode,
            submitter_name: formData.submitterName.trim(),
            submitter_email: formData.submitterEmail.trim(),
            submitter_phone: formData.submitterPhone.trim(),
            submitter_city: formData.submitterCity.trim(),
            hero_name: formData.heroName.trim(),
            hero_category: formData.heroCategory.trim(),
            hero_city: (formData.heroCity || formData.submitterCity).trim(),
            hero_story: formData.heroStory.trim(),
            supporting_links: formData.supportingLinks?.trim() || "",
            status: "pending",
          },
        ]);
      } catch (dbErr) {
        console.warn("Direct Supabase fallback insert warning:", dbErr);
      }

      try {
        const localSaved = JSON.parse(localStorage.getItem("phsi_my_nominations") || "[]");
        localSaved.unshift({
          ...formData,
          referenceCode: fallbackCode,
          createdAt: fallbackTime,
          status: "submitted",
        });
        localStorage.setItem("phsi_my_nominations", JSON.stringify(localSaved));
      } catch (e) {}

      setSubmittedResult({
        referenceCode: fallbackCode,
        timestamp: fallbackTime,
        heroName: formData.heroName,
      });

      if (onSuccess) {
        onSuccess();
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedResult(null);
    setFormData({
      submitterName: "",
      submitterEmail: "",
      submitterPhone: "",
      submitterCity: "",
      heroName: "",
      heroCategory: HERO_CATEGORIES[0].label,
      heroCity: "",
      heroStory: "",
      supportingLinks: "",
    });
  };

  return (
    <section id="form-nominasi" className="py-16 lg:py-24 bg-white border-b border-gray-200 text-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#eef5f0] text-[#163024] text-xs font-bold tracking-[0.2em] uppercase mb-3 border border-emerald-900/10">
            <HeartHandshake className="w-3.5 h-3.5 text-[#163024]" />
            <span>GERAKAN PENCARIAN PAHLAWAN HILANG INDONESIA</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#163024] tracking-tight">
            Formulir Nominasi Pahlawan Tanpa Tanda Jasa
          </h2>
          <p className="mt-3 text-sm sm:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Bantu kami menemukan pahlawan tanpa tanda jasa di lingkungan Anda yang layak mendapatkan penghargaan dan hunian <strong>Rumah Cahaya (Batch 1: 30 Rumah senilai Rp 9 Miliar)</strong>.
          </p>
        </div>

        {/* Success Confirmation Card */}
        {submittedResult ? (
          <div className="bg-[#fbf9f2] text-gray-900 rounded-2xl p-8 sm:p-10 border border-gray-200 shadow-lg space-y-6 text-center animate-in fade-in zoom-in-95 duration-300">
            <div className="w-16 h-16 rounded-full bg-[#163024] text-white flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-8 h-8 text-[#d4af37]" />
            </div>

            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest text-[#996e13] font-bold">
                Pengusulan Berhasil Terkirim
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#163024]">
                Terima Kasih Atas Partisipasi Anda
              </h3>
              <p className="text-sm text-gray-700 max-w-lg mx-auto">
                Nominasi untuk <strong>{submittedResult.heroName}</strong> telah berhasil kami terima untuk proses kurasi Yayasan PHSI.
              </p>
            </div>

            {/* Reference Badge Card */}
            <div className="bg-white rounded-xl p-5 border border-gray-200 max-w-md mx-auto space-y-2 shadow-sm">
              <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Kode Registrasi Nominasi:</div>
              <div className="text-2xl font-mono font-black text-[#163024] tracking-widest">
                {submittedResult.referenceCode}
              </div>
              <div className="text-[11px] text-gray-500 font-mono">
                Waktu Kirim: {new Date(submittedResult.timestamp).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white border border-gray-200 text-xs text-gray-700 max-w-lg mx-auto leading-relaxed shadow-sm">
              <p>
                Tim Verifikasi dan Kurator PHSI Foundation bersama mitra terkait akan meninjau kelayakan berkas dan melakukan survei lapangan secara independen dan transparan.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                onClick={handleReset}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#163024] hover:bg-[#0f2319] text-white font-bold uppercase tracking-wider text-xs px-6 py-3.5 rounded-md shadow-sm transition-colors cursor-pointer"
              >
                <HeartHandshake className="w-4 h-4 text-[#d4af37]" />
                <span>Usulkan Tokoh Pahlawan Lainnya</span>
              </button>
            </div>
          </div>
        ) : (
          /* Form Card */
          <div className="bg-[#fbf9f2] rounded-2xl p-6 sm:p-10 border border-gray-200 shadow-md">
            {errorMessage && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 flex items-center gap-3 text-xs text-red-800">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Bagian 1: Data Pengusul */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
                  <User className="w-4 h-4 text-[#163024]" />
                  <h3 className="text-base font-bold text-[#163024] uppercase tracking-wider text-sm">
                    1. Identitas Pengusul / Pelapor
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      Nama Lengkap Pengusul <span className="text-[#b91c1c]">*</span>
                    </label>
                    <input
                      type="text"
                      name="submitterName"
                      value={formData.submitterName}
                      onChange={handleChange}
                      placeholder="Contoh: Budi Prasetyo"
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#163024] focus:ring-1 focus:ring-[#163024] shadow-sm"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      Alamat Email Aktif <span className="text-[#b91c1c]">*</span>
                    </label>
                    <input
                      type="email"
                      name="submitterEmail"
                      value={formData.submitterEmail}
                      onChange={handleChange}
                      placeholder="nama@email.com"
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#163024] focus:ring-1 focus:ring-[#163024] shadow-sm"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      Nomor Telepon / WhatsApp <span className="text-[#b91c1c]">*</span>
                    </label>
                    <input
                      type="tel"
                      name="submitterPhone"
                      value={formData.submitterPhone}
                      onChange={handleChange}
                      placeholder="+62 812 3456 7890"
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#163024] focus:ring-1 focus:ring-[#163024] shadow-sm"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      Kota / Domisili Asal Pengusul <span className="text-[#b91c1c]">*</span>
                    </label>
                    <input
                      type="text"
                      name="submitterCity"
                      value={formData.submitterCity}
                      onChange={handleChange}
                      placeholder="Contoh: Jakarta Selatan / Surabaya"
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#163024] focus:ring-1 focus:ring-[#163024] shadow-sm"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Bagian 2: Data Pahlawan yang Dinominasikan */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
                  <Award className="w-4 h-4 text-[#d4af37]" />
                  <h3 className="text-base font-bold text-[#163024] uppercase tracking-wider text-sm">
                    2. Data Pahlawan Hilang Indonesia (Calon Penerima Manfaat)
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      Nama Pahlawan yang Dinominasikan <span className="text-[#b91c1c]">*</span>
                    </label>
                    <input
                      type="text"
                      name="heroName"
                      value={formData.heroName}
                      onChange={handleChange}
                      placeholder="Contoh: Ibu Siti / Pak Guru Mulyono"
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#163024] focus:ring-1 focus:ring-[#163024] shadow-sm"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      Kategori Bidang Pengabdian <span className="text-[#b91c1c]">*</span>
                    </label>
                    <select
                      name="heroCategory"
                      value={formData.heroCategory}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:border-[#163024] focus:ring-1 focus:ring-[#163024] shadow-sm"
                    >
                      {HERO_CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.label} className="text-gray-900">
                          {cat.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      Kota / Desa / Daerah Tempat Pahlawan Mengabdi <span className="text-[#b91c1c]">*</span>
                    </label>
                    <input
                      type="text"
                      name="heroCity"
                      value={formData.heroCity}
                      onChange={handleChange}
                      placeholder="Contoh: Desa Karangmojo, Kab. Gunungkidul, D.I. Yogyakarta"
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#163024] focus:ring-1 focus:ring-[#163024] shadow-sm"
                      required
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      Kisah Pengabdian & Alasan Layak Menerima Rumah Cahaya <span className="text-[#b91c1c]">*</span>
                    </label>
                    <textarea
                      name="heroStory"
                      rows={4}
                      value={formData.heroStory}
                      onChange={handleChange}
                      placeholder="Ceritakan jasa, durasi pengabdian, kondisi tempat tinggal saat ini, dan dampak kebaikan yang telah diberikan untuk masyarakat..."
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#163024] focus:ring-1 focus:ring-[#163024] shadow-sm resize-y"
                      required
                    />
                    <span className="text-[11px] text-gray-500 mt-1 block font-mono">
                      Minimal 30 karakter. Jelaskan dengan jujur dan sedetail mungkin.
                    </span>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      Tautan Pendukung / Berita / Dokumentasi (Opsional)
                    </label>
                    <input
                      type="url"
                      name="supportingLinks"
                      value={formData.supportingLinks}
                      onChange={handleChange}
                      placeholder="https://drive.google.com/... atau tautan berita / video"
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#163024] focus:ring-1 focus:ring-[#163024] shadow-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button & Verification Info */}
              <div className="pt-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-gray-500 text-center sm:text-left">
                  Dengan mengirimkan formulir ini, Anda menyatakan informasi yang diberikan adalah benar dan dapat dipertanggungjawabkan.
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#163024] hover:bg-[#0f2319] text-white font-bold uppercase tracking-widest text-xs px-7 py-3.5 rounded-md shadow-sm transition-all disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Menyimpan & Mengirim...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-[#d4af37]" />
                      <span>Kirim Nominasi Pahlawan</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
};
