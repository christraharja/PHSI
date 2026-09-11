import React from "react";

export const PhsiLogo: React.FC<{ className?: string; light?: boolean }> = ({
  className = "h-10",
  light = false,
}) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white shadow-sm border border-gray-200/80 overflow-hidden shrink-0">
        <img
          src="https://res.cloudinary.com/gfklcyey/image/upload/v1788153516/1000060357.jpg"
          alt="PHSI Foundation Logo"
          className="w-full h-full object-cover rounded-lg"
          referrerPolicy="no-referrer"
          loading="eager"
        />
      </div>
      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-1.5">
          <span className={`font-black tracking-tight text-xl ${light ? "text-white" : "text-[#163024]"}`}>
            PHSI
          </span>
          <span className="font-bold tracking-widest text-[10px] px-1.5 py-0.5 rounded bg-[#b91c1c] text-white">
            FOUNDATION
          </span>
        </div>
        <span className={`text-[10px] tracking-tight font-medium mt-0.5 ${light ? "text-gray-400" : "text-gray-600"}`}>
          Pahlawan Harapan Sejahtera Indonesiaemas
        </span>
      </div>
    </div>
  );
};

export const RumahCahayaEmblem: React.FC<{
  className?: string;
  size?: "sm" | "md" | "lg";
  darkBackground?: boolean;
}> = ({ className = "", size = "md", darkBackground = false }) => {
  const sizeClasses = {
    sm: "w-28",
    md: "w-44",
    lg: "w-60",
  };

  return (
    <div className={`flex flex-col items-center select-none ${sizeClasses[size]} ${className}`}>
      {/* Visual House + Sun Rays + Pines Badge */}
      <div className="relative flex items-center justify-center">
        <svg
          viewBox="0 0 240 180"
          className="w-full h-auto drop-shadow-sm"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Sun Rays Background */}
          <g opacity="0.9">
            <path d="M120 90 L120 15" stroke="#d4af37" strokeWidth="4" strokeLinecap="round" />
            <path d="M120 90 L165 25" stroke="#d4af37" strokeWidth="4" strokeLinecap="round" />
            <path d="M120 90 L195 55" stroke="#d4af37" strokeWidth="4" strokeLinecap="round" />
            <path d="M120 90 L210 95" stroke="#d4af37" strokeWidth="4" strokeLinecap="round" />
            <path d="M120 90 L75 25" stroke="#d4af37" strokeWidth="4" strokeLinecap="round" />
            <path d="M120 90 L45 55" stroke="#d4af37" strokeWidth="4" strokeLinecap="round" />
            <path d="M120 90 L30 95" stroke="#d4af37" strokeWidth="4" strokeLinecap="round" />
            <circle cx="120" cy="90" r="50" fill="#fef3c7" fillOpacity="0.6" />
          </g>

          {/* Pine Trees Silhouettes behind house */}
          <g fill={darkBackground ? "#1a1a1a" : "#234b37"}>
            {/* Left Pine */}
            <path d="M60 115 L75 80 L90 115 Z" />
            <path d="M65 95 L75 70 L85 95 Z" />
            <path d="M68 80 L75 60 L82 80 Z" />

            {/* Right Pine */}
            <path d="M150 115 L165 80 L180 115 Z" />
            <path d="M155 95 L165 70 L175 95 Z" />
            <path d="M158 80 L165 60 L172 80 Z" />

            {/* Center Background Pines */}
            <path d="M85 110 L100 70 L115 110 Z" fill={darkBackground ? "#111111" : "#163024"} />
            <path d="M125 110 L140 70 L155 110 Z" fill={darkBackground ? "#111111" : "#163024"} />
          </g>

          {/* Main Noor House Illustration */}
          <g>
            {/* House Base / Walls */}
            <rect x="75" y="85" width="90" height="50" rx="2" fill={darkBackground ? "#1a1a1a" : "#ffffff"} stroke="#c49826" strokeWidth="2.5" />
            
            {/* Main Roof */}
            <path
              d="M60 88 L120 40 L180 88 Z"
              fill="#b91c1c"
              stroke="#c49826"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {/* Roof Overhang detail */}
            <path d="M55 89 L120 37 L185 89" stroke="#c49826" strokeWidth="2" fill="none" />

            {/* Chimney */}
            <rect x="145" y="45" width="12" height="25" fill="#78350F" stroke="#c49826" strokeWidth="1.5" />

            {/* Windows Left */}
            <rect x="85" y="95" width="22" height="22" rx="1" fill="#fef3c7" fillOpacity="0.9" stroke="#c49826" strokeWidth="1.5" />
            <line x1="96" y1="95" x2="96" y2="117" stroke="#c49826" strokeWidth="1.5" />
            <line x1="85" y1="106" x2="107" y2="106" stroke="#c49826" strokeWidth="1.5" />

            {/* Windows Right */}
            <rect x="133" y="95" width="22" height="22" rx="1" fill="#fef3c7" fillOpacity="0.9" stroke="#c49826" strokeWidth="1.5" />
            <line x1="144" y1="95" x2="144" y2="117" stroke="#c49826" strokeWidth="1.5" />
            <line x1="133" y1="106" x2="155" y2="106" stroke="#c49826" strokeWidth="1.5" />

            {/* Attic Window */}
            <polygon points="120,60 110,72 130,72" fill="#fef3c7" stroke="#c49826" strokeWidth="1.5" />
            <line x1="120" y1="60" x2="120" y2="72" stroke="#c49826" strokeWidth="1" />

            {/* Ground line */}
            <path d="M40 135 Q120 132 200 135" stroke="#c49826" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      </div>

      {/* Typography: RUMAH CAHAYA / Noor House */}
      <div className="text-center mt-1">
        <div
          className={`font-black tracking-widest text-lg sm:text-xl uppercase ${darkBackground ? "text-[#d4af37]" : "text-[#163024]"}`}
        >
          RUMAH CAHAYA
        </div>
        <div className={`italic font-serif text-xs sm:text-sm tracking-widest -mt-0.5 uppercase ${darkBackground ? "text-gray-300" : "text-[#c49826] font-semibold"}`}>
          Noor House Project
        </div>
      </div>
    </div>
  );
};
