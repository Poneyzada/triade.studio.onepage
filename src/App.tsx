import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  ArrowRight,
  ChevronRight,
  CheckCircle,
  Command,
  Cpu,
  Crown,
  Database,
  ExternalLink,
  Gem,
  Ghost,
  Hexagon,
  Layers,
  MessageSquareCheck,
  Search,
  Sparkles,
  Target,
  TrendingUp,
  Triangle,
  Zap,
  Bot,
  BarChart3,
  ShieldCheck,
  Eye,
} from "lucide-react";
import { FAQ } from "./components/ui/faq-tabs";
import { GlowingButton } from "./components/ui/glowing-button";
import { TeamSectionBlock, PromoOfferBanner } from "./components/ui/team-section";

const TRIADE_LOGO = "./logo.png";

const BRANDS = [
  { name: "Dra. Chayanne", icon: Hexagon },
  { name: "Erguer Engenharia", icon: Triangle },
  { name: "Henrique Leonel", icon: Command },
  { name: "Protocolo Berg", icon: Ghost },
  { name: "Certificado Pro", icon: Gem },
  { name: "J. Tosta Auto", icon: Cpu },
];

interface PortfolioItem {
  id: string;
  category: "lp" | "saas" | "high-ticket";
  type: string;
  name: string;
  niche: string;
  results: string;
  metrics: string[];
  image: string;
  description: string;
}

const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "chay-lp",
    category: "lp",
    type: "Landing Page Médica VIP",
    name: "Dra. Chayanne Bordin",
    niche: "Saúde Hormonal & Longevidade",
    results: "+310% Agendamentos VIP",
    metrics: ["Conversão: 34%", "Load: 0.9s", "Mobile-First"],
    image: "/portfolio/chay-lp.jpg",
    description:
      "Posicionamento médico de alto ticket com estética editorial leve, triagem direta para consulta particular e copy focada em sintomas e transformação.",
  },
  {
    id: "berg-bjj",
    category: "high-ticket",
    type: "Lançamento & Infoproduto",
    name: "Gutemberg Pereira — Soberania",
    niche: "World Champion BJJ · Global",
    results: "Escala Internacional (PT/EN)",
    metrics: ["Dark UI Cinema", "Bilingue", "Checkout Direto"],
    image: "/portfolio/berg-bjj.jpg",
    description:
      "Landing page cinematográfica para campeão mundial de Jiu-Jitsu, desenhada para elevar a percepção de valor e converter alunos no Brasil e exterior.",
  },
  {
    id: "henrique-adv",
    category: "high-ticket",
    type: "Landing Page Jurídica",
    name: "Henrique Leonel Advocacia",
    niche: "Direito Bancário & Liminares",
    results: "95% Retenção de Tráfego Search",
    metrics: ["Google Ads Ready", "Prova Social", "CTA WhatsApp"],
    image: "/portfolio/henrique-adv.jpg",
    description:
      "Estrutura de altíssima urgência para captação de causas de bloqueio de conta e liminares médicas em todo o Brasil via Google Ads.",
  },
  {
    id: "erguer-eng",
    category: "high-ticket",
    type: "Site Institucional & Captação",
    name: "Erguer Projetos & Engenharia",
    niche: "Obras Residenciais de Alto Padrão",
    results: "Leads p/ Obras Acima de R$ 500k",
    metrics: ["Estética Brutalista", "Filtro de Obra", "Salvador/BA"],
    image: "/portfolio/erguer-eng.jpg",
    description:
      "Presença digital autoral para construtora de alto padrão, combinando precisão técnica, portfólio interativo e parametrização de orçamento.",
  },
  {
    id: "dra-caren",
    category: "lp",
    type: "LP de Captação Local",
    name: "Dra. Caren Stefany",
    niche: "Fonoaudiologia Neurofuncional",
    results: "Agenda Lotada via Tráfego Local",
    metrics: ["Triagem 1 Min", "SEO Local", "100% Domiciliar"],
    image: "/portfolio/dra-caren.jpg",
    description:
      "Página focada em familiares decisores com busca urgente no Google. Clareza clínica, empatia visual e formulário de triagem rápida.",
  },
  {
    id: "certificado-pro",
    category: "saas",
    type: "SaaS & Aplicação Web",
    name: "Certificado Pro — BJJ Edition",
    niche: "Automação para Academias & Filiais",
    results: "Emissão em Lote 10x Mais Rápida",
    metrics: ["React + SaaS UI", "Multi-Filiais", "Fila de Impressão"],
    image: "/portfolio/certificado-pro.jpg",
    description:
      "Plataforma SaaS completa desenvolvida pela Tríade para gestão de graduandos, controle de filiais e impressão automatizada em série.",
  },
  {
    id: "oficina-auto",
    category: "saas",
    type: "Sistema Web & Gestão",
    name: "J. Tosta Centro Automotivo",
    niche: "Gestão Operacional & Orçamentos",
    results: "Controle Total de Pátio & OS",
    metrics: ["Dashboard Real-Time", "Fluxo de Caixa", "CRM Integrado"],
    image: "/portfolio/oficina-auto.jpg",
    description:
      "Sistema operacional customizado para centro automotivo, integrando ordens de serviço, histórico de clientes e acompanhamento financeiro.",
  },
  {
    id: "marcos-editorial",
    category: "lp",
    type: "Editorial & Branding",
    name: "Marcos — High-Fashion Editorial",
    niche: "Direção de Arte & Portfólio",
    results: "Experiência Visual Imersiva",
    metrics: ["Motion Design", "Tipografia Autoral", "Ultra-Fast"],
    image: "/portfolio/marcos-editorial.jpg",
    description:
      "Showcase editorial com tipografia de impacto e transições fluidas, demonstrando o nível de direção criativa da Tríade Studio.",
  },
];

