import { cn } from "../../lib/utils";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import {
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Twitter,
} from "lucide-react";
import { useState } from "react";

const teamMembers = [
  {
    name: "Rodrigo Sousa",
    initials: "RS",
    role: "CEO & Co-fundador",
    bio: "Especialista em Performance, Aquisição Paga & Diretor de Operações.",
    image: "./casaco.png",
    location: "Brasil",
    skills: ["Google Ads", "Meta Ads", "Arquitetura de ROI"],
    gradient: "from-[#D4AF37]/20 via-[#D4AF37]/5 to-transparent",
    social: {
      twitter: "#",
      linkedin: "#",
      github: "#",
      email: "contato@triadestudio.com.br",
    },
  },
  {
    name: "Ana Beatriz",
    initials: "AB",
    role: "Estrategista & Co-fundadora",
    bio: "Direção Criativa, Posicionamento de Marca & Copywriting de Alta Conversão.",
    image: "",
    location: "Brasil",
    skills: ["Direção Criativa", "Copywriting", "Branding"],
    gradient: "from-[#D4AF37]/20 via-[#D4AF37]/5 to-transparent",
    social: {
      twitter: "#",
      linkedin: "#",
      github: "#",
      email: "contato@triadestudio.com.br",
    },
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: [0.23, 1, 0.32, 1],
    },
  },
};

