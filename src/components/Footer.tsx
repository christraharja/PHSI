import React from "react";
import { PhsiLogo, RumahCahayaEmblem } from "./Logos";
import { FOUNDATION_INFO } from "../data/content";
import {
  Globe,
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Heart,
  Youtube,
  Instagram,
  Facebook,
  Share2,
} from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#fbf9f2] text-gray-900 border-t border-gray-200 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-gray-200">
          {/* Brand & Mission (Col 1-4) */}
          <div className="lg:col-span-4 space-y-4">
            <PhsiLogo light={false} />
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              Yayasan Pahlawan Harapan Sejahtera Indonesiaemas berkomitmen menghadirkan keadilan sosial dan penghargaan nyata melalui donasi <strong className="text-[#163024]">Rumah Cahaya (Noor House Project)</strong> untuk pahlawan tanpa tanda jasa di Indonesia.
            </p>
            <div className="p-3.5 bg-white rounded-xl border border-gray-200 text-xs text-gray-700 shadow-sm">
              <span className="font-bold text-[#996e13] uppercase tracking-wider block mb-0.5">Akta Pendirian No. 14 / 20 Juni 2024</span>
              <span>Notaris: Harra Meltuani Lubis &bull; Domisili: Jakarta</span>
            </div>
          </div>

          {/* Social Media Links (Col 5-7) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-bold tracking-[0.2em] text-[#163024] uppercase">
              Kanal Resmi Media Sosial
            </h4>
            <p className="text-xs text-gray-600">
              Ikuti akun resmi kami di seluruh platform dengan username <strong className="text-[#163024]">@phsifoundation</strong>:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={FOUNDATION_INFO.socialMedia.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 p-2.5 rounded-lg bg-white hover:bg-gray-50 border border-gray-200 text-xs font-semibold text-gray-800 transition-colors group shadow-sm"
              >
                <Instagram className="w-4 h-4 text-pink-600 group-hover:scale-110 transition-transform" />
                <span>Instagram</span>
              </a>

              <a
                href={FOUNDATION_INFO.socialMedia.youtube}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 p-2.5 rounded-lg bg-white hover:bg-gray-50 border border-gray-200 text-xs font-semibold text-gray-800 transition-colors group shadow-sm"
              >
                <Youtube className="w-4 h-4 text-red-600 group-hover:scale-110 transition-transform" />
                <span>YouTube</span>
              </a>

              <a
                href={FOUNDATION_INFO.socialMedia.tiktok}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 p-2.5 rounded-lg bg-white hover:bg-gray-50 border border-gray-200 text-xs font-semibold text-gray-800 transition-colors group shadow-sm"
              >
                <span className="font-bold text-gray-900 text-xs group-hover:scale-110 transition-transform">TT</span>
                <span>TikTok</span>
              </a>

              <a
                href={FOUNDATION_INFO.socialMedia.facebook}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 p-2.5 rounded-lg bg-white hover:bg-gray-50 border border-gray-200 text-xs font-semibold text-gray-800 transition-colors group shadow-sm"
              >
                <Facebook className="w-4 h-4 text-blue-600 group-hover:scale-110 transition-transform" />
                <span>Facebook</span>
              </a>

              <a
                href={FOUNDATION_INFO.socialMedia.threads}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 p-2.5 rounded-lg bg-white hover:bg-gray-50 border border-gray-200 text-xs font-semibold text-gray-800 transition-colors group sm:col-span-2 shadow-sm"
              >
                <span className="font-bold text-gray-900 text-xs group-hover:scale-110 transition-transform">@</span>
                <span>Threads (@phsifoundation)</span>
              </a>
            </div>
          </div>

          {/* Secretariat & Contact (Col 8-12) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-bold tracking-[0.2em] text-[#163024] uppercase flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#163024]" />
              <span>Kantor Sekretariat</span>
            </h4>
            <div className="p-3.5 bg-white rounded-xl border border-gray-200 text-xs text-gray-700 space-y-2 shadow-sm">
              <div className="font-bold text-gray-900">{FOUNDATION_INFO.location}</div>
              <div className="text-gray-600 leading-relaxed">{FOUNDATION_INFO.address}</div>
            </div>

            <div className="p-3.5 bg-white rounded-xl border border-gray-200 text-xs space-y-2 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-500 font-medium">Portal Web:</span>
                <span className="font-mono font-bold text-[#163024]">phsifoundation.org</span>
              </div>
              <div className="flex items-center justify-between pt-1 border-t border-gray-100">
                <span className="text-gray-500 font-medium">Email:</span>
                <a
                  href="mailto:support@phsifoundation.org"
                  className="font-mono text-gray-800 hover:text-[#163024] font-medium"
                >
                  support@phsifoundation.org
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600 text-center sm:text-left">
          <div>
            &copy; {new Date().getFullYear()} Yayasan Pahlawan Harapan Sejahtera Indonesiaemas (PHSI Foundation). Hak Cipta Dilindungi.
          </div>

          <div className="flex items-center gap-4 text-gray-600">
            <a href="#tentang" className="hover:text-[#163024] transition-colors">
              Tentang Kami
            </a>
            <a href="#rumah-cahaya" className="hover:text-[#163024] transition-colors">
              Rumah Cahaya
            </a>
            <a href="#berita" className="hover:text-[#163024] transition-colors">
              Warta & Video
            </a>
            <a href="#form-nominasi" className="hover:text-[#163024] transition-colors">
              Usulan Pahlawan
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