const PROOF_PRINTS = [
  {
    tag: "PRINT #01 // META & GOOGLE ADS",
    niche: "Clínica Médica & Longevidade VIP",
    period: "Últimos 30 dias de operação",
    highlightMetric: "8.6x ROAS",
    stats: [
      { label: "Verba Investida", value: "R$ 4.820" },
      { label: "Faturamento Gerado", value: "R$ 41.900" },
      { label: "Custo / Lead VIP", value: "R$ 14,20" },
    ],
    chatSender: "Dra. Parceira · Clínica VIP",
    chatTime: "19:42",
    chatMessages: [
      "Rodrigo, surreal o resultado dessa campanha nova junto com a LP.",
      "Tivemos que segurar a verba na quinta-feira porque a agenda de consultas particulares fechou o mês inteiro. Nunca tínhamos batido esse volume com lead tão qualificado.",
    ],
  },
  {
    tag: "PRINT #02 // LP + ENGENHARIA DE CONVERSÃO",
    niche: "Advocacia High-Ticket · Nacional",
    period: "Comparativo 14 dias pós-launch",
    highlightMetric: "31.4% Conv.",
    stats: [
      { label: "Conversão LP Antiga", value: "9.2%" },
      { label: "Conversão LP Tríade", value: "31.4%" },
      { label: "Contratos Fechados", value: "+R$ 84k" },
    ],
    chatSender: "Sócio Fundador · Escritório Jurídico",
    chatTime: "11:18",
    chatMessages: [
      "Mestre, passando pra agradecer. Só a virada da Landing Page antiga pra essa nova que vocês construíram já triplicou a conversão no mesmo anúncio de Pesquisa.",
      "O projeto se pagou inteiro na primeira semana de tráfego rodando.",
    ],
  },
  {
    tag: "PRINT #03 // AUTOMAÇÃO IA + CRM WHATSAPP",
    niche: "Engenharia & Obras de Alto Padrão",
    period: "Pipeline Comercial Automatizado",
    highlightMetric: "6s Resposta",
    stats: [
      { label: "Tempo de Resposta", value: "6 segundos" },
      { label: "Reuniões / Mês", value: "42 agendadas" },
      { label: "Leads Perdidos", value: "-68%" },
    ],
    chatSender: "Diretor Comercial · Construtora",
    chatTime: "16:05",
    chatMessages: [
      "Antes nosso comercial demorava quase 2 horas pra responder e o cliente já tinha cotado com outro.",
      "Agora o agente de IA da Tríade atende no ato, filtra quem tem orçamento acima de 500k e já entrega a reunião agendada no calendário dos engenheiros.",
    ],
  },
];

const StatItem = ({ value, label }: { value: string; label: string }) => (
  <div className="flex flex-col items-center justify-center">
    <span className="text-base font-black text-white">{value}</span>
    <span className="text-[8px] uppercase tracking-wider text-white/50 font-bold">{label}</span>
  </div>
);

const PORTFOLIO_FILTERS = [
  { id: "all", label: "Todos (8)" },
  { id: "lp", label: "Landing Pages" },
  { id: "high-ticket", label: "High-Ticket & Lançamentos" },
  { id: "saas", label: "SaaS & Sistemas" },
] as const;

