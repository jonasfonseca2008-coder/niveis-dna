import React, { useState } from "react";
import { 
  ChevronLeft, 
  ChevronRight
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { chromatinStages } from "./data";
import { ChromatinStage } from "./types";

// Import original biological images
import dnaImg from "./assets/images/dna_double_helix_2n_1782096364256.jpg";
import nucleosomeImg from "./assets/images/chromatin_nucleosome_11n_1782096374876.jpg";
import solenoidImg from "./assets/images/chromatin_solenoid_30n_1782096383727.jpg";
import loopsImg from "./assets/images/chromatin_loops_300n_1782096394160.jpg";
import prophaseImg from "./assets/images/chromatin_prophase_700n_1782096402514.jpg";
import chromosomeImg from "./assets/images/chromatin_chromosome_1400n_1782096414017.jpg";

export default function App() {
  const [currentStageId, setCurrentStageId] = useState<number>(0);
  const currentStage: ChromatinStage = chromatinStages[currentStageId];

  // Navigation handlers
  const proximoSlide = () => {
    if (currentStageId < chromatinStages.length - 1) {
      setCurrentStageId(currentStageId + 1);
    }
  };

  const voltarSlide = () => {
    if (currentStageId > 0) {
      setCurrentStageId(currentStageId - 1);
    }
  };

  const renderDesenhoDna = () => {
    const imagesMap: Record<number, string> = {
      0: dnaImg,
      1: nucleosomeImg,
      2: solenoidImg,
      3: loopsImg,
      4: prophaseImg,
      5: chromosomeImg,
    };

    const imgSrc = imagesMap[currentStage.id];

    return (
      <div className="relative w-full aspect-[4/3] max-w-2xl mx-auto flex items-center justify-center overflow-hidden rounded-2xl bg-white border border-[#243328]/20 shadow-xl p-4 md:p-8">
        {/* Subtle microscopic style grid background */}
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]" />
        
        <AnimatePresence mode="wait">
          <motion.img
            key={currentStage.id}
            src={imgSrc}
            alt={currentStage.title}
            referrerPolicy="no-referrer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: "linear" }}
            className="max-w-full max-h-[90%] object-contain rounded-lg"
          />
        </AnimatePresence>

        {/* Level size badge */}
        <div className="absolute bottom-4 right-4 bg-slate-900/90 text-white font-mono text-[11px] font-bold px-3 py-1 rounded-full border border-slate-700/50 shadow-sm">
          {currentStage.nmValue.replace("TAMANHO: ", "")}
        </div>
      </div>
    );
  };

  const shortLabelMap: Record<number, string> = {
    0: "1. Hélice",
    1: "2. Colar",
    2: "3. Fibra",
    3: "4. Loops",
    4: "5. Fibra",
    5: "6. Cromossomo"
  };

  return (
    <div className="min-h-screen bg-[#070b08] text-[#e2f0e5] flex flex-col font-sans select-none antialiased p-4 md:p-6 lg:p-8">
      
      {/* Header */}
      <header className="mb-6 pb-4 border-b border-[#203125]/80 w-full max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
        <div>
          <h1 className="text-xl md:text-2xl font-black text-white tracking-tight">
            Níveis de Dobramento do DNA
          </h1>
          <p className="text-xs text-[#86a68f] font-mono uppercase tracking-wider">
            Apresentação Interativa de Biologia Celular
          </p>
        </div>
        <div className="bg-[#111713] px-3.5 py-1.5 rounded-full border border-emerald-950 text-[10px] sm:text-xs font-mono text-emerald-400">
          Jonas Fonseca
        </div>
      </header>

      {/* Main 3-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full max-w-7xl mx-auto items-stretch flex-grow">
        
        {/* LEFT COLUMN: Physical Size Scaling Representation */}
        <section className="lg:col-span-3 bg-[#0b100c]/90 border border-[#203125] rounded-2xl p-5 shadow-2xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="border-b border-[#203125] pb-2">
              <h3 className="text-sm font-bold text-white tracking-tight uppercase">
                Escala de Diâmetro
              </h3>
              <p className="text-[10px] text-slate-400 font-mono">
                Comparação real do empacotamento (nanômetros)
              </p>
            </div>

            <div className="space-y-2.5">
              {chromatinStages.map((stage) => {
                const isActive = stage.id === currentStageId;
                
                // Visual circle sizes to represent diameter scaling (logarithmic-influenced for screen layout)
                const circleSizeClass: Record<number, string> = {
                  0: "w-2 h-2",
                  1: "w-3 h-3",
                  2: "w-4 h-4",
                  3: "w-7 h-7",
                  4: "w-10 h-10",
                  5: "w-14 h-14"
                };

                return (
                  <button
                    key={`scale-item-${stage.id}`}
                    onClick={() => setCurrentStageId(stage.id)}
                    className={`w-full flex items-center justify-between p-2 rounded-xl text-left transition-all border ${
                      isActive 
                        ? "bg-[#162118] border-emerald-800/80 shadow-[0_0_8px_rgba(52,211,153,0.1)]" 
                        : "bg-transparent border-transparent hover:bg-emerald-950/20"
                    }`}
                  >
                    <div className="space-y-0.5">
                      <span className={`text-[11px] font-bold block ${isActive ? "text-emerald-400" : "text-slate-300"}`}>
                        {stage.title.split(". ")[1].split(" (")[0]}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {stage.nmValue.replace("TAMANHO: ", "")}
                      </span>
                    </div>

                    <div className="w-16 h-16 flex items-center justify-center bg-[#050806] rounded-xl border border-emerald-950/50 p-1">
                      <div className={`rounded-full transition-all duration-300 ${
                        isActive 
                          ? "bg-emerald-400 shadow-[0_0_8px_#34d399]" 
                          : "bg-emerald-900/60"
                      } ${circleSizeClass[stage.id]}`} />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#1a281e] text-[10px] text-slate-400 leading-normal font-sans">
            <span className="font-semibold text-emerald-400 block mb-1">Nota Científica:</span>
            O grau de compactação aumenta cerca de <span className="text-white">10.000 vezes</span> da dupla hélice inicial até o cromossomo mitótico metafásico de 1400 nm.
          </div>
        </section>

        {/* CENTER COLUMN: Centered Slide Image Presentation Box */}
        <section className="lg:col-span-6 bg-[#0b100c] border border-[#203125] rounded-2xl p-5 shadow-2xl flex flex-col justify-between space-y-4">
          
          <div className="text-center space-y-1">
            <p className="text-[10px] font-mono tracking-widest text-[#a3c6a8] uppercase font-bold">
              Estrutura em Apresentação
            </p>
            <h2 className="text-lg md:text-xl font-extrabold text-white tracking-tight">
              {currentStage.title}
            </h2>
          </div>

          {/* Centered Image Frame */}
          <div className="w-full flex-grow flex items-center justify-center">
            {renderDesenhoDna()}
          </div>

          {/* Controls Container */}
          <div className="space-y-3">
            
            {/* Primary navigation trigger bar */}
            <div className="flex items-center justify-between w-full">
              <button 
                onClick={voltarSlide} 
                disabled={currentStageId === 0}
                className="px-4 py-2 bg-[#121914] hover:bg-[#1a261d] active:bg-[#203125] disabled:opacity-30 text-xs font-mono rounded-lg border border-[#243729] text-slate-300 disabled:cursor-not-allowed transition-all flex items-center gap-1.5 shadow"
              >
                <ChevronLeft className="w-4 h-4" />
                Anterior
              </button>

              {/* Minimal dots for step guidance */}
              <div className="flex gap-2">
                {chromatinStages.map((stage) => (
                  <button
                    key={`dot-${stage.id}`}
                    onClick={() => setCurrentStageId(stage.id)}
                    className={`w-2 h-2 rounded-full transition-all duration-200 ${
                      stage.id === currentStageId 
                        ? "bg-emerald-400 w-4 shadow-[0_0_6px_rgba(52,211,153,0.5)]" 
                        : "bg-[#203125] hover:bg-emerald-900"
                    }`}
                    title={stage.title}
                  />
                ))}
              </div>

              <button 
                onClick={proximoSlide} 
                disabled={currentStageId === chromatinStages.length - 1}
                className="px-4 py-2 bg-[#121914] hover:bg-[#1a261d] active:bg-[#203125] disabled:opacity-30 text-xs font-mono rounded-lg border border-[#243729] text-slate-300 disabled:cursor-not-allowed transition-all flex items-center gap-1.5 shadow"
              >
                Próximo
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Direct 6 level buttons designed to NEVER wrap or break position */}
            <div className="w-full grid grid-cols-6 gap-1 bg-[#050806] p-1 rounded-xl border border-[#203125]/40">
              {chromatinStages.map((stage) => {
                const isActive = stage.id === currentStageId;
                return (
                  <button
                    key={`stage-btn-${stage.id}`}
                    onClick={() => setCurrentStageId(stage.id)}
                    className={`text-[9px] tracking-tight font-mono py-2 rounded-lg transition-all text-center border font-bold truncate px-0.5 ${
                      isActive 
                        ? "text-emerald-400 bg-[#162218] border-emerald-800/80 shadow-[0_0_6px_rgba(52,211,153,0.15)]" 
                        : "text-slate-400 hover:text-slate-200 bg-transparent border-transparent hover:bg-emerald-950/10"
                    }`}
                  >
                    {shortLabelMap[stage.id]}
                  </button>
                );
              })}
            </div>

          </div>

        </section>

        {/* RIGHT COLUMN: Dense Educational Description Board */}
        <section className="lg:col-span-3 bg-[#0b100c]/90 border border-[#203125] rounded-2xl p-5 shadow-2xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="border-b border-[#203125] pb-2">
              <span className="text-[9px] font-mono tracking-widest font-extrabold text-emerald-400 bg-emerald-950/30 px-2 py-0.5 rounded border border-emerald-900/30 uppercase">
                Estágio Explicação
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="text-base font-bold text-white leading-snug">
                Como funciona este nível:
              </h3>
              <p className="text-xs text-slate-200 leading-relaxed font-sans text-justify">
                {currentStage.description}
              </p>
            </div>
          </div>

          {/* Quick biological stats table */}
          <div className="space-y-2 mt-4 pt-3 border-t border-[#1a281e]">
            <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-bold">
              Estrutura Detalhada
            </span>
            <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
              <div className="bg-[#131a15] p-2 rounded border border-emerald-950">
                <span className="text-slate-400 block uppercase text-[8px]">Diâmetro</span>
                <span className="text-white font-bold">{currentStage.nmValue.replace("TAMANHO: ", "")}</span>
              </div>
              <div className="bg-[#131a15] p-2 rounded border border-emerald-950">
                <span className="text-slate-400 block uppercase text-[8px]">Enrolamento</span>
                <span className="text-white font-bold">{currentStage.compactionRatio}</span>
              </div>
              <div className="bg-[#131a15] p-2 rounded border border-emerald-950 col-span-2">
                <span className="text-slate-400 block uppercase text-[8px]">Estado Cromatina</span>
                <span className="text-white font-bold">{currentStage.technicalDetails?.biologicalState}</span>
              </div>
            </div>
          </div>
        </section>

      </div>

    </div>
  );
}
