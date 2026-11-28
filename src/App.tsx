import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import {
  ArrowRight,
  ChevronRight,
  CheckCircle,
  Command,
  Cpu,
  Crown,
  Database,
  Gem,
  Ghost,
  Hexagon,
  Layers,
  Sparkles,
  Target,
  Triangle,
  Zap,
} from "lucide-react";
import CardFlip from "./components/ui/flip-card";
import { FAQ } from "./components/ui/faq-tabs";
import { GlowingButton } from "./components/ui/glowing-button";
import { RatingModal } from "./components/ui/rating-modal";
import { ReviewFilterGroup, ReviewFilterItem } from "./components/ui/review-filter-bars";
import { TeamSectionBlock } from "./components/ui/team-section";

// Tríade Studio Asset Links
const TRIADE_LOGO = "./logo.png";

const BRANDS = [
  { name: "Acme Corp", icon: Hexagon },
  { name: "Quantum", icon: Triangle },
  { name: "Command+Z", icon: Command },
  { name: "Phantom", icon: Ghost },
  { name: "Ruby", icon: Gem },
  { name: "Chipset", icon: Cpu },
];

const StatItem = ({ value, label }: { value: string; label: string }) => (
  <div className="flex flex-col items-center justify-center transition-transform hover:-translate-y-1 cursor-default">
    <span className="text-base font-black text-white">{value}</span>
    <span className="text-[8px] uppercase tracking-wider text-white/50 font-bold">{label}</span>
  </div>
);

