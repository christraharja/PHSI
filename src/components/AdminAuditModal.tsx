import React, { useState, useEffect } from "react";
import { X, Download, ShieldCheck, Search, Filter, CheckCircle2, Clock, MapPin, Phone, Mail, User, Award } from "lucide-react";
import { NominationData } from "../types";

interface AdminAuditModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminAuditModal: React.FC<AdminAuditModalProps> = ({ isOpen, onClose }) => {
  const [submissions, setSubmissions] = useState<NominationData[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      loadData();
    }
  }, [isOpen]);

  const loadData = async () => {
    setLoading(true);
    try {
      // 1. Try fetching from server
      const res = await fetch("/api/nominations");
      if (res.ok) {
        const data = await res.json();
        if (data.nominations) {
          // Merge with local storage if any
          const localSaved: NominationData[] = JSON.parse(localStorage.getItem("phsi_my_nominations") || "[]");
          const combined = [...data.nominations];
          for (const local of localSaved) {
            if (!combined.some((c) => c.referenceCode === local.referenceCode)) {
              combined.unshift(local);
            }
          }
          setSubmissions(combined);
          setLoading(false);
          return;
        }
      }
    } catch (e) {
      console.warn("Failed to load server data in modal:", e);
    }

    // Fallback to local storage
    try {
      const localSaved = JSON.parse(localStorage.getItem("phsi_my_nominations") || "[]");
      setSubmissions(localSaved);
    } catch (e) {}
    setLoading(false);
  };

  if (!isOpen) return null;

  const filtered = submissions.filter((item) => {
    const matchesSearch =
      (item.heroName || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.heroCity || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.referenceCode || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.submitterName || "").toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "ALL" || (item.heroCategory || "").includes(selectedCategory);

    return matchesSearch && matchesCategory;
  });

  const exportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(submissions, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `phsi_nominasi_export_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const exportCSV = () => {
    const headers = ["ReferenceCode", "HeroName", "HeroCategory", "HeroCity", "HeroStory", "SubmitterName", "SubmitterCity", "Date"];
    const rows = submissions.map((s) => [
      `"${s.referenceCode || ""}"`,
      `"${(s.heroName || "").replace(/"/g, '""')}"`,
      `"${(s.heroCategory || "").replace(/"/g, '""')}"`,
      `"${(s.heroCity || "").replace(/"/g, '""')}"`,
      `"${(s.heroStory || "").replace(/"/g, '""')}"`,
      `"${(s.submitterName || "").replace(/"/g, '""')}"`,
      `"${(s.submitterCity || "").replace(/"/g, '""')}"`,
      `"${s.createdAt || ""}"`,
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `phsi_nominations_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#111111] text-white rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-white/10 overflow-hidden">
        {/* Modal Header */}
        <div className="bg-[#0a0a0a] text-white p-5 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#b91c1c] text-white flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">
                Panel Audit Data Nominasi PHSI
              </h3>
              <p className="text-xs text-[#d4af37]">
                Penyimpanan Data Aman &bull; Program Rumah Cahaya (30 Rumah / Rp 9 Miliar)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Toolbar */}
        <div className="p-4 bg-[#0d0d0d] border-b border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari pahlawan, kota, kode..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-[#161616] border border-white/10 rounded-lg text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#d4af37]"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              onClick={exportCSV}
              className="inline-flex items-center gap-1.5 bg-[#161616] hover:bg-[#202020] text-gray-300 hover:text-white border border-white/10 text-xs font-semibold px-3 py-2 rounded-lg transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Ekspor CSV</span>
            </button>
            <button
              onClick={exportJSON}
              className="inline-flex items-center gap-1.5 bg-[#b91c1c] hover:bg-[#991b1b] text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>Ekspor JSON</span>
            </button>
          </div>
        </div>

        {/* List Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {loading ? (
            <div className="text-center py-12 text-sm text-gray-400">Memuat data tersimpan...</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-12 text-sm text-gray-400">
              Tidak ada data nominasi yang sesuai filter.
            </div>
          ) : (
            filtered.map((item, idx) => (
              <div
                key={item.id || idx}
                className="bg-[#161616] rounded-xl p-4 border border-white/10 shadow-sm space-y-2.5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#d4af37] bg-white/5 px-2 py-0.5 rounded border border-white/10">
                      {item.referenceCode || `PHSI-2026-000${idx + 1}`}
                    </span>
                    <h4 className="font-bold text-white text-sm">{item.heroName}</h4>
                  </div>
                  <span className="text-[11px] font-semibold bg-[#b91c1c]/20 text-[#d4af37] border border-white/10 px-2.5 py-0.5 rounded-full self-start sm:self-auto">
                    {item.heroCategory}
                  </span>
                </div>

                <div className="text-xs text-gray-300 bg-black/40 p-3 rounded-lg border border-white/5 leading-relaxed">
                  <strong className="text-white">Kisah Pengabdian:</strong> {item.heroStory}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-gray-400 pt-2 border-t border-white/10">
                  <div>
                    <strong className="text-gray-300">Lokasi Pahlawan:</strong> {item.heroCity || "-"}
                  </div>
                  <div>
                    <strong className="text-gray-300">Pengusul:</strong> {item.submitterName || "Anonim"} ({item.submitterCity || "-"})
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#0d0d0d] border-t border-white/10 flex items-center justify-between text-xs text-gray-400">
          <span>Total <strong className="text-white">{filtered.length}</strong> Usulan Tersimpan</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg transition-colors"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
