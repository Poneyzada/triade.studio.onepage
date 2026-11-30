import * as React from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle,
  Database,
  Layers,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Zap,
} from "lucide-react";

interface EcosystemSectionProps {
  onDiagnosticClick: () => void;
}

const SCALE_STAGES = {
  base: {
    id: "base",
    label: "Mês 1",
    roiBadge: "3.4x ROAS",
    cacText: "CAC -18%",
    metaTag: "Validação Criativa",
    googleTag: "Rede de Pesquisa",
    path: "M0,64 Q45,60 80,52 T145,44 T200,36",
    area: "M0,64 Q45,60 80,52 T145,44 T200,36 L200,72 L0,72 Z",
    dots: [
      { cx: 80, cy: 52 },
      { cx: 145, cy: 44 },
      { cx: 200, cy: 36 },
    ],
  },
  otimizado: {
    id: "otimizado",
    label: "Mês 2",
    roiBadge: "5.8x ROAS",
    cacText: "CAC -34%",
    metaTag: "Criativos Campeões",
    googleTag: "Fundo de Funil",
    path: "M0,64 Q45,56 80,42 T145,28 T200,18",
    area: "M0,64 Q45,56 80,42 T145,28 T200,18 L200,72 L0,72 Z",
    dots: [
      { cx: 80, cy: 42 },
      { cx: 145, cy: 28 },
      { cx: 200, cy: 18 },
    ],
  },
  escala: {
    id: "escala",
    label: "Escala",
    roiBadge: "8.6x ROAS",
    cacText: "+240% ROI",
    metaTag: "Testes & Escala",
    googleTag: "Alta Intenção",
    path: "M0,64 Q40,54 75,36 T145,18 T200,5",
    area: "M0,64 Q40,54 75,36 T145,18 T200,5 L200,72 L0,72 Z",
    dots: [
      { cx: 75, cy: 36 },
      { cx: 145, cy: 18 },
      { cx: 200, cy: 5 },
    ],
  },
} as const;

type ScaleStageKey = keyof typeof SCALE_STAGES;

const MOBILE_PILLARS = [
  { id: 0, short: "01 · Escala" },
  { id: 1, short: "02 · IA 6s" },
  { id: 2, short: "03 · LPs" },
];