export default function App() {
  const [isIcpModalOpen, setIsIcpModalOpen] = useState(false);
  const [isPortfolioModalOpen, setIsPortfolioModalOpen] = useState(false);
  const [icpForm, setIcpForm] = useState({ empresa: "", faturamento: "", verba: "" });
  const [icpError, setIcpError] = useState("");
  const [isRatingModalOpen, setIsRatingModalOpen] = useState(false);
  const [ratings, setRatings] = useState<Record<number, number>>({
    5: 10,
    4: 2,
    3: 0,
    2: 0,
    1: 0,
  });

  useEffect(() => {
    const saved = localStorage.getItem("triade_ratings");
    if (saved) setRatings(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("triade_ratings", JSON.stringify(ratings));
  }, [ratings]);

  const handleRatingSubmit = (rating: number) => {
    setRatings((prev) => ({ ...prev, [rating]: (prev[rating] || 0) + 1 }));
  };

  const totalRatings = Object.values(ratings).reduce((a, b) => a + b, 0);

  const handleIcpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (icpForm.verba === "menos-500") {
      setIcpError("Infelizmente, por não termos planos para iniciantes, não conseguimos te atender no momento :(");
      return;
    }
    setIcpError("");
    const text = `Fala Dono! Vim pelo site da Tríade Studio.\n\n*Empresa/Insta:* ${icpForm.empresa}\n*Faturamento Atual:* ${icpForm.faturamento}\n*Verba para Anúncios:* ${icpForm.verba}\n\nGostaria de entender se minha empresa tem perfil para a operação de vocês.`;
    window.open(`https://wa.me/5511999999999?text=${encodeURIComponent(text)}`, "_blank");
    setIsIcpModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#030303] text-white selection:bg-[#D4AF37] selection:text-black font-sans relative overflow-x-hidden">
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-33.33%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>

      {/* Background glow effects */}
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#D4AF37]/5 blur-[120px] rounded-full pointer-events-none z-0"></div>
      <div className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] bg-white/5 blur-[120px] rounded-full pointer-events-none z-0"></div>

      {/* Hero Background Photo */}
      <div
        className="absolute top-0 left-0 w-full h-[120vh] z-[1] overflow-hidden"
        style={{
          maskImage: "linear-gradient(180deg, transparent, black 10%, black 60%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(180deg, transparent, black 10%, black 60%, transparent 100%)",
        }}
      >
        <img
          src="./casaco.png"
          alt="Rodrigo Sousa Background"
          className="w-full h-full object-cover object-[center_20%] opacity-40 mix-blend-luminosity"
        />
      </div>

      {/* Portfolio Modal */}
      <AnimatePresence>
        {isPortfolioModalOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPortfolioModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-[#0A0A0A] border border-white/10 rounded-3xl p-6 md:p-10 shadow-[0_0_80px_rgba(0,0,0,0.9)] z-10 max-h-[90vh] overflow-y-auto hide-scrollbar"
            >
              <button
                onClick={() => setIsPortfolioModalOpen(false)}
                className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors bg-white/5 p-2 rounded-full border border-white/10"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="text-center space-y-4 mb-10">
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
                  Tríade Archive
                </span>
                <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">
                  Nossas <span className="text-[#D4AF37]">Entregas</span>
                </h3>
                <p className="text-white/40 text-xs max-w-xl mx-auto">
                  Explore ecossistemas digitais de altíssima conversão construídos para nossos parceiros operacionais.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { type: "Landing Page", name: "J-Nine Jiu-Jitsu", results: "+300% Leads" },
                  { type: "Escala SaaS", name: "Davi App", results: "10k MRR" },
                  { type: "Corporate Site", name: "Boomerang Agência", results: "Rebranding" },
                  { type: "E-commerce", name: "Gold Aesthetics", results: "R$ 500k/mês" },
                  { type: "Web App", name: "FitPulse CRM", results: "Automação IA" },
                  { type: "Landing Page", name: "Mentor 7D", results: "Ticket 5k" },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="group relative bg-[#111] rounded-2xl border border-white/5 overflow-hidden hover:border-[#D4AF37]/30 transition-all cursor-pointer"
                  >
                    <div className="aspect-[4/3] bg-black/50 relative overflow-hidden flex items-center justify-center">
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent z-10 bottom-0 h-1/2" />
                      <div className="w-[80%] h-[70%] bg-white/5 border border-white/10 rounded-t-xl group-hover:scale-105 transition-transform duration-500 flex flex-col">
                        <div className="h-4 border-b border-white/10 flex items-center px-2 gap-1">
                          <div className="w-1.5 h-1.5 rounded-full bg-red-500/50" />
                          <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/50" />
                          <div className="w-1.5 h-1.5 rounded-full bg-green-500/50" />
                        </div>
                        <div className="flex-1 bg-gradient-to-br from-white/5 to-transparent" />
                      </div>
                    </div>
                    <div className="p-5 relative z-20">
                      <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold">{item.type}</span>
                      <h4 className="text-white font-bold text-sm mt-1">{item.name}</h4>
                      <p className="text-xs text-white/40 mt-3 flex items-center gap-2">
                        <Zap className="w-3 h-3 text-[#D4AF37] fill-[#D4AF37]/20" /> {item.results}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ICP Modal */}
      <AnimatePresence>
        {isIcpModalOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsIcpModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-[#0A0A0A] border border-[#D4AF37]/20 rounded-3xl p-8 shadow-[0_0_50px_rgba(0,0,0,0.8)] z-10 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setIsIcpModalOpen(false)}
                className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="text-center space-y-4 mb-8">
                <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest italic">
                  ATENÇÃO // FILTRO_DE_CLIENTES
                </span>
                <h3 className="text-3xl font-black uppercase tracking-tighter text-white">
                  Filtro de <span className="text-[#D4AF37]">Escala</span>
                </h3>
                <div className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-2xl p-4 my-4">
                  <p className="text-[#D4AF37] text-[10px] font-black uppercase tracking-widest mb-1">
                    Oferta de Teste Ativa:
                  </p>
                  <p className="text-white text-xs font-bold leading-tight">
                    50% OFF NO 1º MÊS (PAGAMENTO NORMAL DEPOIS) + ANÁLISE COMPLETA + 5 COPYS
                  </p>
                </div>
                <p className="text-white/40 text-xs">
                  Preencha rapidamente para analisarmos se sua empresa tem o perfil para nossa operação de tráfego.
                </p>
              </div>

              <form onSubmit={handleIcpSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-2">
                    Qual a sua empresa / @Instagram?
                  </label>
                  <input
                    type="text"
                    required
                    value={icpForm.empresa}
                    onChange={(e) => setIcpForm({ ...icpForm, empresa: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white text-sm focus:outline-none focus:border-[#D4AF37]/50 transition-colors"
                    placeholder="@suamarca ou Nome da Empresa"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-2">
                    Faturamento Atual
                  </label>
                  <select
                    required
                    value={icpForm.faturamento}
                    onChange={(e) => setIcpForm({ ...icpForm, faturamento: e.target.value })}
                    className="w-full bg-[#111] border border-white/10 rounded-xl p-4 text-white text-sm focus:outline-none focus:border-[#D4AF37]/50 transition-colors appearance-none"
                  >
                    <option value="" disabled>
                      Selecione...
                    </option>
                    <option value="Ainda não faturamos">Iniciante (Ainda não faturo online)</option>
                    <option value="R$ 10k a R$ 50k">R$ 10.000 a R$ 50.000</option>
                    <option value="R$ 50k a R$ 100k">R$ 50.000 a R$ 100.000</option>
                    <option value="Mais de R$ 100k">Acima de R$ 100.000</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest pl-2">
                    Verba Disponível p/ Anúncios (Mensal)
                  </label>
                  <select
                    required
                    value={icpForm.verba}
                    onChange={(e) => setIcpForm({ ...icpForm, verba: e.target.value })}
                    className="w-full bg-[#111] border border-[#D4AF37]/30 rounded-xl p-4 text-white text-sm focus:outline-none focus:border-[#D4AF37] transition-colors appearance-none"
                  >
                    <option value="" disabled>
                      Selecione...
                    </option>
                    <option value="menos-500">Iniciante (Menos de R$ 500) ❌</option>
                    <option value="500-1k">R$ 500 a R$ 1.000</option>
                    <option value="1k-3k">R$ 1.000 a R$ 3.000</option>
                    <option value="3k-10k">R$ 3.000 a R$ 10.000</option>
                    <option value="10k+">Acima de R$ 10.000</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full mt-6 py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#996515] text-black font-black uppercase tracking-widest hover:scale-[1.02] transition-transform flex items-center justify-center gap-3"
                >
                  Avançar para WhatsApp <ArrowRight className="w-4 h-4" />
                </button>
                {icpError && <p className="text-red-400 text-xs text-center mt-2">{icpError}</p>}
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="flex justify-between items-center p-4 md:p-6 relative z-50 pt-6 md:pt-10 w-full max-w-7xl mx-auto">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.05)] overflow-hidden p-1">
            <img
              src={TRIADE_LOGO}
              alt="Tríade Studio"
              className="w-full h-full object-contain scale-135 hover:scale-150 transition-transform duration-500"
            />
          </div>
        </div>

        <nav className="flex items-center gap-0.5 md:gap-3 bg-[#0A0A0A]/40 backdrop-blur-xl border border-white/10 p-1 md:p-1.5 rounded-full shadow-2xl overflow-x-auto whitespace-nowrap max-w-[85vw] md:max-w-full hide-scrollbar">
          <a href="#home">
            <GlowingButton className="h-7 md:h-9 !px-3 md:!px-5 text-[8px] md:text-[10px]">Home</GlowingButton>
          </a>
          <a href="#services" className="hidden sm:block">
            <GlowingButton className="h-7 md:h-9 !px-3 md:!px-5 text-[8px] md:text-[10px]">Serviços</GlowingButton>
          </a>
          <a href="#cases">
            <GlowingButton className="h-7 md:h-9 !px-3 md:!px-5 text-[8px] md:text-[10px]">Resultados</GlowingButton>
          </a>
          <GlowingButton
            onClick={() => setIsIcpModalOpen(true)}
            className="h-7 md:h-9 !px-3 md:!px-5 text-[8px] md:text-[10px]"
          >
            Contato
          </GlowingButton>
          <GlowingButton
            onClick={() => setIsIcpModalOpen(true)}
            className="h-7 md:h-9 !px-3 md:!px-5 bg-[#D4AF37] border-[#D4AF37] text-black hover:text-black hover:bg-[#996515] font-black text-[8px] md:text-[10px]"
          >
            Acesso <ArrowRight className="w-2.5 h-2.5 md:w-3 md:h-3 ml-1 md:ml-2 inline" />
          </GlowingButton>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative pt-10 md:pt-20 pb-20 md:pb-32 flex flex-col items-center justify-center min-h-[90vh]">
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl sm:text-7xl md:text-[8rem] lg:text-[10rem] font-black tracking-tighter uppercase text-center leading-[0.85] text-white drop-shadow-[0_0_50px_rgba(255,255,255,0.1)] relative z-10 px-4"
        >
          ORGANIZAÇÃO <br />
          DA <span className="text-[#D4AF37]">ROI</span>
        </motion.h1>

        {/* Description & Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 md:mt-12 flex flex-col items-center gap-6 md:gap-8 relative z-10 max-w-2xl text-center px-6"
        >
          <p className="text-white/60 text-sm md:text-base leading-relaxed">
            De análises preditivas a automações de CRM avançadas, explore como nossa tecnologia pode escalar suas vendas e manter você à frente da concorrência no digital.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <button
              onClick={() => setIsIcpModalOpen(true)}
              className="w-full sm:w-auto justify-center bg-white text-black px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-gray-200 transition-colors"
            >
              Solicitar Análise <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#services"
              className="w-full sm:w-auto justify-center bg-white/5 border border-white/10 text-white px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-white/10 transition-colors flex items-center"
            >
              Ver Ecossistema
            </a>
          </div>
        </motion.div>

        {/* Top Left Card: Portfolio Trigger */}
        <motion.button
          onClick={() => setIsPortfolioModalOpen(true)}
          initial={{ opacity: 0, x: -50, rotate: -5 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex lg:absolute max-lg:relative max-lg:w-full max-w-sm max-lg:mt-12 lg:left-[5%] xl:left-[15%] lg:top-[25%] bg-[#0A0A0A] border border-white/10 p-5 rounded-2xl w-full lg:w-64 flex-col gap-3 shadow-2xl z-20 hover:border-[#D4AF37]/50 transition-colors group cursor-pointer text-left"
        >
          <div className="flex justify-between items-center bg-[#111] p-3 rounded-xl border border-white/5 group-hover:bg-[#151515] transition-colors w-full">
            <span className="text-[10px] uppercase text-white/50 tracking-widest font-bold">Acessar Portfólio</span>
            <ChevronRight className="w-3 h-3 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
          </div>
          <div className="bg-white/5 p-3 rounded-xl border border-white/10 flex items-center gap-3">
            <Layers className="w-4 h-4 text-white/40" />
            <span className="text-xs text-white/70">Apps & LPs de Alta Escala</span>
          </div>
        </motion.button>

        {/* Bottom Left Card: Escala */}
        <motion.div
          initial={{ opacity: 0, x: -50, rotate: -5 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex lg:absolute max-lg:relative max-lg:w-full max-w-sm max-lg:mt-4 lg:left-[5%] xl:left-[15%] lg:bottom-[15%] bg-[#0A0A0A] border border-white/10 p-5 rounded-2xl w-full lg:w-64 flex-col gap-4 shadow-2xl z-20"
        >
          <div className="flex items-center gap-3 border-b border-white/5 pb-3">
            <Target className="w-4 h-4 text-white/50" />
            <span className="text-xs font-bold text-white/50 uppercase tracking-widest">Escala</span>
          </div>
          <div className="space-y-3">
            <div className="bg-white/5 rounded-lg p-3 text-xs flex justify-between items-center text-white/80">
              <span>Google Ads</span>
              <CheckCircle className="w-4 h-4 text-[#D4AF37]" />
            </div>
            <div className="bg-[#D4AF37]/10 rounded-lg p-3 text-xs flex justify-between items-center border border-[#D4AF37]/20">
              <span className="text-[#D4AF37]">Meta Ads</span>
              <Zap className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
            </div>
          </div>
        </motion.div>

        {/* Right Stack: Stats + Marquee */}
        <motion.div
          initial={{ opacity: 0, x: 50, rotate: 2 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex lg:absolute max-lg:relative max-lg:w-full max-w-sm max-lg:mt-8 lg:right-[5%] xl:right-[10%] lg:top-[20%] flex-col gap-4 z-20 w-full lg:w-72"
        >
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0A0A0A]/80 p-6 backdrop-blur-xl shadow-2xl">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 h-40 w-40 rounded-full bg-white/5 blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 border border-white/10">
                  <Target className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-black tracking-tight text-white mb-0.5">10</div>
                  <div className="text-[9px] text-white/50 uppercase tracking-widest font-bold">Projetos Entregues</div>
                </div>
              </div>

              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-[10px] font-bold">
                  <span className="text-white/50 uppercase tracking-widest">Satisfação</span>
                  <span className="text-white">98%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                  <div className="h-full w-[98%] rounded-full bg-gradient-to-r from-[#D4AF37] to-white" />
                </div>
              </div>

              <div className="h-px w-full bg-white/10 mb-5" />

              <div className="grid grid-cols-3 gap-2 text-center">
                <StatItem value="5+" label="Anos" />
                <div className="w-px h-full bg-white/10 mx-auto" />
                <StatItem value="24/7" label="Suporte" />
                <div className="w-px h-full bg-white/10 mx-auto" />
                <StatItem value="100%" label="Qualidade" />
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] font-bold tracking-widest text-white/70">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500" />
                  </span>
                  ACTIVE
                </div>
                <div className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/20 bg-[#D4AF37]/5 px-2.5 py-1 text-[9px] font-bold tracking-widest text-[#D4AF37]">
                  <Crown className="w-3 h-3" />
                  PREMIUM
                </div>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0A0A0A]/80 py-4 backdrop-blur-xl">
            <h3 className="mb-4 px-5 text-[9px] font-bold text-white/40 uppercase tracking-widest text-center">
              Marcas Atendidas
            </h3>
            <div
              className="relative flex overflow-hidden w-full"
              style={{
                maskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
                WebkitMaskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
              }}
            >
              <div className="animate-marquee flex gap-8 whitespace-nowrap px-4 w-max">
                {[...BRANDS, ...BRANDS, ...BRANDS].map((brand, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-1.5 opacity-50 transition-all hover:opacity-100 hover:scale-105 cursor-default grayscale hover:grayscale-0"
                  >
                    <brand.icon className="h-4 w-4 text-white/80 fill-current" />
                    <span className="text-sm font-bold text-white tracking-tight">{brand.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tool Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-20 flex flex-wrap justify-center gap-3 max-w-2xl px-6 relative z-10"
        >
          {["Meta Ads", "Google Ads", "Tailwind", "Next.js", "Framer", "CRM IA", "Web Design"].map((tech, i) => (
            <div
              key={i}
              className="px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 text-xs text-white/50 flex items-center gap-2 hover:bg-white/10 transition-colors uppercase tracking-widest cursor-default"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div> {tech}
            </div>
          ))}
        </motion.div>
      </section>

      {/* Ecossistema Section */}
      <section id="services" className="py-32 px-6 relative max-w-6xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 px-4 py-2 rounded-full border border-[#D4AF37]/20 mb-6 group cursor-default">
            <Sparkles className="w-4 h-4 text-[#D4AF37] animate-pulse" />
            <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-black">
              Oferta Especial: 50% OFF no 1º Mês + Análise & 5 Copys
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">
            Nosso <span className="text-white/30">Ecossistema</span>
          </h2>
          <p className="text-white/40 text-xs md:text-sm max-w-xl mx-auto">
            Desenvolvemos a infraestrutura necessária para escalar seu negócio com tecnologia de ponta e performance agressiva.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          <div className="h-[450px]">
            <CardFlip
              title="Performance Agressiva"
              subtitle="Escala & Lucro Diário"
              description="Gerenciamos suas campanhas em Meta e Google com foco total em ROI. Usamos análise de dados proprietária para encontrar o equilíbrio entre custo de aquisição e escala vertical."
              features={[
                "Análise Preditiva de Dados",
                "Otimização de LTV e CAC",
                "Gestão de Tráfego de Alta Escala",
                "Reporting em Tempo Real",
              ]}
              color="#D4AF37"
              onClickAction={() => setIsIcpModalOpen(true)}
            />
          </div>
          <div className="h-[450px]">
            <CardFlip
              title="Automações com IA"
              subtitle="Eficiência Operacional"
              description="Transformamos seu CRM em uma máquina de vendas. Integramos fluxos de WhatsApp com agentes inteligentes que falam a voz da sua marca e qualificam leads 24/7."
              features={[
                "WhatsApp Flows Inteligentes",
                "Workflows Customizados",
                "Qualificação Automática",
                "Sincronização de Funil",
              ]}
              color="#D4AF37"
              onClickAction={() => setIsIcpModalOpen(true)}
            />
          </div>
          <div className="h-[450px]">
            <CardFlip
              title="Web Design & SEO"
              subtitle="Conversão & Autoridade"
              description="Construímos ecossistemas digitais que não são apenas bonitos, mas que convertem. De Landing Pages de alta escala a estratégias de SEO local para dominar seu nicho."
              features={[
                "High Performance LPs",
                "Mobile-First Design",
                "SEO Local e Orgânico",
                "Experiência do Usuário (UX)",
              ]}
              color="#D4AF37"
              onClickAction={() => setIsIcpModalOpen(true)}
            />
          </div>
        </div>
      </section>

      {/* Testimonial & Rating Section */}
      <section id="cases" className="py-32 px-6 relative max-w-6xl mx-auto border-t border-white/5">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
            <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Resultados Reais</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">
            O Que <span className="text-white/30">Dizem</span>
          </h2>
          <p className="text-white/40 text-xs md:text-sm max-w-xl mx-auto">
            Nossa performance fala por si mesma. Veja como ajudamos nossos parceiros a escalarem seus negócios.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-12">
          {/* Single Video Testimonial Card */}
          <div className="bg-[#0A0A0A] border border-white/10 rounded-3xl p-6 w-full max-w-sm flex flex-col gap-4 group hover:border-[#D4AF37]/30 transition-colors relative">
            <div className="aspect-[9/16] bg-black/50 rounded-2xl relative overflow-hidden border border-white/5 flex items-center justify-center cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10"></div>
              <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center group-hover:bg-[#D4AF37]/20 transition-all border border-white/10 z-20">
                <svg className="w-6 h-6 text-white group-hover:text-[#D4AF37] fill-current" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <div className="absolute bottom-6 left-6 right-6 z-20 space-y-1">
                <p className="text-xs font-black uppercase tracking-widest text-white leading-none">Nicho Oculto</p>
                <p className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest">+R$ 100k Faturados</p>
              </div>
            </div>

            <div className="text-center">
              <h4 className="text-white font-bold text-sm">Case de Sucesso #01</h4>
              <p className="text-white/40 text-[10px] uppercase tracking-widest mt-1">Mais vídeos em breve...</p>
            </div>
          </div>

          {/* Rating Widget */}
          <div className="w-full max-w-md space-y-6">
            <div className="space-y-1 mb-8">
              <h4 className="text-xl font-black text-white uppercase tracking-tighter">
                Satisfação <span className="text-[#D4AF37]">Geral</span>
              </h4>
              <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold font-sans">
                Baseado nos últimos 12 projetos entregues
              </p>
            </div>

            <ReviewFilterGroup defaultValue="all">
              <ReviewFilterItem value="5" stars={5} count={ratings[5]} total={totalRatings} />
              <ReviewFilterItem value="4" stars={4} count={ratings[4]} total={totalRatings} />
              <ReviewFilterItem value="3" stars={3} count={ratings[3]} total={totalRatings} />
              <ReviewFilterItem value="2" stars={2} count={ratings[2]} total={totalRatings} />
              <ReviewFilterItem value="1" stars={1} count={ratings[1]} total={totalRatings} />
            </ReviewFilterGroup>

            <div className="flex justify-start">
              <button
                onClick={() => setIsRatingModalOpen(true)}
                className="text-[10px] uppercase tracking-widest font-black text-[#D4AF37] border-b border-[#D4AF37]/30 pb-0.5 hover:border-[#D4AF37] transition-all"
              >
                + Avaliar Projeto
              </button>
            </div>

            <div className="pt-4 border-t border-white/5">
              <p className="text-[11px] text-white/60 leading-relaxed italic">
                "A entrega da Tríade mudou nosso ROI do dia pra noite. A velocidade de execução e o design das LPs são de outro nível."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team & Exclusive Offer Section */}
      <TeamSectionBlock onPromoClick={() => setIsIcpModalOpen(true)} />

      {/* FAQ Section */}
      <div className="border-t border-white/5 pb-24 relative overflow-hidden">
        <FAQ
          title="Frequentes"
          subtitle="Tire suas Dúvidas"
          categories={{
            investimento: "Investimento",
            tecnologia: "Tecnologia",
            sobre: "Sobre a Tríade",
          }}
          faqData={{
            investimento: [
              {
                question: "Qual o investimento mínimo mensal?",
                answer:
                  "Para que possamos gerar resultados reais e escala consistente, recomendamos um investimento mínimo de R$ 1.500/mês diretamente nas plataformas de anúncio (Meta/Google), fora os honorários da agência.",
              },
            ],
            tecnologia: [
              {
                question: "Além dos anúncios, vocês fazem as Landing Pages?",
                answer:
                  "Sim, faz parte da nossa oferta de Web Design Elevado construir a infraestrutura completa de Landing Pages de altíssima conversão integradas às campanhas.",
              },
              {
                question: "Como vocês usam IA nos processos?",
                answer:
                  "As inteligências artificiais entram na automação do CRM, fluxos de WhatsApp instantâneos (chatbots treinados com a voz da sua marca) e análise rápida de dados preditivos para tomadas de decisão na gestão de tráfego.",
              },
            ],
            sobre: [
              {
                question: "Vocês atendem iniciantes que ainda não faturam?",
                answer:
                  "Nosso foco corporativo é em escala de empresas validadas. Não costumamos atuar com produtos que ainda não tiveram suas primeiras dezenas de vendas comprovadas, para não comprometermos a expectativa de ROI.",
              },
            ],
          }}
        />
      </div>

      {/* Integrations Footer */}
      <section className="py-24 px-6 relative max-w-4xl mx-auto border-t border-white/5">
        <div className="flex flex-col items-center justify-center text-center space-y-4 mb-16 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#D4AF37]/5 blur-[80px] rounded-full pointer-events-none"></div>
          <div className="inline-flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/10 relative z-10">
            <Database className="w-3 h-3 text-white/40" />
            <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Flow 2026</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter text-white relative z-10">
            Conecte-se <span className="text-[#D4AF37]">Facilmente</span>
          </h2>
          <p className="text-white/40 text-xs max-w-md relative z-10">
            Nossas soluções são projetadas para integrar perfeitamente com as melhores ferramentas e CRMs do mercado.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
          {[
            "Meta Ads Suite",
            "Google Analytics 4",
            "ActiveCampaign",
            "Evoluiton API",
            "n8n Workflows",
            "Stripe",
            "Figma",
            "Vercel",
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center justify-center text-xs text-white/50 uppercase tracking-widest font-bold hover:bg-white/10 hover:text-white transition-colors text-center"
            >
              {item}
            </div>
          ))}
        </div>

        <div className="mt-24 text-center">
          <button
            onClick={() => setIsIcpModalOpen(true)}
            className="inline-flex items-center gap-3 text-xs uppercase tracking-widest text-[#D4AF37] hover:text-[#996515] font-bold transition-colors"
          >
            Iniciar Crescimento <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      <RatingModal
        isOpen={isRatingModalOpen}
        onClose={() => setIsRatingModalOpen(false)}
        onSubmit={handleRatingSubmit}
      />
    </div>
  );
}
