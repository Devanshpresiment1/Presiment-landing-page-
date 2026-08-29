import React from 'react';

export const GlassTubesBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Base Rich Radial Mesh Canvas (Lighter & Richer than plain black) */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#060709] via-[#0D0F16] to-[#060709]" />

      {/* Subtle Glowing Glass Grid Lines */}
      <div 
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(185, 167, 122, 0.3) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(185, 167, 122, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* FLOATING GLASS TUBE 1 - Top Left Gold Champagne Tube */}
      <div className="absolute -top-10 left-[8%] w-48 h-[600px] rounded-full rotate-[25deg] blur-[2px] opacity-45 animate-float-slow">
        <div className="w-full h-full rounded-full bg-gradient-to-b from-[#B9A77A]/40 via-[#DEDBC8]/20 to-transparent border border-white/30 shadow-[0_0_80px_rgba(185,167,122,0.4),inset_0_0_30px_rgba(255,255,255,0.4)] backdrop-blur-md" />
      </div>

      {/* FLOATING GLASS TUBE 2 - Top Right Wine Red Tube */}
      <div className="absolute top-[12%] right-[-5%] w-56 h-[750px] rounded-full rotate-[-35deg] blur-[1px] opacity-50 animate-float-delayed">
        <div className="w-full h-full rounded-full bg-gradient-to-b from-[#7A0026]/50 via-[#B9A77A]/25 to-transparent border border-white/25 shadow-[0_0_90px_rgba(122,0,38,0.5),inset_0_0_35px_rgba(255,255,255,0.3)] backdrop-blur-md" />
      </div>

      {/* FLOATING GLASS TUBE 3 - Middle Center Horizontal Pill Tube */}
      <div className="absolute top-[40%] left-[-10%] w-[800px] h-36 rounded-full rotate-[-12deg] opacity-40 animate-pulse-slow">
        <div className="w-full h-full rounded-full bg-gradient-to-r from-[#B9A77A]/30 via-[#1D2A44]/40 to-[#7A0026]/30 border border-white/30 shadow-[0_0_70px_rgba(185,167,122,0.3),inset_0_0_25px_rgba(255,255,255,0.4)] backdrop-blur-md" />
      </div>

      {/* FLOATING GLASS TUBE 4 - Middle Right Vertical Gold Tube */}
      <div className="absolute top-[52%] right-[10%] w-40 h-[700px] rounded-full rotate-[18deg] blur-[2px] opacity-45 animate-float-slow">
        <div className="w-full h-full rounded-full bg-gradient-to-b from-[#DEDBC8]/40 via-[#B9A77A]/20 to-transparent border border-white/35 shadow-[0_0_80px_rgba(222,219,200,0.4),inset_0_0_30px_rgba(255,255,255,0.5)] backdrop-blur-md" />
      </div>

      {/* FLOATING GLASS TUBE 5 - Bottom Left Diagonal Deep Velvet Tube */}
      <div className="absolute top-[75%] left-[5%] w-60 h-[800px] rounded-full rotate-[-28deg] blur-[1px] opacity-50 animate-float-delayed">
        <div className="w-full h-full rounded-full bg-gradient-to-b from-[#7A0026]/40 via-[#B9A77A]/30 to-transparent border border-white/30 shadow-[0_0_90px_rgba(122,0,38,0.4),inset_0_0_40px_rgba(255,255,255,0.3)] backdrop-blur-md" />
      </div>

      {/* FLOATING GLASS TUBE 6 - Bottom Right Champagne Glow Tube */}
      <div className="absolute top-[88%] right-[-5%] w-52 h-[650px] rounded-full rotate-[15deg] opacity-40 animate-pulse-slow">
        <div className="w-full h-full rounded-full bg-gradient-to-b from-[#B9A77A]/40 via-[#DEDBC8]/20 to-transparent border border-white/30 shadow-[0_0_75px_rgba(185,167,122,0.4),inset_0_0_30px_rgba(255,255,255,0.4)] backdrop-blur-md" />
      </div>

      {/* Radial Light Flares Behind Floating Tubes */}
      <div className="absolute top-[18%] left-[20%] w-[500px] h-[500px] bg-[#B9A77A]/15 rounded-full blur-[150px]" />
      <div className="absolute top-[48%] right-[15%] w-[600px] h-[600px] bg-[#7A0026]/18 rounded-full blur-[160px]" />
      <div className="absolute top-[78%] left-[25%] w-[550px] h-[550px] bg-[#B9A77A]/15 rounded-full blur-[150px]" />
    </div>
  );
};
