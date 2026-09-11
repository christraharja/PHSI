import React, { useEffect, useState } from "react";
import { Award, MapPin, CheckCircle, Clock, Shield, Sparkles, HeartHandshake } from "lucide-react";

interface PublicNomination {
  id: string;
  referenceCode: string;
  heroName: string;
  heroCategory: string;
  heroCity: string;
  heroStory: string;
  submitterCity: string;
  createdAt: string;
  status: string;
}

export const RecentNominations: React.FC<{ refreshTrigger?: number }> = ({ refreshTrigger }) => {
  const [nominations, setNominations] = useState<PublicNomination[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNominations = async () => {
    try {
      const res = await fetch("/api/nominations");
      if (res.ok) {
        const data = await res.json();
        if (data.nominations) {
          setNominations(data.nominations);
        }
      }
    } catch (e) {
      console.warn("Failed to load nominations:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNominations();
  }, [refreshTrigger]);

  return (
    <section id="nominasi-terbaru" className="py-16 lg:py-20 bg-white border-b border-gray-200 text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#fef8e7] text-[#996e13] text-xs font-bold tracking-[0.2em] uppercase mb-2 border border-[#fae8b4]">
              <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>TRANSPARANSI USULAN NUSANTARA</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#163024] tracking-tight">
              Kisah Pengabdian Pahlawan yang Terkumpul
            </h2>
            <p className="mt-1 text-sm sm:text-base text-gray-600">
              Kumpulan usulan pahlawan tanpa tanda jasa dari berbagai pelosok Indonesia yang sedang dalam proses kurasi Yayasan PHSI.
            </p>
          </div>

          <a
            href="#form-nominasi"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white bg-[#163024] hover:bg-[#0f2319] px-5 py-2.5 rounded-md shadow-sm transition-colors self-start md:self-auto"
          >
            <HeartHandshake className="w-4 h-4 text-[#d4af37]" />
            <span>Tambah Usulan Anda</span>
          </a>
        </div>

        {/* Nominations Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-[#fbf9f2] rounded-xl p-6 border border-gray-200 animate-pulse space-y-4">
                <div className="h-4 bg-gray-200 rounded w-1/3" />
                <div className="h-6 bg-gray-200 rounded w-3/4" />
                <div className="h-16 bg-gray-100 rounded" />
              </div>
            ))}
          </div>
        ) : nominations.length === 0 ? (
          <div className="text-center py-12 bg-[#fbf9f2] rounded-xl border border-gray-200">
            <p className="text-sm text-gray-600">Belum ada usulan baru. Jadilah yang pertama menominasikan pahlawan di sekitar Anda!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {nominations.slice(0, 6).map((item) => (
              <div
                key={item.id}
                className="bg-[#fbf9f2] hover:bg-[#f8f5ea] rounded-xl p-6 border border-gray-200 shadow-sm hover:border-gray-300 transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono font-bold text-[#996e13] bg-[#fef8e7] px-2 py-0.5 rounded border border-[#fae8b4]">
                      {item.referenceCode}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 border ${
                        item.status === "verified"
                          ? "bg-[#eef5f0] text-[#163024] border-emerald-900/20"
                          : "bg-gray-100 text-gray-700 border-gray-200"
                      }`}
                    >
                      {item.status === "verified" ? (
                        <>
                          <CheckCircle className="w-3 h-3 text-[#163024]" />
                          <span>Terverifikasi</span>
                        </>
                      ) : (
                        <>
                          <Clock className="w-3 h-3 text-gray-500" />
                          <span>Tahap Kurasi</span>
                        </>
                      )}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-extrabold text-[#163024] tracking-tight">
                      {item.heroName}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-[#996e13] font-bold mt-0.5">
                      <Award className="w-3.5 h-3.5 text-[#d4af37]" />
                      <span>{item.heroCategory}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-gray-600">
                    <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    <span className="line-clamp-1">{item.heroCity}</span>
                  </div>

                  <p className="text-xs text-gray-700 line-clamp-3 leading-relaxed pt-1 italic font-serif">
                    &ldquo;{item.heroStory}&rdquo;
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-gray-200 flex items-center justify-between text-[11px] text-gray-500">
                  <span>Diusulkan dari {item.submitterCity || "Indonesia"}</span>
                  <span>{new Date(item.createdAt).toLocaleDateString("id-ID", { month: "short", day: "numeric" })}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
