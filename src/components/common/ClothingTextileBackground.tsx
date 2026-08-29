import React from 'react';

export const ClothingTextileBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Eye-Comfort Premium Off-White / Soft Cream Canvas */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#F5F3EC] via-[#EFECE3] to-[#F5F3EC]" />

      {/* 1. Suiting Fabric Pinstripe & Twill Weave Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage: `
            linear-gradient(90deg, rgba(140, 115, 62, 0.22) 1px, transparent 1px),
            linear-gradient(0deg, rgba(122, 0, 38, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '45px 130px',
        }}
      />

      {/* 2. Floating Gold Satin Silk Fabric Ribbon 1 (Top Right Flow) */}
      <div className="absolute -top-20 right-[-10%] w-[900px] h-[500px] opacity-45 blur-[1px] animate-float-slow">
        <svg viewBox="0 0 1000 600" className="w-full h-full text-[#8C733E]">
          <path
            d="M0 300 Q 250 100, 500 300 T 1000 300"
            fill="none"
            stroke="url(#goldSilkGradient)"
            strokeWidth="85"
            strokeLinecap="round"
            className="opacity-80"
          />
          <defs>
            <linearGradient id="goldSilkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C4A759" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#8C733E" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#7A0026" stopOpacity="0.12" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 3. Floating Wine Silk Ribbon 2 (Middle Left Flow) */}
      <div className="absolute top-[35%] -left-[15%] w-[1000px] h-[600px] opacity-35 animate-float-delayed">
        <svg viewBox="0 0 1200 600" className="w-full h-full">
          <path
            d="M 0 200 C 300 500, 600 0, 1200 400"
            fill="none"
            stroke="url(#wineThreadGradient)"
            strokeWidth="65"
            className="opacity-75"
          />
          <defs>
            <linearGradient id="wineThreadGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#800028" stopOpacity="0.65" />
              <stop offset="60%" stopColor="#8C733E" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#C4A759" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 4. Floating Tailoring Ribbon 3 (Bottom Flow) */}
      <div className="absolute top-[70%] right-[-15%] w-[1000px] h-[600px] opacity-40 animate-pulse-slow">
        <svg viewBox="0 0 1200 600" className="w-full h-full">
          <path
            d="M 1200 100 Q 800 500, 400 200 T 0 400"
            fill="none"
            stroke="url(#satinRibbonGradient)"
            strokeWidth="95"
            className="opacity-80"
          />
          <defs>
            <linearGradient id="satinRibbonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C4A759" stopOpacity="0.75" />
              <stop offset="50%" stopColor="#8C733E" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#800028" stopOpacity="0.15" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 5. FLOATING COAT / BLAZER SILHOUETTES IN BACKGROUND */}
      
      {/* Coat / Blazer Silhouette 1 (Top Left) */}
      <div className="absolute top-[16%] left-[8%] opacity-35 rotate-[-12deg] animate-pulse-slow">
        <svg width="220" height="260" viewBox="0 0 100 120" fill="none" stroke="#8C733E" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M50 6 C48 3, 52 1, 50 0" strokeWidth="1.6" />
          <path d="M42 12 L50 8 L58 12" />
          <path d="M42 12 L15 22 L10 55 L22 55 L25 32 L35 48 L50 48 L65 48 L75 32 L78 55 L90 55 L85 22 L58 12" />
          <path d="M42 12 L35 30 L46 42 L50 110" />
          <path d="M58 12 L65 30 L54 42 L50 110" />
          <path d="M35 30 L28 26 L36 22" />
          <path d="M65 30 L72 26 L64 22" />
          <path d="M30 45 L40 43" />
          <path d="M20 75 L38 75 L38 85 L20 85 Z" />
          <path d="M62 75 L80 75 L80 85 L62 85 Z" />
          <circle cx="47" cy="52" r="1.5" fill="#8C733E" />
          <circle cx="47" cy="65" r="1.5" fill="#8C733E" />
          <circle cx="47" cy="78" r="1.5" fill="#8C733E" />
          <path d="M25 32 L22 105 Q50 115 78 105 L75 32" />
        </svg>
      </div>

      {/* Coat / Blazer Silhouette 2 (Middle Right) */}
      <div className="absolute top-[52%] right-[8%] opacity-35 rotate-[15deg] animate-pulse-slow">
        <svg width="240" height="280" viewBox="0 0 100 120" fill="none" stroke="#7A0026" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M50 6 C48 3, 52 1, 50 0" strokeWidth="1.6" />
          <path d="M42 12 L50 8 L58 12" />
          <path d="M42 12 L15 22 L10 55 L22 55 L25 32 L35 48 L50 48 L65 48 L75 32 L78 55 L90 55 L85 22 L58 12" />
          <path d="M42 12 L35 30 L46 42 L50 110" />
          <path d="M58 12 L65 30 L54 42 L50 110" />
          <path d="M35 30 L28 26 L36 22" />
          <path d="M65 30 L72 26 L64 22" />
          <path d="M30 45 L40 43" />
          <path d="M20 75 L38 75 L38 85 L20 85 Z" />
          <path d="M62 75 L80 75 L80 85 L62 85 Z" />
          <circle cx="47" cy="52" r="1.5" fill="#7A0026" />
          <circle cx="47" cy="65" r="1.5" fill="#7A0026" />
          <circle cx="47" cy="78" r="1.5" fill="#7A0026" />
          <path d="M25 32 L22 105 Q50 115 78 105 L75 32" />
        </svg>
      </div>

      {/* Coat / Blazer Silhouette 3 (Bottom Left) */}
      <div className="absolute top-[82%] left-[6%] opacity-35 rotate-[-20deg] animate-pulse-slow">
        <svg width="250" height="290" viewBox="0 0 100 120" fill="none" stroke="#8C733E" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M50 6 C48 3, 52 1, 50 0" strokeWidth="1.6" />
          <path d="M42 12 L50 8 L58 12" />
          <path d="M42 12 L15 22 L10 55 L22 55 L25 32 L35 48 L50 48 L65 48 L75 32 L78 55 L90 55 L85 22 L58 12" />
          <path d="M42 12 L35 30 L46 42 L50 110" />
          <path d="M58 12 L65 30 L54 42 L50 110" />
          <path d="M35 30 L28 26 L36 22" />
          <path d="M65 30 L72 26 L64 22" />
          <path d="M30 45 L40 43" />
          <path d="M20 75 L38 75 L38 85 L20 85 Z" />
          <path d="M62 75 L80 75 L80 85 L62 85 Z" />
          <circle cx="47" cy="52" r="1.5" fill="#8C733E" />
          <circle cx="47" cy="65" r="1.5" fill="#8C733E" />
          <circle cx="47" cy="78" r="1.5" fill="#8C733E" />
          <path d="M25 32 L22 105 Q50 115 78 105 L75 32" />
        </svg>
      </div>

      {/* Eye-Comfort Warm Light Ambient Lighting Orbs */}
      <div className="absolute top-[20%] right-[15%] w-[650px] h-[650px] bg-[#E5DFC5]/50 rounded-full blur-[170px]" />
      <div className="absolute top-[50%] left-[10%] w-[700px] h-[700px] bg-[#E8C2CC]/35 rounded-full blur-[180px]" />
      <div className="absolute top-[80%] right-[20%] w-[650px] h-[650px] bg-[#E5DFC5]/50 rounded-full blur-[170px]" />
    </div>
  );
};