function TeamMemberCard({ member }: { member: (typeof teamMembers)[0] }) {
  const [isHovered, setIsHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const shouldReduceMotion = useReducedMotion();

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), {
    stiffness: 260,
    damping: 28,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), {
    stiffness: 260,
    damping: 28,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div variants={itemVariants} className="perspective-1000">
      <motion.div
        style={{
          rotateX: shouldReduceMotion ? 0 : rotateX,
          rotateY: shouldReduceMotion ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        className="group relative h-full"
      >
        <Card className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-[#0A0A0A] backdrop-blur-xl transition-colors duration-300 hover:border-[#D4AF37]/30">
          <div
            className={`absolute inset-0 bg-gradient-to-br ${member.gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none`}
          />

          <div className="absolute right-5 top-5 z-10 opacity-40 group-hover:opacity-100 transition-opacity duration-200">
            <Sparkles className="h-4 w-4 text-[#D4AF37]" aria-hidden />
          </div>

          <div className="relative z-10 p-7 flex flex-col items-center text-center">
            {/* Avatar Section */}
            <div className="mb-5 relative">
              <div
                className="absolute -inset-2 rounded-full opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100 pointer-events-none"
                style={{
                  background: "linear-gradient(135deg, rgba(212,175,55,0.28), rgba(212,175,55,0))",
                }}
              />
              <div className="relative h-24 w-24 overflow-hidden rounded-full border border-[#D4AF37]/30 bg-[#0F0F0F] p-1 shadow-[0_0_25px_rgba(212,175,55,0.08)] flex items-center justify-center">
                {member.image && !imgError ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    onError={() => setImgError(true)}
                    className="h-full w-full rounded-full object-cover object-[center_12%] transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="h-full w-full rounded-full bg-gradient-to-br from-[#D4AF37]/25 via-[#141414] to-[#080808] flex items-center justify-center border border-[#D4AF37]/20">
                    <span className="font-black text-2xl tracking-tighter text-[#D4AF37]">
                      {member.initials}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <h3 className="mb-1.5 text-xl font-black tracking-tighter text-white uppercase">
              {member.name}
            </h3>

            <Badge
              variant="secondary"
              className="mb-3 bg-[#D4AF37]/10 text-[9px] font-bold uppercase tracking-[0.24em] text-[#D4AF37] border border-[#D4AF37]/20"
            >
              {member.role}
            </Badge>

            <div className="mb-3 flex items-center justify-center gap-1 text-[10px] uppercase font-bold tracking-widest text-white/40">
              <MapPin className="h-3 w-3 text-[#D4AF37]/70" aria-hidden />
              <span>{member.location}</span>
            </div>

            <p className="mb-5 text-xs font-medium text-white/60 leading-relaxed max-w-xs">
              {member.bio}
            </p>

            {/* Skills */}
            <div className="mb-5 flex flex-wrap justify-center gap-1.5">
              {member.skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="outline"
                  className="border-white/10 bg-white/[0.03] text-[9px] font-bold uppercase tracking-widest text-white/50 group-hover:text-white/80 group-hover:border-white/20 transition-colors"
                >
                  {skill}
                </Badge>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex justify-center gap-2 mt-auto">
              {[
                { icon: Linkedin, label: "LinkedIn" },
                { icon: Twitter, label: "X" },
                { icon: Mail, label: "Email" },
              ].map((social) => (
                <Button
                  key={social.label}
                  size="icon"
                  variant="ghost"
                  aria-label={social.label}
                  className={cn(
                    "h-8 w-8 rounded-full border border-white/10 bg-white/5 text-white/40 transition-all duration-150 active:scale-95",
                    isHovered && "border-white/15",
                    "hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 hover:border-[#D4AF37]/30"
                  )}
                >
                  <social.icon className="h-3.5 w-3.5" aria-hidden />
                </Button>
              ))}
            </div>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}

export function TeamSectionBlock({ onPromoClick }: { onPromoClick?: () => void }) {
  return (
    <section
      aria-labelledby="team-section-heading"
      className="relative w-full overflow-hidden px-6 py-20 md:py-24 border-t border-white/5"
    >
      {/* Clean static ambient glow (off main thread) */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#D4AF37]/10 blur-[150px]" />
        <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-white/5 blur-[150px]" />
      </div>

      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-14 text-center space-y-4">
          <div className="inline-block">
            <Badge
              className="gap-2 bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 backdrop-blur rounded-full px-4 py-1.5 uppercase font-bold tracking-[0.2em] text-[10px]"
              variant="secondary"
            >
              <Sparkles className="h-3 w-3" aria-hidden />
              Nossa Liderança
            </Badge>
          </div>

          <h2
            id="team-section-heading"
            className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white leading-[0.95]"
          >
            Mentes por trás do <span className="text-[#D4AF37]">Sucesso</span>
          </h2>

          <p className="mx-auto max-w-xl text-xs md:text-sm text-white/45 leading-relaxed">
            Operação liderada diretamente pelos fundadores — sem estagiários cuidando da sua verba, com foco obsessivo em ROI e posicionamento premium.
          </p>
        </div>

        {/* Team Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-6 md:gap-8 sm:grid-cols-2 max-w-3xl mx-auto"
        >
          {teamMembers.map((member, index) => (
            <TeamMemberCard key={index} member={member} />
          ))}
        </motion.div>

        {/* PROMO BANNER CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="mt-14 text-center"
        >
          <Card className="inline-flex flex-col items-center gap-5 rounded-[2rem] border border-[#D4AF37]/30 bg-[#080808]/90 px-8 py-9 md:px-14 md:py-10 shadow-[0_0_70px_rgba(212,175,55,0.08)] backdrop-blur-2xl relative overflow-hidden group max-w-2xl w-full">
            <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/10 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center gap-3">
              <Badge className="bg-[#D4AF37] text-black font-black uppercase tracking-[0.2em] text-[10px] px-4 py-1 rounded-full border-0">
                Condição Exclusiva de Entrada
              </Badge>
              <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">
                50% OFF <span className="text-[#D4AF37]">NO 1º MÊS</span>
              </h3>
              <p className="max-w-lg text-xs font-bold uppercase tracking-widest text-white/50 leading-relaxed">
                + Auditoria Completa de Funil & Traqueamento GRATUITA <br />
                <span className="text-white/90">+ 5 Criativos & Copys de Alta Conversão Validados</span> <br />
                <span className="text-[10px] normal-case font-normal text-white/35 mt-1 block">
                  Válido para empresas aprovadas no Filtro de Escala (honorários normais a partir do 2º mês)
                </span>
              </p>
              <Button
                size="lg"
                className="group/btn relative overflow-hidden rounded-full bg-[#D4AF37] hover:bg-[#c29d2f] active:scale-[0.97] px-9 py-4 text-black shadow-xl shadow-[#D4AF37]/20 transition-all duration-150 mt-2 cursor-pointer"
                onClick={onPromoClick}
              >
                <span className="relative font-black uppercase tracking-[0.18em] text-[11px]">
                  Resgatar Condição Agora
                </span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform duration-150" />
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

const Badge = ({ children, className }: { children: React.ReactNode; className?: string; variant?: string }) => (
  <div
    className={cn(
      "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors",
      className
    )}
  >
    {children}
  </div>
);

const Button = ({ children, className, variant, size, ...props }: any) => (
  <button
    className={cn(
      "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
      className
    )}
    {...props}
  >
    {children}
  </button>
);

const Card = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("rounded-xl border border-white/10 bg-black text-card-foreground shadow", className)}>
    {children}
  </div>
);

const ArrowRight = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);
