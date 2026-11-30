import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { useRef, useState } from "react";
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
  Target,
  TrendingUp,
  Triangle,
  Zap,
  ShieldCheck,
  Eye,
} from "lucide-react";
import { FAQ } from "./components/ui/faq-tabs";
import { GlowingButton } from "./components/ui/glowing-button";
import { TeamSectionBlock, PromoOfferBanner } from "./components/ui/team-section";
import { EcosystemSection } from "./components/ui/ecosystem-section";
import { BottomSheet } from "./components/ui/bottom-sheet";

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
  const [showMobileDock, setShowMobileDock] = useState(false);
  const [selectedEcoPillar, setSelectedEcoPillar] = useState<number | null>(null);
  const [icpForm, setIcpForm] = useState({ empresa: "", faturamento: "", verba: "" });
  const [icpError, setIcpError] = useState("");

  const heroRef = useRef<HTMLElement>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const topBarScaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    const shouldShow = latest > 280;
    setShowMobileDock((prev) => (prev === shouldShow ? prev : shouldShow));
  });

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroPhotoScale = useTransform(heroScroll, [0, 1], [1, 1.08]);
  const heroPhotoOpacity = useTransform(heroScroll, [0, 0.85], [0.36, 0.06]);
  const heroStageScale = useTransform(heroScroll, [0, 1], [1, 0.94]);
  const heroStageOpacity = useTransform(heroScroll, [0, 0.9], [1, 0.32]);
  const heroStageY = useTransform(heroScroll, [0, 1], [0, 28]);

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
      {/* Top Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX: topBarScaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#996515] via-[#D4AF37] to-[#F3E5AB] origin-left z-[120] pointer-events-none"
      />

      {/* Ambient background glow effects */}
      <div className="absolute top-[-15%] left-1/2 -translate-x-1/2 w-[780px] h-[460px] bg-[#D4AF37]/5 blur-[130px] rounded-full pointer-events-none z-0" />
      <div className="absolute top-[35%] right-[-10%] w-[520px] h-[520px] bg-white/[0.03] blur-[130px] rounded-full pointer-events-none z-0" />

      {/* Hero Background Photo with Scroll Depth */}
      <motion.div
        style={{
          opacity: heroPhotoOpacity,
          scale: heroPhotoScale,
          maskImage: "linear-gradient(180deg, transparent 0%, black 12%, black 58%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(180deg, transparent 0%, black 12%, black 58%, transparent 100%)",
        }}
        className="absolute top-0 left-0 w-full h-[105svh] z-[1] overflow-hidden pointer-events-none origin-top"
      >
        <img
          src="./casaco.png"
          alt="Rodrigo Sousa Background"
          className="w-full h-full object-cover object-[center_18%] mix-blend-luminosity"
        />
      </motion.div>

      {/* Portfolio Archive Sheet (Swipeable on Mobile, Centered on Desktop) */}
      <BottomSheet
        isOpen={isPortfolioModalOpen}
        onClose={() => setIsPortfolioModalOpen(false)}
        maxWidthClass="sm:max-w-6xl"
        zIndexClass="z-[205]"
        ariaLabel="Explorar Portfólio Tríade Studio"
      >
        <div className="p-5 sm:p-8">
          <div className="text-center space-y-3 mb-7">
            <span className="inline-flex items-center gap-2 text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest bg-white/5 px-3.5 py-1.5 rounded-full border border-white/10">
              Tríade Archive // Projetos Reais
            </span>
            <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tighter text-white">
              Nossas <span className="text-[#D4AF37]">Entregas</span>
            </h3>
            <p className="text-white/45 text-xs max-w-xl mx-auto">
              Toque em qualquer projeto para inspecionar a página completa.
            </p>

            <div className="flex flex-wrap justify-center gap-2 pt-2">
              {PORTFOLIO_FILTERS.map((tab) => {
                const isSelected = portfolioFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setPortfolioFilter(tab.id);
                      setShowAllMobile(false);
                    }}
                    className={`relative px-3.5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border transition-colors duration-150 active:scale-[0.97] cursor-pointer ${
                      isSelected
                        ? "text-black border-[#D4AF37]"
                        : "bg-white/[0.03] text-white/50 border-white/10 hover:text-white"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="portfolio-modal-tab-pill"
                        transition={{ type: "spring", duration: 0.34, bounce: 0.14 }}
                        className="absolute inset-0 rounded-full bg-[#D4AF37]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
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
                type="button"
                onClick={() => setShowAllMobile((prev) => !prev)}
                className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-[#D4AF37]/30 text-[#D4AF37] px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all active:scale-[0.97] cursor-pointer"
              >
                {showAllMobile
                  ? "Minimizar Projetos"
                  : `Ver Todos os Projetos (+${filteredPortfolio.length - 3})`}
              </button>
            </div>
          )}
        </div>
      </BottomSheet>

      {/* Lightbox Sheet for Full LP Inspection */}
      <BottomSheet
        isOpen={Boolean(selectedPortfolio)}
        onClose={() => setSelectedPortfolio(null)}
        maxWidthClass="sm:max-w-5xl"
        zIndexClass="z-[230]"
        ariaLabel={selectedPortfolio?.name ?? "Visualização de Projeto"}
      >
        {selectedPortfolio && (
          <div className="flex flex-col">
            {/* Sheet Header Bar */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-white/10 bg-[#111] pr-14 sm:pr-16">
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                </div>
                <div className="hidden sm:block h-4 w-px bg-white/10 mx-1" />
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] block">
                    {selectedPortfolio.type}
                  </span>
                  <h4 className="text-sm font-black text-white uppercase tracking-tight">
                    {selectedPortfolio.name}
                  </h4>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedPortfolio(null);
                  setIsIcpModalOpen(true);
                }}
                className="inline-flex items-center gap-2 bg-[#D4AF37] hover:bg-[#c29d2f] active:scale-[0.97] text-black font-black text-[10px] uppercase tracking-widest px-4 py-2 rounded-full transition-all duration-150 cursor-pointer shrink-0"
              >
                <span>Quero assim</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Scrollable Full LP Preview */}
            <div className="bg-black p-4 md:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4 bg-[#111] border border-white/10 rounded-2xl p-4">
                <p className="text-xs text-white/75 max-w-2xl leading-relaxed">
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
          </div>
        )}
      </BottomSheet>

      {/* ICP Qualification Sheet */}
      <BottomSheet
        isOpen={isIcpModalOpen}
        onClose={() => setIsIcpModalOpen(false)}
        maxWidthClass="sm:max-w-lg"
        zIndexClass="z-[240]"
        ariaLabel="Aplicar para Diagnóstico"
      >
        <div className="p-6 sm:p-8">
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
                className="w-full bg-white/5 border border-white/10 rounded-xl p-3.5 text-white text-base sm:text-sm focus:outline-none focus:border-[#D4AF37]/60 transition-colors"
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
                className="w-full bg-[#111] border border-white/10 rounded-xl p-3.5 text-white text-base sm:text-sm focus:outline-none focus:border-[#D4AF37]/60 transition-colors appearance-none"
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
                className="w-full bg-[#111] border border-[#D4AF37]/30 rounded-xl p-3.5 text-white text-base sm:text-sm focus:outline-none focus:border-[#D4AF37] transition-colors appearance-none"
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
              className="w-full mt-4 py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#996515] text-black font-black uppercase tracking-widest text-xs hover:brightness-110 active:scale-[0.97] transition-all duration-150 flex items-center justify-center gap-2.5 cursor-pointer"
            >
              Falar com Estrategista no WhatsApp <ArrowRight className="w-4 h-4" />
            </button>
            {icpError && <p className="text-red-400 text-xs text-center mt-2">{icpError}</p>}
          </form>
        </div>
      </BottomSheet>

      {/* Header */}
      <header className="flex justify-between items-center px-4 md:px-8 py-3.5 md:py-5 relative z-50 w-full max-w-7xl mx-auto">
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
          DOBRA 1: HERO SECTION (True 3-Column Architectural Grid — Zero Overlap)
         ===================================================================== */}
      <section
        ref={heroRef}
        id="home"
        className="relative pt-2 md:pt-6 pb-8 md:pb-12 px-4 sm:px-6 max-w-[1420px] mx-auto flex flex-col justify-center min-h-[68svh]"
      >
        <motion.div
          style={{
            scale: heroStageScale,
            opacity: heroStageOpacity,
            y: heroStageY,
          }}
          className="w-full grid grid-cols-1 xl:grid-cols-[232px_minmax(0,1fr)_252px] items-center gap-6 xl:gap-5 origin-top"
        >
          {/* CENTER COLUMN (Order 1 on Mobile/Tablet, Order 2 on xl Desktop) */}
          <div className="order-1 xl:order-2 flex flex-col items-center text-center min-w-0">
            {/* Top Authority Pill */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-2 bg-white/[0.04] border border-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full mb-5 relative z-10"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/70">
                Tráfego Pago · Automações IA · LPs de Alta Conversão
              </span>
            </motion.div>

            {/* Lead Element: Main Title with fluid clamp() so it never collides */}
            <motion.h1
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              className="text-[clamp(2.75rem,7vw,5.75rem)] xl:text-[clamp(3.75rem,5.1vw,5.9rem)] font-black tracking-[-0.04em] uppercase text-center leading-[0.88] text-white drop-shadow-[0_0_50px_rgba(255,255,255,0.08)] relative z-10 w-full"
            >
              ORGANIZAÇÃO <br />
              DA <span className="text-[#D4AF37]">ROI</span>
            </motion.h1>

            {/* Support Element: Subtitle & CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
              className="mt-5 md:mt-7 flex flex-col items-center gap-5 md:gap-6 relative z-10 max-w-xl px-2"
            >
              <p className="text-white/65 text-sm md:text-base leading-relaxed">
                Unimos aquisição paga baseada em dados, Landing Pages engenheiradas para converter e agentes de IA no WhatsApp para transformar cliques em lucro previsível.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setIsIcpModalOpen(true)}
                  className="w-full sm:w-auto justify-center bg-white text-black px-7 py-3.5 rounded-xl font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-gray-200 active:scale-[0.97] transition-all duration-150 shadow-[0_0_30px_rgba(255,255,255,0.15)] cursor-pointer"
                >
                  Solicitar Diagnóstico <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPortfolioModalOpen(true)}
                  className="w-full sm:w-auto justify-center bg-white/[0.05] border border-white/15 text-white px-7 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-white/10 hover:border-[#D4AF37]/40 active:scale-[0.97] transition-all duration-150 flex items-center gap-2 cursor-pointer"
                >
                  Ver LPs &amp; Projetos <Eye className="w-4 h-4 text-[#D4AF37]" />
                </button>
              </div>
            </motion.div>

            {/* Interactive Bridge Pills: Clicking any jumps to Fold 2 and opens that exact module */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.22 }}
              className="mt-7 md:mt-9 flex flex-wrap justify-center gap-2 max-w-2xl relative z-10"
            >
              {[
                { label: "01 · Escala Criativa (Meta & Google)", pillar: 0 },
                { label: "02 · Agentes CRM IA (Resposta 6s)", pillar: 1 },
                { label: "03 · LPs High-Speed & SEO Local", pillar: 2 },
              ].map((item) => (
                <a
                  key={item.label}
                  href="#services"
                  onClick={() => setSelectedEcoPillar(item.pillar)}
                  className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-[10px] sm:text-[11px] text-white/65 flex items-center gap-2 hover:border-[#D4AF37]/50 hover:text-white active:scale-[0.97] transition-all duration-150 uppercase tracking-wider font-bold cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  {item.label}
                </a>
              ))}
            </motion.div>
          </div>

          {/* LEFT RAIL (Order 2 on Mobile/Tablet, Order 1 on xl Desktop) */}
          <div className="order-2 xl:order-1 w-full max-w-md xl:max-w-none mx-auto grid grid-cols-1 sm:grid-cols-2 xl:flex xl:flex-col gap-3.5 relative z-20">
            {/* Top Left Card: Portfolio Popup Trigger */}
            <motion.button
              type="button"
              onClick={() => setIsPortfolioModalOpen(true)}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14, ease: [0.23, 1, 0.32, 1] }}
              className="flex bg-[#0A0A0A]/90 backdrop-blur-xl border border-white/10 p-4 rounded-2xl w-full flex-col gap-2.5 shadow-2xl hover:border-[#D4AF37]/50 active:scale-[0.97] transition-all duration-150 group cursor-pointer text-left"
            >
              <div className="flex justify-between items-center bg-[#121212] px-3 py-2.5 rounded-xl border border-white/5 group-hover:border-[#D4AF37]/20 transition-colors w-full">
                <span className="text-[10px] uppercase text-white/60 tracking-widest font-bold">
                  Explorar Portfólio
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37] group-hover:translate-x-0.5 transition-transform" />
              </div>
              <div className="bg-white/[0.04] px-3 py-2.5 rounded-xl border border-white/10 flex items-center gap-2.5">
                <Layers className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="text-xs font-semibold text-white/80">8+ LPs &amp; SaaS ao Vivo</span>
              </div>
            </motion.button>

            {/* Bottom Left Card: Aquisição */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="flex bg-[#0A0A0A]/90 backdrop-blur-xl border border-white/10 p-4 rounded-2xl w-full flex-col gap-3 shadow-2xl"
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

          {/* RIGHT RAIL (Order 3 on all viewports) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="order-3 flex flex-col gap-3.5 z-20 w-full max-w-md xl:max-w-none mx-auto"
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
                    <span className="text-white/50 uppercase tracking-widest">Retenção &amp; ROI</span>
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

            <div className="marquee-wrap relative overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0A]/90 py-3.5 backdrop-blur-xl">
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
        </motion.div>
      </section>

      {/* =====================================================================
          DOBRA 2: NOSSO ECOSSISTEMA (Velocity Seam + Interactive Command Stage)
         ===================================================================== */}
      <EcosystemSection
        onDiagnosticClick={() => setIsIcpModalOpen(true)}
        activePillarExternal={selectedEcoPillar}
      />

      {/* =====================================================================
          DOBRA 3: VITRINE REAL DE ENTREGAS / PORTFÓLIO DE LPS & SAAS
         ===================================================================== */}
      <section id="portfolio" className="py-10 md:py-14 px-6 relative max-w-6xl mx-auto border-t border-white/5">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-5">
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

          {/* Filter Tabs with Spring Pill */}
          <div className="flex flex-wrap gap-2">
            {PORTFOLIO_FILTERS.map((tab) => {
              const isSelected = portfolioFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setPortfolioFilter(tab.id);
                    setShowAllMobile(false);
                  }}
                  className={`relative px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border transition-colors duration-150 active:scale-[0.97] cursor-pointer ${
                    isSelected
                      ? "text-black border-[#D4AF37]"
                      : "bg-white/[0.03] text-white/50 border-white/10 hover:text-white hover:border-white/25"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="portfolio-section-tab-pill"
                      transition={{ type: "spring", duration: 0.35, bounce: 0.14 }}
                      className="absolute inset-0 rounded-full bg-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.25)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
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
      <section id="cases" className="py-10 md:py-14 px-6 relative max-w-6xl mx-auto border-t border-white/5">
        <div className="text-center mb-8 space-y-3">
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
      <div id="faq" className="border-t border-white/5 py-2 relative overflow-hidden">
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
      <section className="py-10 md:py-14 px-6 relative max-w-4xl mx-auto border-t border-white/5">
        <div className="flex flex-col items-center justify-center text-center space-y-3 mb-8 relative">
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

        <div className="mt-9 text-center">
          <button
            onClick={() => setIsIcpModalOpen(true)}
            className="inline-flex items-center gap-3 bg-white/5 hover:bg-[#D4AF37] text-[#D4AF37] hover:text-black border border-[#D4AF37]/30 hover:border-[#D4AF37] px-8 py-4 rounded-full text-xs uppercase tracking-widest font-black transition-all duration-150 active:scale-[0.97] cursor-pointer"
          >
            Iniciar Diagnóstico de Escala <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 pt-8 pb-24 md:pb-8 px-6 text-center text-[11px] text-white/35">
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

      {/* Mobile-First Thumb-Zone Floating Action Dock */}
      <motion.div
        initial={false}
        animate={{
          y: showMobileDock ? 0 : 96,
          opacity: showMobileDock ? 1 : 0,
        }}
        transition={{ duration: 0.32, ease: [0.32, 0.72, 0, 1] }}
        className="md:hidden fixed bottom-0 inset-x-0 z-[100] px-4 safe-bottom pointer-events-none"
      >
        <div className="pointer-events-auto mx-auto max-w-sm rounded-full bg-[#0A0A0A]/90 backdrop-blur-xl border border-white/15 p-1.5 shadow-[0_10px_40px_rgba(0,0,0,0.85)] flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsPortfolioModalOpen(true)}
            className="flex-1 py-3 px-4 rounded-full bg-white/[0.05] active:scale-[0.97] text-white/85 text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-1.5 transition-transform duration-150 cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Portfólio</span>
          </button>
          <button
            type="button"
            onClick={() => setIsIcpModalOpen(true)}
            className="flex-[1.3] py-3 px-4 rounded-full bg-[#D4AF37] active:scale-[0.97] text-black text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-1.5 shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-transform duration-150 cursor-pointer"
          >
            <span>Diagnóstico</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
