import * as React from "react";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Clock,
  Gauge,
  Layers,
  MessageSquare,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";

interface EcosystemSectionProps {
  onDiagnosticClick: () => void;
  activePillarExternal?: number | null;
}

/* =========================================================================
   SCROLL-VELOCITY KINETIC RIBBON (Physical seam between Fold 1 and Fold 2)
   ========================================================================= */
function VelocityRibbon() {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 45,
    stiffness: 380,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4.5], {
    clamp: false,
  });

  const baseX = useMotionValue(0);
  const directionFactor = React.useRef<number>(1);

  useAnimationFrame((_, delta) => {
    let moveBy = directionFactor.current * -0.028 * (delta / 16.67);
    const vf = velocityFactor.get();
    if (vf < 0) {
      directionFactor.current = -1;
    } else if (vf > 0) {
      directionFactor.current = 1;
    }
    moveBy += directionFactor.current * moveBy * Math.min(Math.abs(vf), 6);
    let next = baseX.get() + moveBy;
    if (next <= -33.33) next += 33.33;
    if (next > 0) next -= 33.33;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  const items = [
    "ESCALA CRIATIVA META & GOOGLE ADS",
    "AGENTES DE IA NO WHATSAPP EM 6S",
    "LANDING PAGES < 0.9S HIGH-CONVERSION",
    "TRAQUEAMENTO SERVER-SIDE & API",
    "ARQUITETURA DE LUCRO LÍQUIDO",
  ];

  return (
    <div className="relative z-30 -mx-4 sm:-mx-8 py-3.5 bg-[#080808]/95 border-y border-[#D4AF37]/25 backdrop-blur-xl overflow-hidden select-none shadow-[0_10px_50px_rgba(0,0,0,0.9)]">
      <motion.div
        style={{ x }}
        className="flex items-center gap-8 whitespace-nowrap w-max will-change-transform"
      >
        {[...items, ...items, ...items].map((label, i) => (
          <div key={i} className="flex items-center gap-8">
            <span className="text-[11px] sm:text-xs font-black uppercase tracking-[0.24em] text-white/80">
              {label}
            </span>
            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-[#D4AF37] shadow-[0_0_10px_#D4AF37]" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/* =========================================================================
   DATA FOR THE 3 INTERACTIVE COCKPITS
   ========================================================================= */
const BUDGET_TIERS = [
  {
    id: "2k",
    budget: "R$ 2.500",
    revenue: "R$ 18.500",
    roas: "7.4x",
    leads: "140 a 190",
    cacDrop: "-28%",
    metaSplit: 60,
    googleSplit: 40,
    curve: "M0,88 C60,84 120,68 190,54 C250,42 310,32 380,24",
    area: "M0,88 C60,84 120,68 190,54 C250,42 310,32 380,24 L380,100 L0,100 Z",
  },
  {
    id: "5k",
    budget: "R$ 5.000",
    revenue: "R$ 42.000",
    roas: "8.4x",
    leads: "310 a 420",
    cacDrop: "-36%",
    metaSplit: 55,
    googleSplit: 45,
    curve: "M0,88 C60,78 120,56 190,40 C250,26 310,16 380,10",
    area: "M0,88 C60,78 120,56 190,40 C250,26 310,16 380,10 L380,100 L0,100 Z",
  },
  {
    id: "15k",
    budget: "R$ 15.000+",
    revenue: "R$ 138.000+",
    roas: "9.2x",
    leads: "950+",
    cacDrop: "-44%",
    metaSplit: 50,
    googleSplit: 50,
    curve: "M0,88 C55,70 115,44 185,26 C245,14 310,7 380,3",
    area: "M0,88 C55,70 115,44 185,26 C245,14 310,7 380,3 L380,100 L0,100 Z",
  },
] as const;

const AI_SCENARIOS = [
  {
    id: "clinica",
    niche: "Clínica Médica VIP",
    leadName: "Mariana S. · Lead Meta Ads",
    leadMsg: "Olá! Vi o anúncio da Dra. Como funciona a consulta e qual o valor?",
    aiReply:
      "Olá, Mariana! A consulta inclui mapeamento metabólico completo e plano individualizado. Temos 2 horários vagos nesta quinta. Prefere às 14h ou 16h30?",
    crmDeal: "Consulta Particular · R$ 1.200",
    crmTag: "Agendada em 6s",
    savedRate: "+310% comparecimento",
  },
  {
    id: "juridico",
    niche: "Advocacia High-Ticket",
    leadName: "Carlos E. · Lead Google Search",
    leadMsg: "Minha conta empresarial foi bloqueada hoje, preciso de liminar urgente.",
    aiReply:
      "Carlos, entendemos a urgência. Já acionei nosso plantão de liminares bancárias. Me confirme o CNPJ para abrirmos a análise com o Dr. em 5 minutos.",
    crmDeal: "Liminar Desbloqueio · R$ 8.500",
    crmTag: "Triagem Prioritária",
    savedRate: "95% retenção de busca",
  },
  {
    id: "engenharia",
    niche: "Engenharia Alto Padrão",
    leadName: "Roberto M. · Lead LP Obra",
    leadMsg: "Tenho um terreno em condomínio fechado (480m²) e quero orçar construção.",
    aiReply:
      "Perfeito, Roberto! Atendemos projetos de alto padrão a partir de 350m². Já pré-agendei sua reunião técnica com nosso engenheiro-chefe para amanhã às 10h.",
    crmDeal: "Obra Residencial · R$ 1,4M",
    crmTag: "ICP Aprovado (500k+)",
    savedRate: "-68% leads perdidos",
  },
] as const;

const PILLARS_META = [
  {
    index: 0,
    code: "01",
    badge: "Aquisição & Lucro Previsível",
    title: "Escala Criativa",
    shortTitle: "01 · Escala",
    icon: BarChart3,
    summary:
      "Gestão científica em Meta Ads e Google Ads com foco em CAC saudável e lucro líquido no caixa, sem métricas de vaidade.",
    deliverables: [
      "Arquitetura Full-Funnel (Pesquisa, Meta & Remarketing)",
      "Traqueamento Server-Side (API de Conversões & GTM)",
      "Testes Semanais de Criativos & Ganchos de Retenção",
      "Dashboard Financeiro de ROAS e Custo por Lead em Tempo Real",
    ],
  },
  {
    index: 1,
    code: "02",
    badge: "Eficiência Comercial 24/7",
    title: "Automações & CRM com IA",
    shortTitle: "02 · IA & CRM",
    icon: Bot,
    summary:
      "Nenhum lead esfria esperando atendimento humano. Agentes no WhatsApp treinados na voz da sua marca que qualificam e agendam em 6 segundos.",
    deliverables: [
      "Agente de IA no WhatsApp Treinado na sua Oferta",
      "Filtro Automático de Curiosos vs. Clientes Qualificados (ICP)",
      "Recuperação Automática de Follow-up & Anti No-Show",
      "Sincronização Instantânea com seu CRM & Agenda Comercial",
    ],
  },
  {
    index: 2,
    code: "03",
    badge: "Conversão & Autoridade",
    title: "Web Design & SEO Local",
    shortTitle: "03 · LPs & SEO",
    icon: Layers,
    summary:
      "Landing Pages e sistemas proprietários em React/Next.js que carregam em menos de 1 segundo e dobram o aproveitamento de cada clique pago.",
    deliverables: [
      "Landing Pages Sob Medida (Carregamento < 0.9s · 99/100 Speed)",
      "Copywriting Persuasivo e Design Mobile-First Nativo",
      "Arquitetura Visual de Alto Padrão (Sem Cara de Template)",
      "Domínio de Busca Orgânica & Google Meu Negócio Local",
    ],
  },
] as const;

export function EcosystemSection({
  onDiagnosticClick,
  activePillarExternal,
}: EcosystemSectionProps) {
  const [activePillar, setActivePillar] = React.useState<number>(0);

  React.useEffect(() => {
    if (typeof activePillarExternal === "number") {
      setActivePillar(activePillarExternal);
    }
  }, [activePillarExternal]);

  // Cockpit 1 state (Budget Simulator)
  const [budgetIdx, setBudgetIdx] = React.useState<number>(1);
  const currentBudget = BUDGET_TIERS[budgetIdx];

  // Cockpit 2 state (AI WhatsApp Scenario)
  const [scenarioIdx, setScenarioIdx] = React.useState<number>(0);
  const currentScenario = AI_SCENARIOS[scenarioIdx];

  // Cockpit 3 state (Interactive Clip-Path X-Ray Slider)
  const [xrayPct, setXrayPct] = React.useState<number>(62);
  const xrayRef = React.useRef<HTMLDivElement>(null);
  const isDraggingXray = React.useRef(false);

  const updateXray = (clientX: number) => {
    if (!xrayRef.current) return;
    const rect = xrayRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setXrayPct(Math.max(10, Math.min(90, Math.round(pct))));
  };

  const currentMeta = PILLARS_META[activePillar];

  return (
    <section id="services" className="relative z-20 -mt-4 md:-mt-8 pb-20 md:pb-28">
      {/* 1. Scroll-Velocity Kinetic Seam coupling Fold 1 -> Fold 2 */}
      <VelocityRibbon />

      {/* 2. Elevated Obsidian Architectural Deck */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 md:pt-20">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 px-3.5 py-1.5 rounded-full border border-[#D4AF37]/25">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-black">
                Engenharia de Receita · 3 Pilares Integrados
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter text-white leading-[0.95]">
              Nosso <span className="text-[#D4AF37]">Ecossistema</span>
            </h2>
          </div>
          <p className="text-white/50 text-xs sm:text-sm max-w-md leading-relaxed">
            Tráfego sozinho não salva página lenta nem comercial demorado. Clique ou deslize nos módulos abaixo para testar nossa operação por dentro:
          </p>
        </div>

        {/* =================================================================
            INTERACTIVE COMMAND CONSOLE (Left Selector Rail + Right Live Stage)
           ================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* LEFT RAIL: The 3 Architectural Pillar Modules (5 Cols on Desktop, Segmented + Card on Mobile) */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {/* Mobile Segmented Switcher for Instant Thumb Control */}
            <div className="grid grid-cols-3 gap-1.5 lg:hidden bg-[#0A0A0A] p-1.5 rounded-2xl border border-white/10">
              {PILLARS_META.map((p) => {
                const isSelected = activePillar === p.index;
                return (
                  <button
                    key={p.code}
                    type="button"
                    onClick={() => setActivePillar(p.index)}
                    className={`relative py-2.5 px-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-colors duration-150 active:scale-[0.97] cursor-pointer ${
                      isSelected ? "text-black" : "text-white/55"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="eco-mobile-tab"
                        transition={{ type: "spring", duration: 0.35, bounce: 0.12 }}
                        className="absolute inset-0 rounded-xl bg-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.3)]"
                      />
                    )}
                    <span className="relative z-10 truncate block">{p.shortTitle}</span>
                  </button>
                );
              })}
            </div>

            {/* Desktop Full 3-Module Stack (On mobile, shows only the active module cleanly so there's zero bloat!) */}
            {PILLARS_META.map((pillar) => {
              const isSelected = activePillar === pillar.index;
              const Icon = pillar.icon;
              return (
                <button
                  key={pillar.code}
                  type="button"
                  onClick={() => setActivePillar(pillar.index)}
                  className={`${
                    isSelected ? "flex" : "hidden lg:flex"
                  } group relative w-full text-left rounded-3xl p-5 sm:p-6 transition-all duration-200 active:scale-[0.99] cursor-pointer flex-col justify-between overflow-hidden border ${
                    isSelected
                      ? "bg-[#0E0D09] border-[#D4AF37]/50 shadow-[0_0_50px_rgba(212,175,55,0.08)]"
                      : "bg-[#090909] border-white/10 hover:border-white/20 hover:bg-[#0C0C0C]"
                  }`}
                >
                  {/* Active left gold bar */}
                  {isSelected && (
                    <motion.div
                      layoutId="eco-active-bar"
                      transition={{ type: "spring", duration: 0.38, bounce: 0.12 }}
                      className="absolute left-0 top-5 bottom-5 w-1 rounded-r-full bg-[#D4AF37]"
                    />
                  )}

                  <div className="flex items-start justify-between gap-4 w-full">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`h-11 w-11 rounded-2xl flex items-center justify-center border transition-colors ${
                          isSelected
                            ? "bg-[#D4AF37] text-black border-[#D4AF37]"
                            : "bg-white/5 text-white/60 border-white/10 group-hover:text-white"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#D4AF37] block">
                          Pilar {pillar.code} · {pillar.badge}
                        </span>
                        <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-white mt-0.5">
                          {pillar.title}
                        </h3>
                      </div>
                    </div>

                    <span
                      className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full border ${
                        isSelected
                          ? "bg-[#D4AF37]/15 text-[#D4AF37] border-[#D4AF37]/30"
                          : "bg-white/5 text-white/35 border-white/10"
                      }`}
                    >
                      {pillar.code}/03
                    </span>
                  </div>

                  <p className="text-xs text-white/60 leading-relaxed mt-3.5">
                    {pillar.summary}
                  </p>

                  {/* Expandable Deliverables inside the active module */}
                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                      className="mt-4 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 w-full"
                    >
                      {pillar.deliverables.map((item) => (
                        <div key={item} className="flex items-center gap-2 text-[11px] text-white/80">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                          <span className="truncate">{item}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </button>
              );
            })}
          </div>

          {/* RIGHT STAGE: High-Craft Interactive Live Console (7 Cols on Desktop) */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 rounded-3xl bg-[#080808] border border-white/15 overflow-hidden shadow-[0_25px_90px_rgba(0,0,0,0.85)] flex flex-col justify-between">
              {/* Top Console Chrome Bar */}
              <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-white/10 bg-[#0D0D0D]">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-white/50 ml-2">
                    TRÍADE_ENGINE // MÓDULO_{currentMeta.code}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Simulador Interativo
                </span>
              </div>

              {/* Morphing Stage Body with Emil's Blur-Bridged Crossfade */}
              <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  {activePillar === 0 && (
                    <motion.div
                      key="stage-escala"
                      initial={{ opacity: 0, y: 8, filter: "blur(3px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -6, filter: "blur(3px)" }}
                      transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                      className="space-y-6 flex-1 flex flex-col justify-between"
                    >
                      {/* Top Interactive Budget Selector */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0D0D0D] border border-white/10 rounded-2xl p-4">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-widest text-white/45 block">
                            Simule a Verba Mensal de Anúncios
                          </span>
                          <span className="text-xs text-white/80 font-semibold">
                            Toque para projetar a escala da operação:
                          </span>
                        </div>
                        <div className="inline-flex items-center bg-black border border-white/10 p-1 rounded-xl self-start sm:self-auto">
                          {BUDGET_TIERS.map((tier, idx) => {
                            const active = budgetIdx === idx;
                            return (
                              <button
                                key={tier.id}
                                type="button"
                                onClick={() => setBudgetIdx(idx)}
                                className={`relative px-3.5 py-2 rounded-lg text-[11px] font-black uppercase tracking-wider transition-colors duration-150 active:scale-[0.97] cursor-pointer ${
                                  active ? "text-black" : "text-white/55 hover:text-white"
                                }`}
                              >
                                {active && (
                                  <motion.span
                                    layoutId="budget-tier-pill"
                                    transition={{ type: "spring", duration: 0.34, bounce: 0.14 }}
                                    className="absolute inset-0 rounded-lg bg-[#D4AF37]"
                                  />
                                )}
                                <span className="relative z-10">{tier.budget}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Live Telemetry Readout Grid */}
                      <div className="grid grid-cols-3 gap-3">
                        <div className="bg-[#0D0D0D] border border-white/10 rounded-2xl p-4">
                          <span className="text-[9px] font-bold uppercase tracking-widest text-white/40 block">
                            Retorno Projetado
                          </span>
                          <span className="text-lg sm:text-2xl font-black text-[#D4AF37] tracking-tight mt-1 block">
                            {currentBudget.revenue}
                          </span>
                          <span className="text-[10px] text-emerald-400 font-bold">
                            ROAS Médio {currentBudget.roas}
                          </span>
                        </div>
                        <div className="bg-[#0D0D0D] border border-white/10 rounded-2xl p-4">
                          <span className="text-[9px] font-bold uppercase tracking-widest text-white/40 block">
                            Volume de Leads
                          </span>
                          <span className="text-lg sm:text-2xl font-black text-white tracking-tight mt-1 block">
                            {currentBudget.leads}
                          </span>
                          <span className="text-[10px] text-white/45 font-semibold">
                            Qualificados / mês
                          </span>
                        </div>
                        <div className="bg-[#0D0D0D] border border-white/10 rounded-2xl p-4">
                          <span className="text-[9px] font-bold uppercase tracking-widest text-white/40 block">
                            Otimização CAC
                          </span>
                          <span className="text-lg sm:text-2xl font-black text-emerald-400 tracking-tight mt-1 block">
                            {currentBudget.cacDrop}
                          </span>
                          <span className="text-[10px] text-white/45 font-semibold">
                            Custo por Aquisição
                          </span>
                        </div>
                      </div>

                      {/* Large Animated SVG Telemetry Curve */}
                      <div className="rounded-2xl bg-[#050505] border border-white/10 p-5 space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-[#D4AF37]" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-white/70">
                              Curva de Maturação &amp; Escala Previsível
                            </span>
                          </div>
                          <span className="text-[10px] font-mono text-[#D4AF37]">
                            Meta {currentBudget.metaSplit}% · Google {currentBudget.googleSplit}%
                          </span>
                        </div>

                        <div className="h-28 sm:h-32 relative flex items-end border-b border-white/10">
                          <svg
                            className="w-full h-full overflow-visible"
                            viewBox="0 0 380 100"
                            preserveAspectRatio="none"
                          >
                            <defs>
                              <linearGradient id="stageGoldGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.35" />
                                <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.0" />
                              </linearGradient>
                            </defs>
                            <motion.path
                              d={currentBudget.area}
                              initial={{ d: BUDGET_TIERS[1].area }}
                              animate={{ d: currentBudget.area }}
                              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                              fill="url(#stageGoldGrad)"
                            />
                            <motion.path
                              d={currentBudget.curve}
                              initial={{ d: BUDGET_TIERS[1].curve }}
                              animate={{ d: currentBudget.curve }}
                              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                              fill="none"
                              stroke="#D4AF37"
                              strokeWidth="3"
                              strokeLinecap="round"
                            />
                          </svg>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activePillar === 1 && (
                    <motion.div
                      key="stage-ia"
                      initial={{ opacity: 0, y: 8, filter: "blur(3px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -6, filter: "blur(3px)" }}
                      transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                      className="space-y-5 flex-1 flex flex-col justify-between"
                    >
                      {/* Top Scenario Switcher */}
                      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0D0D0D] border border-white/10 rounded-2xl p-3.5">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-white/50 pl-1">
                          Teste o Agente IA em 3 Nichos:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {AI_SCENARIOS.map((sc, idx) => {
                            const active = scenarioIdx === idx;
                            return (
                              <button
                                key={sc.id}
                                type="button"
                                onClick={() => setScenarioIdx(idx)}
                                className={`relative px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-colors duration-150 active:scale-[0.97] cursor-pointer ${
                                  active ? "text-black" : "text-white/55 hover:text-white bg-white/[0.03]"
                                }`}
                              >
                                {active && (
                                  <motion.span
                                    layoutId="ai-scenario-pill"
                                    transition={{ type: "spring", duration: 0.34, bounce: 0.14 }}
                                    className="absolute inset-0 rounded-xl bg-[#D4AF37]"
                                  />
                                )}
                                <span className="relative z-10">{sc.niche}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Live WhatsApp IA Chat Simulation */}
                      <div className="rounded-2xl bg-[#0B110E] border border-emerald-500/20 p-4 sm:p-5 space-y-3.5">
                        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                          <div className="flex items-center gap-2">
                            <MessageSquare className="w-4 h-4 text-emerald-400" />
                            <span className="text-xs font-bold text-white">
                              {currentScenario.leadName}
                            </span>
                          </div>
                          <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400">
                            <Clock className="w-3 h-3" /> Resposta em 6s
                          </span>
                        </div>

                        {/* Incoming Lead Message */}
                        <div className="bg-white/[0.05] border border-white/10 rounded-2xl rounded-tl-sm p-3.5 text-xs text-white/80 max-w-md">
                          "{currentScenario.leadMsg}"
                        </div>

                        {/* Outgoing AI Agent Reply */}
                        <motion.div
                          key={currentScenario.id}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                          className="ml-auto bg-[#14231C] border border-emerald-500/30 rounded-2xl rounded-tr-sm p-3.5 text-xs text-white/95 max-w-md space-y-1.5"
                        >
                          <div className="flex items-center justify-between text-[9px] font-black uppercase tracking-widest text-[#D4AF37]">
                            <span className="flex items-center gap-1">
                              <Bot className="w-3 h-3" /> Agente IA Tríade
                            </span>
                            <span>Qualificado ✓</span>
                          </div>
                          <p className="leading-relaxed">"{currentScenario.aiReply}"</p>
                        </motion.div>
                      </div>

                      {/* Automatic CRM Sync Readout */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="bg-[#0D0D0D] border border-[#D4AF37]/30 rounded-2xl p-4 flex items-center justify-between">
                          <div>
                            <span className="text-[9px] font-bold uppercase tracking-widest text-white/40 block">
                              Card Criado no CRM
                            </span>
                            <span className="text-sm font-black text-white mt-0.5 block">
                              {currentScenario.crmDeal}
                            </span>
                          </div>
                          <span className="text-[10px] font-black uppercase tracking-wider bg-[#D4AF37]/15 text-[#D4AF37] px-2.5 py-1 rounded-full">
                            {currentScenario.crmTag}
                          </span>
                        </div>
                        <div className="bg-[#0D0D0D] border border-white/10 rounded-2xl p-4 flex items-center justify-between">
                          <div>
                            <span className="text-[9px] font-bold uppercase tracking-widest text-white/40 block">
                              Impacto Comercial
                            </span>
                            <span className="text-sm font-black text-emerald-400 mt-0.5 block">
                              {currentScenario.savedRate}
                            </span>
                          </div>
                          <Send className="w-4 h-4 text-emerald-400" />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activePillar === 2 && (
                    <motion.div
                      key="stage-web"
                      initial={{ opacity: 0, y: 8, filter: "blur(3px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -6, filter: "blur(3px)" }}
                      transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                      className="space-y-5 flex-1 flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between bg-[#0D0D0D] border border-white/10 rounded-2xl px-4 py-3">
                        <span className="text-xs font-bold text-white/80">
                          Arraste a lente de Raio-X para comparar a engenharia:
                        </span>
                        <span className="text-[10px] font-black uppercase tracking-widest text-[#D4AF37]">
                          {xrayPct}% Tríade
                        </span>
                      </div>

                      {/* Full-Size Interactive Clip-Path X-Ray Arena */}
                      <div
                        ref={xrayRef}
                        onPointerDown={(e) => {
                          isDraggingXray.current = true;
                          e.currentTarget.setPointerCapture(e.pointerId);
                          updateXray(e.clientX);
                        }}
                        onPointerMove={(e) => {
                          if (!isDraggingXray.current) return;
                          updateXray(e.clientX);
                        }}
                        onPointerUp={(e) => {
                          isDraggingXray.current = false;
                          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                            e.currentTarget.releasePointerCapture(e.pointerId);
                          }
                        }}
                        onPointerCancel={() => {
                          isDraggingXray.current = false;
                        }}
                        className="relative h-56 sm:h-64 rounded-2xl overflow-hidden border border-white/15 bg-[#0A0A0A] select-none touch-none cursor-ew-resize"
                      >
                        {/* Right Underlay: Generic Slow Template (mutually clipped) */}
                        <div
                          style={{ clipPath: `inset(0 0 0 ${xrayPct}%)` }}
                          className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-between bg-[#0B0B0B] pointer-events-none"
                        >
                          <div className="flex justify-end">
                            <span className="inline-flex items-center gap-1.5 bg-red-500/10 border border-red-500/25 text-red-400 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
                              LP Comum · 8% a 11% Conv.
                            </span>
                          </div>
                          <div className="space-y-2.5 max-w-xs ml-auto text-right">
                            <div className="h-3 w-48 bg-white/10 rounded ml-auto" />
                            <div className="h-2.5 w-36 bg-white/5 rounded ml-auto" />
                            <p className="text-[11px] text-white/35">
                              Templates pesados em WordPress/Elementor que demoram 4.5s para abrir no 4G e perdem metade dos cliques pagos.
                            </p>
                          </div>
                          <div className="flex justify-end text-[10px] font-mono text-red-400/70">
                            Carregamento: 4.5s · Sem Direção de Copy
                          </div>
                        </div>

                        {/* Left Overlay: Tríade High-Conversion LP */}
                        <div
                          style={{ clipPath: `inset(0 ${100 - xrayPct}% 0 0)` }}
                          className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-between bg-gradient-to-br from-[#1B1508] via-[#0E0C06] to-[#060606] pointer-events-none"
                        >
                          <div className="flex justify-start">
                            <span className="inline-flex items-center gap-1.5 bg-[#D4AF37] text-black px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-[0_0_20px_rgba(212,175,55,0.4)]">
                              <Zap className="w-3 h-3 fill-black" /> LP Engenharia Tríade · 28% a 38% Conv.
                            </span>
                          </div>
                          <div className="space-y-2 max-w-sm">
                            <h4 className="text-base sm:text-lg font-black uppercase tracking-tight text-white">
                              Código Proprietário + Copy de Retenção
                            </h4>
                            <p className="text-xs text-white/75 leading-relaxed">
                              Construída em React &amp; Tailwind com abertura instantânea (&lt;0.9s), microinterações nativas no celular e filtro de qualificação integrado ao WhatsApp.
                            </p>
                          </div>
                          <div className="flex items-center gap-4 text-[10px] font-mono text-[#F3E5AB]">
                            <span className="flex items-center gap-1">
                              <Gauge className="w-3.5 h-3.5 text-[#D4AF37]" /> 99/100 PageSpeed
                            </span>
                            <span className="flex items-center gap-1">
                              <Search className="w-3.5 h-3.5 text-[#D4AF37]" /> SEO Local &amp; GMB
                            </span>
                          </div>
                        </div>

                        {/* Tactile Drag Handle */}
                        <div
                          style={{ left: `${xrayPct}%` }}
                          className="absolute top-0 bottom-0 w-0.5 bg-[#D4AF37] -translate-x-1/2 pointer-events-none shadow-[0_0_16px_#D4AF37]"
                        >
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-10 rounded-full bg-[#D4AF37] text-black flex items-center justify-center shadow-[0_0_25px_rgba(212,175,55,0.6)] border-2 border-black">
                            <span className="text-xs font-black">↔</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Bottom Action Footer inside the Stage */}
                <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-white/60">
                    <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>Implementamos os 3 pilares integrados na sua operação.</span>
                  </div>
                  <button
                    type="button"
                    onClick={onDiagnosticClick}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#c29d2f] active:scale-[0.97] text-black font-black text-[11px] uppercase tracking-widest px-6 py-3 rounded-xl transition-all duration-150 shadow-[0_0_25px_rgba(212,175,55,0.25)] cursor-pointer"
                  >
                    <span>Diagnosticar Minha Operação</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