function PortfolioCard({
  item,
  onSelect,
  className = "",
}: {
  item: PortfolioItem;
  onSelect: (item: PortfolioItem) => void;
  className?: string;
}) {
  return (
    <div
      onClick={() => onSelect(item)}
      className={`group relative bg-[#0A0A0A] rounded-3xl border border-white/10 overflow-hidden hover:border-[#D4AF37]/40 transition-colors duration-200 cursor-pointer flex-col ${className}`}
    >
      {/* Browser Mockup Frame */}
      <div className="bg-[#121212] border-b border-white/10 px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-red-500/60" />
          <div className="w-2 h-2 rounded-full bg-yellow-500/60" />
          <div className="w-2 h-2 rounded-full bg-green-500/60" />
        </div>
        <span className="text-[9px] font-mono text-white/35 truncate max-w-[180px]">
          triadestudio.com/{item.id}
        </span>
        <ExternalLink className="w-3 h-3 text-white/30 group-hover:text-[#D4AF37] transition-colors" />
      </div>

      {/* Viewport Window with Auto-Scrolling Real Screenshot */}
      <div className="h-[220px] bg-[#050505] relative overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-full h-auto block object-top lp-scroll-preview"
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-transparent pointer-events-none" />
        <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-md border border-white/15 group-hover:border-[#D4AF37]/40 px-2.5 py-1 rounded-full flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-white/80 group-hover:text-[#D4AF37] transition-colors">
          <Eye className="w-3 h-3" /> Inspecionar LP
        </div>
      </div>

      {/* Project Meta */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-black">
              {item.type}
            </span>
            <span className="text-[9px] text-white/40 font-semibold">{item.niche}</span>
          </div>
          <h3 className="text-lg font-black text-white uppercase tracking-tight group-hover:text-[#D4AF37] transition-colors">
            {item.name}
          </h3>
          <p className="text-xs text-white/50 mt-2 leading-relaxed line-clamp-2">
            {item.description}
          </p>
        </div>

        <div className="pt-3 border-t border-white/5 flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-white/90">
            <Zap className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]/20" />
            <span>{item.results}</span>
          </div>
          <div className="flex gap-1.5">
            {item.metrics.slice(0, 2).map((m) => (
              <span
                key={m}
                className="text-[8px] uppercase tracking-wider font-bold bg-white/5 border border-white/10 text-white/50 px-2 py-0.5 rounded-md"
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [isIcpModalOpen, setIsIcpModalOpen] = useState(false);
  const [isPortfolioModalOpen, setIsPortfolioModalOpen] = useState(false);
  const [selectedPortfolio, setSelectedPortfolio] = useState<PortfolioItem | null>(null);
  const [portfolioFilter, setPortfolioFilter] = useState<"all" | "lp" | "high-ticket" | "saas">("all");
  const [showAllMobile, setShowAllMobile] = useState(false);
  const [icpForm, setIcpForm] = useState({ empresa: "", faturamento: "", verba: "" });
  const [icpError, setIcpError] = useState("");

  const filteredPortfolio =
    portfolioFilter === "all"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === portfolioFilter);

  const handleIcpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (icpForm.verba === "menos-500") {
      setIcpError(
        "Infelizmente, por focarmos em operações de escala validada, não atendemos verbas abaixo de R$ 500/mês no momento."
      );
      return;
    }
    setIcpError("");
    const text = `Fala Rodrigo! Vim pela LP da Tríade Studio.\n\n*Empresa/Insta:* ${icpForm.empresa}\n*Faturamento Atual:* ${icpForm.faturamento}\n*Verba para Anúncios:* ${icpForm.verba}\n\nQuero entender se minha operação tem perfil para escalar com a Tríade.`;
    window.open(`https://wa.me/5521981831429?text=${encodeURIComponent(text)}`, "_blank");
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
          animation: marquee 22s linear infinite;
        }
      `}</style>

      {/* Ambient background glow effects */}
      <div className="absolute top-[-15%] left-1/2 -translate-x-1/2 w-[780px] h-[460px] bg-[#D4AF37]/5 blur-[130px] rounded-full pointer-events-none z-0" />
      <div className="absolute top-[35%] right-[-10%] w-[520px] h-[520px] bg-white/[0.03] blur-[130px] rounded-full pointer-events-none z-0" />

      {/* Hero Background Photo */}
      <div
        className="absolute top-0 left-0 w-full h-[105vh] z-[1] overflow-hidden pointer-events-none"
        style={{
          maskImage: "linear-gradient(180deg, transparent 0%, black 12%, black 58%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(180deg, transparent 0%, black 12%, black 58%, transparent 100%)",
        }}
      >
        <img
          src="./casaco.png"
          alt="Rodrigo Sousa Background"
          className="w-full h-full object-cover object-[center_18%] opacity-35 mix-blend-luminosity"
        />
      </div>

      {/* Portfolio Archive Modal (Triggered by Hero "Explorar Portfólio") */}
      <AnimatePresence>
        {isPortfolioModalOpen && (
          <div className="fixed inset-0 z-[205] flex items-center justify-center p-3 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsPortfolioModalOpen(false)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
              className="relative w-full max-w-6xl bg-[#0A0A0A] border border-white/15 rounded-3xl p-5 sm:p-8 shadow-[0_0_90px_rgba(0,0,0,0.95)] z-10 max-h-[90vh] overflow-y-auto hide-scrollbar"
            >
              <button
                onClick={() => setIsPortfolioModalOpen(false)}
                className="sticky top-0 float-right text-white/50 hover:text-white transition-colors bg-white/5 hover:bg-white/10 p-2 rounded-full border border-white/10 cursor-pointer z-20"
                aria-label="Fechar portfólio"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="text-center space-y-3 mb-7">
                <span className="inline-flex items-center gap-2 text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest bg-white/5 px-3.5 py-1.5 rounded-full border border-white/10">
                  Tríade Archive // Projetos Reais
                </span>
                <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tighter text-white">
                  Nossas <span className="text-[#D4AF37]">Entregas</span>
                </h3>
                <p className="text-white/45 text-xs max-w-xl mx-auto">
                  Clique em qualquer projeto para abrir a página completa em tela cheia.
                </p>

                <div className="flex flex-wrap justify-center gap-2 pt-2">
                  {PORTFOLIO_FILTERS.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setPortfolioFilter(tab.id);
                        setShowAllMobile(false);
                      }}
                      className={`px-3.5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all duration-150 active:scale-[0.97] cursor-pointer ${
                        portfolioFilter === tab.id
                          ? "bg-[#D4AF37] text-black border-[#D4AF37]"
                          : "bg-white/[0.03] text-white/50 border-white/10 hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredPortfolio.map((item, idx) => (
                  <PortfolioCard
                    key={item.id}
                    item={item}
                    onSelect={(proj) => setSelectedPortfolio(proj)}
                    className={idx >= 3 && !showAllMobile ? "hidden md:flex" : "flex"}
                  />
                ))}
              </div>

              {filteredPortfolio.length > 3 && (
                <div className="mt-6 text-center md:hidden">
                  <button
                    onClick={() => setShowAllMobile((prev) => !prev)}
                    className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-[#D4AF37]/30 text-[#D4AF37] px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all active:scale-[0.97] cursor-pointer"
                  >
                    {showAllMobile
                      ? "Minimizar Projetos"
                      : `Ver Todos os Projetos (+${filteredPortfolio.length - 3})`}
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Lightbox Modal for Full LP Inspection */}
      <AnimatePresence>
        {selectedPortfolio && (
          <div className="fixed inset-0 z-[230] flex items-center justify-center p-4 md:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedPortfolio(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
              className="relative w-full max-w-5xl bg-[#0A0A0A] border border-white/15 rounded-3xl overflow-hidden shadow-[0_0_90px_rgba(0,0,0,0.95)] z-10 flex flex-col max-h-[90vh]"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#111]">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                  </div>
                  <div className="h-4 w-px bg-white/10 mx-1" />
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] block">
                      {selectedPortfolio.type}
                    </span>
                    <h4 className="text-sm font-black text-white uppercase tracking-tight">
                      {selectedPortfolio.name}
                    </h4>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setSelectedPortfolio(null);
                      setIsIcpModalOpen(true);
                    }}
                    className="hidden sm:inline-flex items-center gap-2 bg-[#D4AF37] hover:bg-[#c29d2f] active:scale-[0.97] text-black font-black text-[10px] uppercase tracking-widest px-4 py-2 rounded-full transition-all duration-150 cursor-pointer"
                  >
                    Quero uma estrutura assim <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setSelectedPortfolio(null)}
                    className="text-white/50 hover:text-white transition-colors bg-white/5 hover:bg-white/10 p-2 rounded-full border border-white/10 cursor-pointer"
                    aria-label="Fechar visualização"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Scrollable Full LP Preview */}
              <div className="overflow-y-auto flex-1 bg-black p-4 md:p-6 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 bg-[#111] border border-white/10 rounded-2xl p-4">
                  <p className="text-xs text-white/70 max-w-2xl leading-relaxed">
                    {selectedPortfolio.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedPortfolio.metrics.map((m) => (
                      <span
                        key={m}
                        className="text-[10px] font-bold uppercase tracking-widest bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/25 px-3 py-1 rounded-full"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#050505]">
                  <img
                    src={selectedPortfolio.image}
                    alt={selectedPortfolio.name}
                    className="w-full h-auto block"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ICP Qualification Modal */}
      <AnimatePresence>
        {isIcpModalOpen && (
          <div className="fixed inset-0 z-[220] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsIcpModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
              className="relative w-full max-w-lg bg-[#0A0A0A] border border-[#D4AF37]/25 rounded-3xl p-7 md:p-8 shadow-[0_0_60px_rgba(0,0,0,0.85)] z-10 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setIsIcpModalOpen(false)}
                className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors cursor-pointer"
                aria-label="Fechar modal"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="text-center space-y-3 mb-7">
                <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest">
                  DIAGNÓSTICO // FILTRO DE ESCALA
                </span>
                <h3 className="text-3xl font-black uppercase tracking-tighter text-white">
                  Aplicar para <span className="text-[#D4AF37]">Diagnóstico</span>
                </h3>
                <div className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-2xl p-3.5 my-3">
                  <p className="text-[#D4AF37] text-[10px] font-black uppercase tracking-widest mb-1">
                    Condição Especial Ativa:
                  </p>
                  <p className="text-white text-xs font-bold leading-snug">
                    50% OFF NO 1º MÊS + ANÁLISE GRATUITA DA CONTA &amp; FUNIL
                  </p>
                </div>
                <p className="text-white/45 text-xs">
                  Preencha em 20 segundos para avaliarmos o momento atual da sua operação.
                </p>
              </div>

              <form onSubmit={handleIcpSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-white/55 uppercase tracking-widest pl-2">
                    Sua Empresa ou @Instagram
                  </label>
                  <input
                    type="text"
                    required
                    value={icpForm.empresa}
                    onChange={(e) => setIcpForm({ ...icpForm, empresa: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3.5 text-white text-sm focus:outline-none focus:border-[#D4AF37]/60 transition-colors"
                    placeholder="@suamarca ou Nome da Empresa"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-white/55 uppercase tracking-widest pl-2">
                    Faturamento Mensal Atual
                  </label>
                  <select
                    required
                    value={icpForm.faturamento}
                    onChange={(e) => setIcpForm({ ...icpForm, faturamento: e.target.value })}
                    className="w-full bg-[#111] border border-white/10 rounded-xl p-3.5 text-white text-sm focus:outline-none focus:border-[#D4AF37]/60 transition-colors appearance-none"
                  >
                    <option value="" disabled>
                      Selecione a faixa...
                    </option>
                    <option value="Estruturação / Início de Operação">Em estruturação (validando oferta)</option>
                    <option value="R$ 10k a R$ 50k">R$ 10.000 a R$ 50.000 / mês</option>
                    <option value="R$ 50k a R$ 100k">R$ 50.000 a R$ 100.000 / mês</option>
                    <option value="Acima de R$ 100k">Acima de R$ 100.000 / mês</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest pl-2">
                    Verba Mensal Disponível p/ Anúncios
                  </label>
                  <select
                    required
                    value={icpForm.verba}
                    onChange={(e) => setIcpForm({ ...icpForm, verba: e.target.value })}
                    className="w-full bg-[#111] border border-[#D4AF37]/30 rounded-xl p-3.5 text-white text-sm focus:outline-none focus:border-[#D4AF37] transition-colors appearance-none"
                  >
                    <option value="" disabled>
                      Selecione a verba...
                    </option>
                    <option value="menos-500">Menos de R$ 500 / mês ❌</option>
                    <option value="R$ 1.000 a R$ 3.000">R$ 1.000 a R$ 3.000 / mês</option>
                    <option value="R$ 3.000 a R$ 10.000">R$ 3.000 a R$ 10.000 / mês</option>
                    <option value="Acima de R$ 10.000">Acima de R$ 10.000 / mês</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full mt-4 py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#996515] text-black font-black uppercase tracking-widest text-xs hover:brightness-110 active:scale-[0.98] transition-all duration-150 flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  Falar com Estrategista no WhatsApp <ArrowRight className="w-4 h-4" />
                </button>
                {icpError && <p className="text-red-400 text-xs text-center mt-2">{icpError}</p>}
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="flex justify-between items-center px-4 md:px-8 py-5 md:py-7 relative z-50 w-full max-w-7xl mx-auto">
        <a href="#home" className="flex-shrink-0 flex items-center gap-3 group">
          <div className="w-11 h-11 md:w-14 md:h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.04)] overflow-hidden p-1 group-hover:border-[#D4AF37]/40 transition-colors">
            <img
              src={TRIADE_LOGO}
              alt="Tríade Studio"
              className="w-full h-full object-contain scale-135 group-hover:scale-145 transition-transform duration-300"
            />
          </div>
        </a>

        <nav className="flex items-center gap-1 md:gap-2 bg-[#0A0A0A]/70 backdrop-blur-xl border border-white/10 p-1 md:p-1.5 rounded-full shadow-2xl overflow-x-auto whitespace-nowrap max-w-[84vw] md:max-w-full hide-scrollbar">
          <a href="#home">
            <GlowingButton className="h-8 md:h-9 !px-3 md:!px-4 text-[9px] md:text-[10px]">Home</GlowingButton>
          </a>
          <a href="#services" className="hidden sm:block">
            <GlowingButton className="h-8 md:h-9 !px-3 md:!px-4 text-[9px] md:text-[10px]">Ecossistema</GlowingButton>
          </a>
          <a href="#portfolio">
            <GlowingButton className="h-8 md:h-9 !px-3 md:!px-4 text-[9px] md:text-[10px]">Portfólio</GlowingButton>
          </a>
          <a href="#cases" className="hidden md:block">
            <GlowingButton className="h-8 md:h-9 !px-3 md:!px-4 text-[9px] md:text-[10px]">Prints & ROI</GlowingButton>
          </a>
          <GlowingButton
            onClick={() => setIsIcpModalOpen(true)}
            className="h-8 md:h-9 !px-3.5 md:!px-5 bg-[#D4AF37] border-[#D4AF37] text-black hover:text-black hover:bg-[#c29d2f] font-black text-[9px] md:text-[10px]"
          >
            <span>Acesso</span>
            <ArrowRight className="w-3 h-3 shrink-0" />
          </GlowingButton>
        </nav>
      </header>

      {/* =====================================================================
          DOBRA 1: HERO SECTION (Clean spacing, zero overlap on desktop)
         ===================================================================== */}
      <section
        id="home"
        className="relative pt-6 md:pt-14 pb-16 md:pb-24 px-4 sm:px-6 max-w-[1440px] mx-auto flex flex-col items-center justify-center min-h-[84svh]"
      >
        {/* Top Authority Pill */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35 }}
          className="inline-flex items-center gap-2 bg-white/[0.04] border border-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full mb-6 relative z-10"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
          <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/70">
            Tráfego Pago · Automações IA · LPs de Alta Conversão
          </span>
        </motion.div>

        {/* Lead Element: Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 12, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="text-5xl sm:text-7xl md:text-8xl xl:text-[7.25rem] 2xl:text-[8.5rem] font-black tracking-tighter uppercase text-center leading-[0.88] text-white drop-shadow-[0_0_50px_rgba(255,255,255,0.08)] relative z-10 max-w-4xl mx-auto"
        >
          ORGANIZAÇÃO <br />
          DA <span className="text-[#D4AF37]">ROI</span>
        </motion.h1>

        {/* Support Element: Subtitle & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
          className="mt-6 md:mt-8 flex flex-col items-center gap-6 relative z-10 max-w-xl text-center px-4"
        >
          <p className="text-white/65 text-sm md:text-base leading-relaxed">
            Unimos aquisição paga baseada em dados, Landing Pages engenheiradas para converter e agentes de IA no WhatsApp para transformar cliques em lucro previsível.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto">
            <button
              onClick={() => setIsIcpModalOpen(true)}
              className="w-full sm:w-auto justify-center bg-white text-black px-7 py-3.5 rounded-xl font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-gray-200 active:scale-[0.97] transition-all duration-150 shadow-[0_0_30px_rgba(255,255,255,0.15)] cursor-pointer"
            >
              Solicitar Diagnóstico <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#portfolio"
              className="w-full sm:w-auto justify-center bg-white/[0.05] border border-white/15 text-white px-7 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-white/10 hover:border-[#D4AF37]/40 active:scale-[0.97] transition-all duration-150 flex items-center gap-2"
            >
              Ver LPs & Projetos <Eye className="w-4 h-4 text-[#D4AF37]" />
            </a>
          </div>
        </motion.div>

        {/* Desktop Floating Cards — Positioned cleanly on outer rails (xl+) with zero title overlap */}
        {/* Left Rail */}
        <div className="w-full max-w-md xl:max-w-none mt-10 xl:mt-0 grid grid-cols-1 sm:grid-cols-2 xl:block gap-4 relative z-20">
          {/* Top Left Card: Portfolio Popup Trigger */}
          <motion.button
            type="button"
            onClick={() => setIsPortfolioModalOpen(true)}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16, ease: [0.23, 1, 0.32, 1] }}
            className="flex xl:absolute xl:left-4 2xl:left-10 xl:top-[-250px] bg-[#0A0A0A]/90 backdrop-blur-xl border border-white/10 p-4 rounded-2xl w-full xl:w-60 flex-col gap-2.5 shadow-2xl hover:border-[#D4AF37]/50 active:scale-[0.98] transition-all duration-150 group cursor-pointer text-left"
          >
            <div className="flex justify-between items-center bg-[#121212] px-3 py-2.5 rounded-xl border border-white/5 group-hover:border-[#D4AF37]/20 transition-colors w-full">
              <span className="text-[10px] uppercase text-white/60 tracking-widest font-bold">
                Explorar Portfólio
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37] group-hover:translate-x-0.5 transition-transform" />
            </div>
            <div className="bg-white/[0.04] px-3 py-2.5 rounded-xl border border-white/10 flex items-center gap-2.5">
              <Layers className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span className="text-xs font-semibold text-white/80">8+ LPs & SaaS ao Vivo</span>
            </div>
          </motion.button>

          {/* Bottom Left Card: Aquisição */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="flex xl:absolute xl:left-4 2xl:left-10 xl:top-[-85px] bg-[#0A0A0A]/90 backdrop-blur-xl border border-white/10 p-4 rounded-2xl w-full xl:w-60 flex-col gap-3 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-[11px] font-bold text-white/60 uppercase tracking-widest">Aquisição</span>
              </div>
              <span className="text-[9px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                Ativa
              </span>
            </div>
            <div className="space-y-2">
              <div className="bg-white/[0.04] rounded-lg px-3 py-2 text-xs flex justify-between items-center text-white/80">
                <span>Google Ads Search</span>
                <CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
              </div>
              <div className="bg-[#D4AF37]/10 rounded-lg px-3 py-2 text-xs flex justify-between items-center border border-[#D4AF37]/25">
                <span className="text-[#D4AF37] font-semibold">Meta Ads Scale</span>
                <Zap className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Rail: Stats + Marquee */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="flex xl:absolute xl:right-4 2xl:right-10 xl:top-[16%] flex-col gap-3.5 z-20 w-full max-w-md xl:w-64 mt-4 xl:mt-0"
        >
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0A0A0A]/90 p-5 backdrop-blur-xl shadow-2xl">
            <div className="relative z-10">
              <div className="flex items-center gap-3.5 mb-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/25">
                  <TrendingUp className="h-5 w-5 text-[#D4AF37]" />
                </div>
                <div>
                  <div className="text-2xl font-black tracking-tight text-white leading-none mb-1">15+</div>
                  <div className="text-[9px] text-white/50 uppercase tracking-widest font-bold">
                    Ecossistemas Entregues
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 mb-4">
                <div className="flex justify-between text-[10px] font-bold">
                  <span className="text-white/50 uppercase tracking-widest">Retenção & ROI</span>
                  <span className="text-[#D4AF37]">98%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                  <div className="h-full w-[98%] rounded-full bg-gradient-to-r from-[#D4AF37] to-white" />
                </div>
              </div>

              <div className="h-px w-full bg-white/10 mb-4" />

              <div className="grid grid-cols-3 gap-1 text-center">
                <StatItem value="7.4x" label="ROAS Médio" />
                <StatItem value="24/7" label="IA Ativa" />
                <StatItem value="<1.2s" label="Load LP" />
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] font-bold tracking-widest text-white/70">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500" />
                  </span>
                  OPERAÇÃO ATIVA
                </div>
                <div className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/25 bg-[#D4AF37]/10 px-2.5 py-1 text-[9px] font-bold tracking-widest text-[#D4AF37]">
                  <Crown className="w-3 h-3" />
                  HIGH-TICKET
                </div>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0A]/90 py-3.5 backdrop-blur-xl">
            <h3 className="mb-2.5 px-4 text-[9px] font-bold text-white/40 uppercase tracking-widest text-center">
              Operações Transformadas
            </h3>
            <div
              className="relative flex overflow-hidden w-full"
              style={{
                maskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
                WebkitMaskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
              }}
            >
              <div className="animate-marquee flex gap-6 whitespace-nowrap px-4 w-max">
                {[...BRANDS, ...BRANDS, ...BRANDS].map((brand, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity cursor-default"
                  >
                    <brand.icon className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span className="text-xs font-bold text-white tracking-tight">{brand.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Decoration: Stack Pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.25 }}
          className="mt-12 md:mt-14 flex flex-wrap justify-center gap-2.5 max-w-2xl px-4 relative z-10"
        >
          {[
            "Meta Ads",
            "Google Ads",
            "Landing Pages High-Speed",
            "React & Next.js",
            "Agentes CRM IA",
            "n8n Workflows",
            "SEO Local",
          ].map((tech) => (
            <div
              key={tech}
              className="px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-[11px] text-white/55 flex items-center gap-2 hover:border-white/25 hover:text-white/80 transition-colors uppercase tracking-wider cursor-default"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/60" /> {tech}
            </div>
          ))}
        </motion.div>
      </section>

      {/* =====================================================================
          DOBRA 2: NOSSO ECOSSISTEMA (Static Bento Grid — No Flipping Cards)
         ===================================================================== */}
      <section id="services" className="py-20 md:py-24 px-6 relative max-w-6xl mx-auto border-t border-white/5">
        <div className="text-center mb-14 space-y-3.5">
          <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 px-4 py-1.5 rounded-full border border-[#D4AF37]/25">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-black">
              Arquitetura Completa de Crescimento
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">
            Nosso <span className="text-[#D4AF37]">Ecossistema</span>
          </h2>
          <p className="text-white/45 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
            Tráfego sozinho não faz milagre se a página é lenta ou se o comercial demora para responder. Atuamos nas 3 pontas que determinam o lucro da sua operação.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Pillar 1: Escala Criativa */}
          <div className="group relative rounded-3xl bg-gradient-to-b from-[#0C0C0C] to-[#070707] border border-white/10 hover:border-[#D4AF37]/35 transition-colors duration-200 p-7 flex flex-col justify-between overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/[0.06] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            <div className="relative z-10 space-y-6">
              {/* Top header */}
              <div className="flex items-center justify-between">
                <div className="h-11 w-11 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/25 flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 px-3 py-1 rounded-full">
                  Pilar 01 · Aquisição
                </span>
              </div>

              {/* Visual Dashboard Mockup */}
              <div className="rounded-2xl bg-[#050505] border border-white/10 p-4 space-y-3">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-white/40 uppercase tracking-widest font-bold">Curva de Escala & ROAS</span>
                  <span className="text-emerald-400 font-black">+240% ROI</span>
                </div>
                <div className="h-24 relative flex items-end pt-4 border-b border-white/10">
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 200 70" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="goldArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,62 Q40,55 75,38 T145,20 T200,6 L200,70 L0,70 Z"
                      fill="url(#goldArea)"
                    />
                    <path
                      d="M0,62 Q40,55 75,38 T145,20 T200,6"
                      fill="none"
                      stroke="#D4AF37"
                      strokeWidth="2.5"
                    />
                    <circle cx="75" cy="38" r="3.5" fill="#D4AF37" />
                    <circle cx="145" cy="20" r="3.5" fill="#D4AF37" />
                    <circle cx="200" cy="6" r="4" fill="#ffffff" />
                  </svg>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="bg-white/[0.03] rounded-lg px-2.5 py-1.5 flex justify-between items-center text-[10px]">
                    <span className="text-white/40">Meta Ads</span>
                    <span className="text-white font-bold">Testes &amp; Escala</span>
                  </div>
                  <div className="bg-white/[0.03] rounded-lg px-2.5 py-1.5 flex justify-between items-center text-[10px]">
                    <span className="text-white/40">Google Ads</span>
                    <span className="text-[#D4AF37] font-bold">Alta Intenção</span>
                  </div>
                </div>
              </div>

              {/* Title & Description */}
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

              {/* Visible Deliverables List */}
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
              onClick={() => setIsIcpModalOpen(true)}
              className="relative z-10 mt-7 w-full py-3.5 px-4 rounded-xl bg-white/[0.04] hover:bg-[#D4AF37] text-white hover:text-black border border-white/10 hover:border-[#D4AF37] font-black text-[10px] uppercase tracking-widest transition-all duration-150 active:scale-[0.98] flex items-center justify-between cursor-pointer"
            >
              <span>Escalar Aquisição</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Pillar 2: Automações com IA */}
          <div className="group relative rounded-3xl bg-gradient-to-b from-[#0C0C0C] to-[#070707] border border-white/10 hover:border-[#D4AF37]/35 transition-colors duration-200 p-7 flex flex-col justify-between overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/[0.06] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between">
                <div className="h-11 w-11 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/25 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 px-3 py-1 rounded-full">
                  Pilar 02 · Velocidade
                </span>
              </div>

              {/* Visual Workflow Mockup */}
              <div className="rounded-2xl bg-[#050505] border border-white/10 p-3.5 space-y-2">
                <div className="bg-white/[0.03] border border-white/10 rounded-xl px-3 py-2 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Zap className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span className="text-[11px] font-semibold text-white/80">1. Lead entra pela LP / Anúncio</span>
                  </div>
                  <span className="text-[9px] font-bold text-white/40">0.0s</span>
                </div>
                <div className="bg-[#D4AF37]/10 border border-[#D4AF37]/25 rounded-xl px-3 py-2 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Bot className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span className="text-[11px] font-bold text-[#D4AF37]">2. IA Qualifica & Tira Dúvidas</span>
                  </div>
                  <span className="text-[9px] font-black text-[#D4AF37]">6s · 24/7</span>
                </div>
                <div className="bg-white/[0.03] border border-white/10 rounded-xl px-3 py-2 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Database className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-[11px] font-semibold text-white/80">3. Reunião / Venda no CRM</span>
                  </div>
                  <span className="text-[9px] font-bold text-emerald-400">Sync</span>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] mb-1">
                  Eficiência Comercial 24/7
                </p>
                <h3 className="text-xl font-black text-white uppercase tracking-tight mb-2">
                  Automações & CRM com IA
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
              onClick={() => setIsIcpModalOpen(true)}
              className="relative z-10 mt-7 w-full py-3.5 px-4 rounded-xl bg-white/[0.04] hover:bg-[#D4AF37] text-white hover:text-black border border-white/10 hover:border-[#D4AF37] font-black text-[10px] uppercase tracking-widest transition-all duration-150 active:scale-[0.98] flex items-center justify-between cursor-pointer"
            >
              <span>Automatizar Atendimento</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Pillar 3: Web Design & SEO */}
          <div className="group relative rounded-3xl bg-gradient-to-b from-[#0C0C0C] to-[#070707] border border-white/10 hover:border-[#D4AF37]/35 transition-colors duration-200 p-7 flex flex-col justify-between overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/[0.06] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between">
                <div className="h-11 w-11 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/25 flex items-center justify-center">
                  <Layers className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 px-3 py-1 rounded-full">
                  Pilar 03 · Conversão
                </span>
              </div>

              {/* Visual Conversion Comparison Mockup */}
              <div className="rounded-2xl bg-[#050505] border border-white/10 p-4 space-y-3">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-white/40 uppercase tracking-widest font-bold">Performance de Página</span>
                  <span className="text-[#D4AF37] font-black">99/100 Speed</span>
                </div>
                <div className="space-y-2.5 pt-1">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px]">
                      <span className="text-white/40">LP Comum do Mercado</span>
                      <span className="text-white/40 font-bold">8% a 11% Conv.</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full w-[28%] bg-white/20 rounded-full" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px]">
                      <span className="text-white font-bold">LP Engenharia Tríade</span>
                      <span className="text-[#D4AF37] font-black">28% a 38% Conv.</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full w-[88%] bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] rounded-full shadow-[0_0_12px_#D4AF37]" />
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-1 text-[10px] text-white/50 border-t border-white/5">
                  <span className="flex items-center gap-1">
                    <Search className="w-3 h-3 text-[#D4AF37]" /> SEO & Google Meu Negócio
                  </span>
                  <span className="text-white/80 font-bold">Incluso</span>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] mb-1">
                  Conversão & Autoridade
                </p>
                <h3 className="text-xl font-black text-white uppercase tracking-tight mb-2">
                  Web Design & SEO Local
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
              className="relative z-10 mt-7 w-full py-3.5 px-4 rounded-xl bg-white/[0.04] hover:bg-[#D4AF37] text-white hover:text-black border border-white/10 hover:border-[#D4AF37] font-black text-[10px] uppercase tracking-widest transition-all duration-150 active:scale-[0.98] flex items-center justify-between cursor-pointer"
            >
              <span>Ver LPs Construídas</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          DOBRA 3: VITRINE REAL DE ENTREGAS / PORTFÓLIO DE LPS & SAAS
         ===================================================================== */}
      <section id="portfolio" className="py-20 md:py-24 px-6 relative max-w-6xl mx-auto border-t border-white/5">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 bg-white/5 px-3.5 py-1.5 rounded-full border border-white/10">
              <Layers className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-black">
                Tríade Archive // Projetos Reais
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white leading-none">
              LPs & Sistemas <span className="text-[#D4AF37]">Que Convertem</span>
            </h2>
            <p className="text-white/45 text-xs md:text-sm max-w-xl leading-relaxed">
              Passe o mouse sobre os projetos (ou clique para abrir a página completa) e veja o nível de engenharia visual e copy que entregamos em cada operação.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {PORTFOLIO_FILTERS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setPortfolioFilter(tab.id);
                  setShowAllMobile(false);
                }}
                className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all duration-150 active:scale-[0.97] cursor-pointer ${
                  portfolioFilter === tab.id
                    ? "bg-[#D4AF37] text-black border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.25)]"
                    : "bg-white/[0.03] text-white/50 border-white/10 hover:text-white hover:border-white/25"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid with Auto-Scroll on Hover inside macOS Frame */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPortfolio.map((item, idx) => (
            <PortfolioCard
              key={item.id}
              item={item}
              onSelect={(proj) => setSelectedPortfolio(proj)}
              className={idx >= 3 && !showAllMobile ? "hidden md:flex" : "flex"}
            />
          ))}
        </div>

        {/* Mobile Expand/Collapse Toggle */}
        {filteredPortfolio.length > 3 && (
          <div className="mt-8 text-center md:hidden">
            <button
              onClick={() => setShowAllMobile((prev) => !prev)}
              className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-[#D4AF37]/30 text-[#D4AF37] px-6 py-3.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all active:scale-[0.97] cursor-pointer"
            >
              {showAllMobile
                ? "Minimizar Portfólio"
                : `Ver Todos os Projetos (+${filteredPortfolio.length - 3})`}
            </button>
          </div>
        )}
      </section>

      {/* =====================================================================
          DOBRA 4: O QUE DIZEM (PRINTS DE RESULTADOS & BASTIDORES — ANTES DO FAQ)
         ===================================================================== */}
      <section id="cases" className="py-20 md:py-24 px-6 relative max-w-6xl mx-auto border-t border-white/5">
        <div className="text-center mb-14 space-y-3.5">
          <div className="inline-flex items-center gap-2 bg-white/5 px-3.5 py-1.5 rounded-full border border-white/10">
            <MessageSquareCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-[10px] uppercase tracking-widest text-white/60 font-bold">
              Bastidores & Prints Reais
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">
            O Que <span className="text-[#D4AF37]">Dizem</span> Nossos Parceiros
          </h2>
          <p className="text-white/45 text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
            Contra números e agenda cheia não há argumentos. Veja os prints de performance e o feedback direto no WhatsApp de quem escalou com a Tríade.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PROOF_PRINTS.map((item, idx) => (
            <div
              key={idx}
              className="rounded-3xl bg-[#0A0A0A] border border-white/10 hover:border-[#D4AF37]/30 transition-colors p-6 flex flex-col justify-between gap-6"
            >
              {/* Top Verified Metrics Print Box */}
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[9px] font-black uppercase tracking-widest text-[#D4AF37]">
                    {item.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-black text-black bg-[#D4AF37] px-2.5 py-0.5 rounded-full">
                    {item.highlightMetric}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-black text-white uppercase tracking-tight">{item.niche}</h3>
                  <p className="text-[10px] text-white/40 uppercase tracking-widest">{item.period}</p>
                </div>

                {/* Dashboard Print Strip */}
                <div className="grid grid-cols-3 gap-2 bg-[#050505] border border-white/10 rounded-2xl p-3">
                  {item.stats.map((st) => (
                    <div key={st.label} className="space-y-0.5">
                      <span className="text-[8px] uppercase tracking-wider text-white/40 block">
                        {st.label}
                      </span>
                      <span className="text-xs font-black text-white block">{st.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Simulated WhatsApp Print Bubble */}
              <div className="rounded-2xl bg-[#0F1412] border border-emerald-500/20 p-4 space-y-2.5 relative">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="text-[10px] font-bold text-emerald-300/90 uppercase tracking-wider">
                      {item.chatSender}
                    </span>
                  </div>
                  <span className="text-[9px] text-white/30 font-mono">WhatsApp · {item.chatTime}</span>
                </div>

                <div className="space-y-2">
                  {item.chatMessages.map((msg, mIdx) => (
                    <div
                      key={mIdx}
                      className="bg-[#17211D] border border-emerald-500/10 rounded-xl rounded-tl-sm px-3.5 py-2.5 text-xs text-white/85 leading-relaxed"
                    >
                      "{msg}"
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-end gap-1 text-[9px] text-emerald-400/70 font-semibold pt-0.5">
                  <ShieldCheck className="w-3 h-3" /> Resultado Verificado pela Operação
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Condição Exclusiva logo abaixo dos prints/depoimentos */}
        <PromoOfferBanner onPromoClick={() => setIsIcpModalOpen(true)} />
      </section>

      {/* =====================================================================
          DOBRA 5: PERGUNTAS FREQUENTES (FAQ)
         ===================================================================== */}
      <div id="faq" className="border-t border-white/5 py-10 relative overflow-hidden">
        <FAQ
          title="Frequentes"
          subtitle="Tire suas Dúvidas"
          categories={{
            investimento: "Investimento & Escala",
            tecnologia: "LPs & Automação IA",
            sobre: "Sobre a Tríade",
          }}
          faqData={{
            investimento: [
              {
                question: "Qual o investimento mínimo mensal recomendado em anúncios?",
                answer:
                  "Para gerarmos dados estatísticos e escala consistente com retorno real, recomendamos uma verba mínima a partir de R$ 1.500/mês paga diretamente nas plataformas (Meta Ads / Google Ads), além do fee operacional da Tríade.",
              },
              {
                question: "Como funciona a condição de 50% OFF no primeiro mês?",
                answer:
                  "Para empresas aprovadas no nosso Filtro de Escala, reduzimos nossos honorários pela metade nos primeiros 30 dias e entregamos uma análise completa da sua conta de anúncios e funil sem custo adicional, para que o próprio ROI da operação pague a continuidade.",
              },
            ],
            tecnologia: [
              {
                question: "Além do tráfego, vocês mesmos desenvolvem as Landing Pages?",
                answer:
                  "Sim! Diferente de agências tradicionais que usam templates lentos, construímos Landing Pages proprietárias em código moderno (React, Next.js e Tailwind) com carregamento abaixo de 1.2s e foco total em conversão.",
              },
              {
                question: "Como funcionam os Agentes de IA no WhatsApp?",
                answer:
                  "Integramos seu WhatsApp ao CRM com agentes treinados especificamente na sua oferta. Eles respondem em menos de 10 segundos 24 horas por dia, tiram dúvidas técnicas, filtram curiosos e entregam o lead qualificado ou agendado para você.",
              },
            ],
            sobre: [
              {
                question: "Vocês atendem negócios que estão começando do zero absoluto?",
                answer:
                  "Nosso foco é acelerar operações que já possuem um serviço, clínica, escritório ou produto validado e precisam de uma estrutura profissional de aquisição, página de alta conversão e atendimento automatizado.",
              },
              {
                question: "Quem vai cuidar da minha conta no dia a dia?",
                answer:
                  "Sua operação é acompanhada diretamente pelos sócios-fundadores (Rodrigo Sousa na performance/arquitetura e Ana Beatriz na estratégia criativa/copy), garantindo execução sênior do início ao fim.",
              },
            ],
          }}
        />
      </div>

      {/* =====================================================================
          DOBRA 6: LIDERANÇA (DEPOIS DO FAQ)
         ===================================================================== */}
      <TeamSectionBlock />

      {/* =====================================================================
          DOBRA 7: INTEGRAÇÕES (FLOW 2026) & FOOTER
         ===================================================================== */}
      <section className="py-20 px-6 relative max-w-4xl mx-auto border-t border-white/5">
        <div className="flex flex-col items-center justify-center text-center space-y-3.5 mb-12 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] bg-[#D4AF37]/5 blur-[80px] rounded-full pointer-events-none" />
          <div className="inline-flex items-center gap-2 bg-white/5 px-3.5 py-1.5 rounded-full border border-white/10 relative z-10">
            <Database className="w-3 h-3 text-[#D4AF37]" />
            <span className="text-[10px] uppercase tracking-widest text-white/50 font-bold">Stack & Flow 2026</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter text-white relative z-10">
            Conectado à Sua <span className="text-[#D4AF37]">Operação</span>
          </h2>
          <p className="text-white/45 text-xs md:text-sm max-w-md relative z-10 leading-relaxed">
            Integramos toda a sua esteira de aquisição e vendas com as ferramentas mais rápidas e confiáveis do mercado.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            "Meta Ads Suite",
            "Google Analytics 4",
            "ActiveCampaign",
            "Evolution API",
            "n8n Workflows",
            "Stripe & Asaas",
            "Figma & React",
            "Vercel Edge",
          ].map((item) => (
            <div
              key={item}
              className="bg-white/[0.03] border border-white/10 rounded-xl p-4 flex items-center justify-center text-xs text-white/60 uppercase tracking-widest font-bold hover:border-[#D4AF37]/30 hover:text-white transition-colors text-center"
            >
              {item}
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <button
            onClick={() => setIsIcpModalOpen(true)}
            className="inline-flex items-center gap-3 bg-white/5 hover:bg-[#D4AF37] text-[#D4AF37] hover:text-black border border-[#D4AF37]/30 hover:border-[#D4AF37] px-8 py-4 rounded-full text-xs uppercase tracking-widest font-black transition-all duration-150 active:scale-[0.97] cursor-pointer"
          >
            Iniciar Diagnóstico de Escala <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-6 text-center text-[11px] text-white/35">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <img src={TRIADE_LOGO} alt="Tríade Studio" className="w-6 h-6 object-contain opacity-70" />
            <span className="font-bold uppercase tracking-widest text-white/50">Tríade Studio</span>
          </div>
          <p className="uppercase tracking-widest text-[10px]">
            © 2026 Tríade Studio · Organização da ROI · Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