export function EcosystemSection({ onDiagnosticClick }: EcosystemSectionProps) {
  const sectionRef = React.useRef<HTMLElement>(null);
  const carouselRef = React.useRef<HTMLDivElement>(null);
  const sliderTrackRef = React.useRef<HTMLDivElement>(null);

  // Scroll-linked connection between Fold 1 (Hero) and Fold 2 (Ecossistema)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 92%", "start 28%"],
  });
  const smoothBridge = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    mass: 0.4,
  });
  const nodeOpacity = useTransform(smoothBridge, [0, 0.25], [0.25, 1]);
  const nodeScale = useTransform(smoothBridge, [0, 0.5, 1], [0.88, 1.05, 1]);
  const branchProgress = useTransform(smoothBridge, [0.22, 0.95], [0, 1]);

  // Pillar 1 interactive state
  const [scaleStage, setScaleStage] = React.useState<ScaleStageKey>("escala");
  const activeCurve = SCALE_STAGES[scaleStage];

  // Pillar 2 interactive AI pipeline simulation state
  const [aiStep, setAiStep] = React.useState<number>(3);
  const [isSimulatingAi, setIsSimulatingAi] = React.useState(false);
  const timersRef = React.useRef<number[]>([]);

  const triggerAiSimulation = React.useCallback(() => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
    setIsSimulatingAi(true);
    setAiStep(1);
    timersRef.current.push(
      window.setTimeout(() => setAiStep(2), 520),
      window.setTimeout(() => {
        setAiStep(3);
        setIsSimulatingAi(false);
      }, 1150)
    );
  }, []);

  React.useEffect(() => {
    return () => timersRef.current.forEach((t) => window.clearTimeout(t));
  }, []);

  // Pillar 3 interactive clip-path comparison slider state (Emil's signature trick)
  const [splitPct, setSplitPct] = React.useState(56);
  const isDraggingSlider = React.useRef(false);

  const updateSliderFromClientX = (clientX: number) => {
    if (!sliderTrackRef.current) return;
    const rect = sliderTrackRef.current.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(8, Math.min(94, Math.round(raw)));
    setSplitPct(clamped);
  };

  // Mobile horizontal snap carousel sync
  const [activeMobilePillar, setActiveMobilePillar] = React.useState(0);

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const cardWidth = el.scrollWidth / 3;
    if (cardWidth <= 0) return;
    const idx = Math.round(el.scrollLeft / cardWidth);
    setActiveMobilePillar(Math.max(0, Math.min(2, idx)));
  };

  const scrollToPillar = (idx: number) => {
    setActiveMobilePillar(idx);
    const el = carouselRef.current;
    if (!el) return;
    const cardWidth = el.scrollWidth / 3;
    el.scrollTo({
      left: idx * cardWidth,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className="pt-4 pb-20 md:pt-6 md:pb-24 px-4 sm:px-6 relative max-w-6xl mx-auto"
    >
      {/* =================================================================
          SCROLL-LINKED BRIDGE: FOLD 1 (HERO) -> FOLD 2 (ECOSSISTEMA)
         ================================================================= */}
      <div className="relative flex flex-col items-center mb-8 md:mb-10 pointer-events-none select-none">
        {/* Vertical Spine emerging from Hero */}
        <div className="relative w-px h-14 md:h-20 bg-white/10 overflow-hidden">
          <motion.div
            style={{ scaleY: smoothBridge, transformOrigin: "top" }}
            className="w-full h-full bg-gradient-to-b from-[#D4AF37]/20 via-[#D4AF37] to-[#F3E5AB]"
          />
        </div>

        {/* Central Energy Splitter Node */}
        <motion.div
          style={{ opacity: nodeOpacity, scale: nodeScale }}
          className="relative z-10 inline-flex items-center gap-2.5 bg-[#0A0A0A] border border-[#D4AF37]/40 px-4 py-2 rounded-full shadow-[0_0_30px_rgba(212,175,55,0.2)]"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4AF37]" />
          </span>
          <span className="text-[10px] uppercase tracking-[0.22em] text-[#D4AF37] font-black">
            Motor da Organização da ROI
          </span>
        </motion.div>

        {/* Desktop 3-Branch SVG Neural Conduit connecting directly into the 3 cards */}
        <div className="hidden lg:block w-full max-w-4xl h-16 relative -mt-px">
          <svg
            viewBox="0 0 900 70"
            fill="none"
            preserveAspectRatio="none"
            className="w-full h-full overflow-visible"
          >
            {/* Base subtle circuit tracks */}
            <path
              d="M450 0 V24 C450 38 140 28 140 70"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1.5"
            />
            <path
              d="M450 0 V70"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1.5"
            />
            <path
              d="M450 0 V24 C450 38 760 28 760 70"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1.5"
            />

            {/* Scroll-scrubbed Gold Signal Traces */}
            <motion.path
              d="M450 0 V24 C450 38 140 28 140 70"
              stroke="url(#conduitGrad)"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ pathLength: branchProgress }}
            />
            <motion.path
              d="M450 0 V70"
              stroke="url(#conduitGrad)"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ pathLength: branchProgress }}
            />
            <motion.path
              d="M450 0 V24 C450 38 760 28 760 70"
              stroke="url(#conduitGrad)"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ pathLength: branchProgress }}
            />

            <defs>
              <linearGradient id="conduitGrad" x1="450" y1="0" x2="450" y2="70" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#D4AF37" />
                <stop offset="100%" stopColor="#F3E5AB" stopOpacity="0.65" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Mobile Short Connector */}
        <div className="lg:hidden w-px h-6 bg-gradient-to-b from-[#D4AF37]/60 to-transparent" />
      </div>

      {/* Section Header */}
      <div className="text-center mb-10 md:mb-12 space-y-3.5 px-2">
        <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 px-4 py-1.5 rounded-full border border-[#D4AF37]/25">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-black">
            Arquitetura Interativa · Toque e Teste
          </span>
        </div>
        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">
          Nosso <span className="text-[#D4AF37]">Ecossistema</span>
        </h2>
        <p className="text-white/50 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
          Tráfego sozinho não faz milagre se a página é lenta ou se o comercial demora para responder. Explore e interaja com as 3 engrenagens que sustentam o lucro:
        </p>
      </div>

      {/* Mobile-First Pillar Quick Switcher (synchronized with horizontal swipe) */}
      <div className="lg:hidden flex items-center justify-center mb-5 px-2">
        <div className="inline-flex items-center gap-1 bg-[#0C0C0C] border border-white/10 p-1 rounded-full">
          {MOBILE_PILLARS.map((tab) => {
            const isActive = activeMobilePillar === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => scrollToPillar(tab.id)}
                className={`relative px-3.5 py-2 rounded-full text-[10px] font-black uppercase tracking-wider transition-colors duration-150 active:scale-[0.97] cursor-pointer ${
                  isActive ? "text-black" : "text-white/55"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-pillar-pill"
                    transition={{ type: "spring", duration: 0.36, bounce: 0.16 }}
                    className="absolute inset-0 rounded-full bg-[#D4AF37] shadow-[0_0_18px_rgba(212,175,55,0.3)]"
                  />
                )}
                <span className="relative z-10">{tab.short}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Container: Swipeable Horizontal Snap Deck on Mobile, 3-Col Bento on Desktop */}
      <div
        ref={carouselRef}
        onScroll={handleCarouselScroll}
        className="flex lg:grid lg:grid-cols-3 gap-4 lg:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory hide-scrollbar touch-pan-y pb-2 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0"
      >
        {/* ===============================================================
            PILLAR 1: ESCALA CRIATIVA (Interactive Stage Morphing Curve)
           =============================================================== */}
        <div className="w-[86vw] sm:w-[70vw] lg:w-auto shrink-0 snap-center group relative rounded-3xl bg-gradient-to-b from-[#0D0D0D] to-[#070707] border border-white/10 lg:hover:border-[#D4AF37]/40 transition-colors duration-200 p-6 sm:p-7 flex flex-col justify-between overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent lg:opacity-60 lg:group-hover:opacity-100 transition-opacity" />

          <div className="relative z-10 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <div className="h-11 w-11 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/25 flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 px-3 py-1 rounded-full">
                Pilar 01 · Aquisição
              </span>
            </div>

            {/* Interactive Chart Widget */}
            <div className="rounded-2xl bg-[#050505] border border-white/10 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                {/* Stage Switcher Pills */}
                <div className="inline-flex items-center bg-white/[0.04] border border-white/10 p-0.5 rounded-full">
                  {(Object.keys(SCALE_STAGES) as ScaleStageKey[]).map((key) => {
                    const isSelected = scaleStage === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setScaleStage(key)}
                        className={`relative px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider transition-colors duration-150 cursor-pointer ${
                          isSelected ? "text-black" : "text-white/45 hover:text-white/80"
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="p1-stage-pill"
                            transition={{ type: "spring", duration: 0.32, bounce: 0.14 }}
                            className="absolute inset-0 rounded-full bg-[#D4AF37]"
                          />
                        )}
                        <span className="relative z-10">{SCALE_STAGES[key].label}</span>
                      </button>
                    );
                  })}
                </div>
                <span className="text-[10px] text-emerald-400 font-black whitespace-nowrap">
                  {activeCurve.cacText}
                </span>
              </div>

              <div className="h-24 relative flex items-end pt-3 border-b border-white/10">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 200 72" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="goldAreaInteractive" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <motion.path
                    d={activeCurve.area}
                    initial={{ d: SCALE_STAGES.escala.area }}
                    animate={{ d: activeCurve.area }}
                    transition={{ duration: 0.42, ease: [0.23, 1, 0.32, 1] }}
                    fill="url(#goldAreaInteractive)"
                  />
                  <motion.path
                    d={activeCurve.path}
                    initial={{ d: SCALE_STAGES.escala.path }}
                    animate={{ d: activeCurve.path }}
                    transition={{ duration: 0.42, ease: [0.23, 1, 0.32, 1] }}
                    fill="none"
                    stroke="#D4AF37"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  {activeCurve.dots.map((dot, idx) => (
                    <motion.circle
                      key={idx}
                      cx={dot.cx}
                      cy={dot.cy}
                      initial={{ cx: SCALE_STAGES.escala.dots[idx].cx, cy: SCALE_STAGES.escala.dots[idx].cy }}
                      animate={{ cx: dot.cx, cy: dot.cy }}
                      transition={{ type: "spring", stiffness: 220, damping: 24 }}
                      r={idx === 2 ? 4.2 : 3.2}
                      fill={idx === 2 ? "#ffffff" : "#D4AF37"}
                    />
                  ))}
                </svg>

                {/* Floating Live ROAS Pill */}
                <div className="absolute top-1 left-0 bg-[#111] border border-[#D4AF37]/30 px-2.5 py-0.5 rounded-full text-[10px] font-black text-[#D4AF37]">
                  {activeCurve.roiBadge}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-0.5">
                <div className="bg-white/[0.03] rounded-lg px-2.5 py-1.5 flex justify-between items-center text-[10px]">
                  <span className="text-white/40">Meta</span>
                  <span className="text-white font-bold truncate ml-1">{activeCurve.metaTag}</span>
                </div>
                <div className="bg-white/[0.03] rounded-lg px-2.5 py-1.5 flex justify-between items-center text-[10px]">
                  <span className="text-white/40">Google</span>
                  <span className="text-[#D4AF37] font-bold truncate ml-1">{activeCurve.googleTag}</span>
                </div>
              </div>
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] mb-1">
                Aquisição &amp; Lucro Previsível
              </p>
              <h3 className="text-xl font-black text-white uppercase tracking-tight mb-2">
                Escala Criativa
              </h3>
              <p className="text-xs text-white/55 leading-relaxed">
                Gestão científica de tráfego em Meta Ads e Google Ads focada em CAC saudável e lucro líquido no caixa, não em métricas de vaidade.
              </p>
            </div>

            <ul className="space-y-2.5 pt-1 border-t border-white/5">
              {[
                "Campanhas Full-Funnel (Pesquisa, Meta & Remarketing)",
                "Traqueamento Avançado (API de Conversões & GTM)",
                "Otimização Diária de Criativos, Lances e CAC",
                "Relatórios de Lucro e Previsibilidade em Tempo Real",
              ].map((feat) => (
                <li key={feat} className="flex items-center gap-2.5 text-xs text-white/75">
                  <CheckCircle className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={onDiagnosticClick}
            className="relative z-10 mt-6 w-full py-3.5 px-4 rounded-xl bg-white/[0.04] hover:bg-[#D4AF37] text-white hover:text-black border border-white/10 hover:border-[#D4AF37] font-black text-[10px] uppercase tracking-widest transition-colors duration-150 active:scale-[0.97] flex items-center justify-between cursor-pointer"
          >
            <span>Escalar Aquisição</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* ===============================================================
            PILLAR 2: AUTOMAÇÕES & CRM COM IA (Playable 6s Flow Simulator)
           =============================================================== */}
        <div className="w-[86vw] sm:w-[70vw] lg:w-auto shrink-0 snap-center group relative rounded-3xl bg-gradient-to-b from-[#0D0D0D] to-[#070707] border border-white/10 lg:hover:border-[#D4AF37]/40 transition-colors duration-200 p-6 sm:p-7 flex flex-col justify-between overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent lg:opacity-60 lg:group-hover:opacity-100 transition-opacity" />

          <div className="relative z-10 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <div className="h-11 w-11 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/25 flex items-center justify-center">
                <Bot className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 px-3 py-1 rounded-full">
                Pilar 02 · Velocidade
              </span>
            </div>

            {/* Interactive AI Pipeline Simulator */}
            <div className="rounded-2xl bg-[#050505] border border-white/10 p-3.5 space-y-2">
              <div className="flex items-center justify-between pb-1">
                <span className="text-[9px] font-black uppercase tracking-widest text-white/45">
                  Fluxo em Tempo Real
                </span>
                <button
                  type="button"
                  onClick={triggerAiSimulation}
                  className="inline-flex items-center gap-1.5 bg-[#D4AF37]/15 hover:bg-[#D4AF37] text-[#D4AF37] hover:text-black border border-[#D4AF37]/30 px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider transition-all duration-150 active:scale-[0.95] cursor-pointer"
                >
                  {isSimulatingAi ? (
                    <>
                      <span className="w-1.5 h-1.5 rounded-full bg-current animate-ping" />
                      <span>Rodando...</span>
                    </>
                  ) : aiStep === 3 ? (
                    <>
                      <RotateCcw className="w-2.5 h-2.5" />
                      <span>Testar Fluxo 6s</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-2.5 h-2.5 fill-current" />
                      <span>Simular IA</span>
                    </>
                  )}
                </button>
              </div>

              {[
                {
                  step: 1,
                  icon: Zap,
                  label: "1. Lead entra pela LP / Anúncio",
                  time: "0.0s",
                },
                {
                  step: 2,
                  icon: Bot,
                  label: "2. IA Qualifica & Tira Dúvidas",
                  time: "2.1s",
                },
                {
                  step: 3,
                  icon: Database,
                  label: "3. Reunião Agendada no CRM",
                  time: "5.8s",
                },
              ].map((row) => {
                const isDone = aiStep >= row.step;
                const isCurrent = isSimulatingAi && aiStep === row.step;
                return (
                  <motion.div
                    key={row.step}
                    animate={{
                      opacity: isDone ? 1 : 0.35,
                      scale: isCurrent ? 1.02 : 1,
                    }}
                    transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                    className={`rounded-xl px-3 py-2 flex items-center justify-between border transition-colors duration-200 ${
                      isDone && row.step === 2
                        ? "bg-[#D4AF37]/12 border-[#D4AF37]/35"
                        : isDone && row.step === 3
                        ? "bg-emerald-500/10 border-emerald-500/30"
                        : "bg-white/[0.03] border-white/10"
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <row.icon
                        className={`w-3.5 h-3.5 shrink-0 ${
                          row.step === 3 && isDone
                            ? "text-emerald-400"
                            : isDone
                            ? "text-[#D4AF37]"
                            : "text-white/30"
                        }`}
                      />
                      <span
                        className={`text-[11px] font-semibold truncate ${
                          row.step === 2 && isDone ? "text-[#D4AF37]" : "text-white/85"
                        }`}
                      >
                        {row.label}
                      </span>
                    </div>
                    <span
                      className={`text-[9px] font-black ml-2 shrink-0 ${
                        row.step === 3 && isDone
                          ? "text-emerald-400"
                          : isDone
                          ? "text-[#D4AF37]"
                          : "text-white/30"
                      }`}
                    >
                      {row.time}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] mb-1">
                Eficiência Comercial 24/7
              </p>
              <h3 className="text-xl font-black text-white uppercase tracking-tight mb-2">
                Automações &amp; CRM com IA
              </h3>
              <p className="text-xs text-white/55 leading-relaxed">
                Nenhum lead esfria esperando atendimento humano. Construímos agentes no WhatsApp com a voz da sua marca que qualificam e agendam no ato.
              </p>
            </div>

            <ul className="space-y-2.5 pt-1 border-t border-white/5">
              {[
                "Agentes de IA no WhatsApp Treinados no seu Negócio",
                "Qualificação Automática de Perfil e Orçamento (ICP)",
                "Follow-up Automático de Leads Inativos & No-Show",
                "Integração Completa via n8n, Evolution API & CRM",
              ].map((feat) => (
                <li key={feat} className="flex items-center gap-2.5 text-xs text-white/75">
                  <CheckCircle className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={onDiagnosticClick}
            className="relative z-10 mt-6 w-full py-3.5 px-4 rounded-xl bg-white/[0.04] hover:bg-[#D4AF37] text-white hover:text-black border border-white/10 hover:border-[#D4AF37] font-black text-[10px] uppercase tracking-widest transition-colors duration-150 active:scale-[0.97] flex items-center justify-between cursor-pointer"
          >
            <span>Automatizar Atendimento</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* ===============================================================
            PILLAR 3: WEB DESIGN & SEO (Emil's clip-path Drag Comparison)
           =============================================================== */}
        <div className="w-[86vw] sm:w-[70vw] lg:w-auto shrink-0 snap-center group relative rounded-3xl bg-gradient-to-b from-[#0D0D0D] to-[#070707] border border-white/10 lg:hover:border-[#D4AF37]/40 transition-colors duration-200 p-6 sm:p-7 flex flex-col justify-between overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent lg:opacity-60 lg:group-hover:opacity-100 transition-opacity" />

          <div className="relative z-10 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <div className="h-11 w-11 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/25 flex items-center justify-center">
                <Layers className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 px-3 py-1 rounded-full">
                Pilar 03 · Conversão
              </span>
            </div>

            {/* Interactive Clip-Path Before/After Comparison Slider */}
            <div className="rounded-2xl bg-[#050505] border border-white/10 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between text-[9px] uppercase tracking-widest">
                <span className="text-white/45 font-bold">Arraste p/ Comparar</span>
                <span className="text-[#D4AF37] font-black">99/100 Speed</span>
              </div>

              <div
                ref={sliderTrackRef}
                onPointerDown={(e) => {
                  e.stopPropagation();
                  isDraggingSlider.current = true;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  updateSliderFromClientX(e.clientX);
                }}
                onPointerMove={(e) => {
                  if (!isDraggingSlider.current) return;
                  e.stopPropagation();
                  updateSliderFromClientX(e.clientX);
                }}
                onPointerUp={(e) => {
                  isDraggingSlider.current = false;
                  if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                    e.currentTarget.releasePointerCapture(e.pointerId);
                  }
                }}
                onPointerCancel={() => {
                  isDraggingSlider.current = false;
                }}
                className="relative h-24 rounded-xl overflow-hidden border border-white/10 bg-[#0A0A0A] select-none touch-none cursor-ew-resize"
              >
                {/* Underlay: Common Market LP (right-aligned, mutually clipped at divider) */}
                <div
                  style={{ clipPath: `inset(0 0 0 ${splitPct}%)` }}
                  className="absolute inset-0 p-3 flex flex-col justify-between bg-[#0B0B0B] pointer-events-none"
                >
                  <div className="flex justify-end items-center">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-white/45 text-right">
                      Comum · <span className="text-red-400/90 font-black">9.4%</span>
                    </span>
                  </div>
                  <div className="space-y-1.5 flex flex-col items-end">
                    <div className="h-2 w-[62%] bg-white/10 rounded" />
                    <div className="h-2 w-[42%] bg-white/5 rounded" />
                  </div>
                  <div className="text-[9px] text-white/35 font-mono text-right">Load 4.2s</div>
                </div>

                {/* Overlay: Tríade High-Conversion LP (left-aligned info, clipped via inset) */}
                <div
                  style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
                  className="absolute inset-0 p-3 flex flex-col justify-between bg-gradient-to-br from-[#1B1609] via-[#0F0D06] to-[#080808] pointer-events-none"
                >
                  <div className="flex justify-start items-center">
                    <span className="text-[9px] font-black uppercase tracking-wider text-[#D4AF37]">
                      LP Tríade · <span className="text-emerald-400">34.2% Conv.</span>
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="h-2 w-[56%] bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] rounded shadow-[0_0_10px_rgba(212,175,55,0.45)]" />
                    <div className="h-2 w-[42%] bg-[#D4AF37]/40 rounded" />
                  </div>
                  <div className="text-[9px] text-[#F3E5AB]/85 font-mono">Load 0.8s · React + Copy</div>
                </div>

                {/* Divider Hairline + Tactile Thumb */}
                <div
                  style={{ left: `${splitPct}%` }}
                  className="absolute top-0 bottom-0 w-0.5 bg-[#D4AF37] -translate-x-1/2 pointer-events-none shadow-[0_0_12px_#D4AF37]"
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-7 rounded-full bg-[#D4AF37] text-black flex items-center justify-center shadow-lg">
                    <span className="text-[9px] font-black tracking-tighter">↔</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-0.5 text-[10px] text-white/50">
                <span className="flex items-center gap-1">
                  <Search className="w-3 h-3 text-[#D4AF37]" /> SEO &amp; Google Meu Negócio
                </span>
                <span className="text-white/85 font-bold">Incluso</span>
              </div>
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] mb-1">
                Conversão &amp; Autoridade
              </p>
              <h3 className="text-xl font-black text-white uppercase tracking-tight mb-2">
                Web Design &amp; SEO Local
              </h3>
              <p className="text-xs text-white/55 leading-relaxed">
                Desenvolvemos Landing Pages e sistemas sob medida que carregam em menos de 1 segundo, transmitem autoridade imediata e dobram o aproveitamento dos cliques.
              </p>
            </div>

            <ul className="space-y-2.5 pt-1 border-t border-white/5">
              {[
                "Landing Pages de Alta Conversão (React / Next.js)",
                "Copywriting Persuasivo & Arquitetura de Retenção",
                "Experiência Mobile-First com Fluidez Nativa",
                "Otimização SEO & Google Meu Negócio para Busca Local",
              ].map((feat) => (
                <li key={feat} className="flex items-center gap-2.5 text-xs text-white/75">
                  <CheckCircle className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href="#portfolio"
            className="relative z-10 mt-6 w-full py-3.5 px-4 rounded-xl bg-white/[0.04] hover:bg-[#D4AF37] text-white hover:text-black border border-white/10 hover:border-[#D4AF37] font-black text-[10px] uppercase tracking-widest transition-colors duration-150 active:scale-[0.97] flex items-center justify-between cursor-pointer"
          >
            <span>Ver LPs Construídas</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Subtle swipe hint on mobile */}
      <div className="lg:hidden flex items-center justify-center gap-2 mt-3 text-[10px] uppercase tracking-widest text-white/35 font-bold">
        <span>Deslize para explorar os 3 pilares</span>
        <ArrowRight className="w-3 h-3 text-[#D4AF37]" />
      </div>
    </section>
  );
}
