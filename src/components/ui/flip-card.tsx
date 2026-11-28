'use client';

import { cn } from '../../lib/utils';
import { ArrowRight, Code2, Rocket, Zap } from 'lucide-react';
import { useState } from 'react';

export interface CardFlipProps {
  title?: string;
  subtitle?: string;
  description?: string;
  features?: string[];
  color?: string;
  onClickAction?: () => void;
}

export default function CardFlip({
  title = 'Build MVPs Fast',
  subtitle = 'Launch your idea in record time',
  description = 'Copy, paste, customize—and launch your MVP faster than ever with our developer-first component library.',
  features = [
    'Copy & Paste Ready',
    'Developer-First',
    'MVP Optimized',
    'Zero Setup Required',
  ],
  color = '#D4AF37',
  onClickAction
}: CardFlipProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      style={{
        ['--primary' as any]: color ?? '#D4AF37',
      }}
      className="group relative h-full w-full [perspective:2000px] cursor-pointer"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div
        className={cn(
          'relative h-full w-full',
          '[transform-style:preserve-3d]',
          'transition-all duration-700',
          isFlipped
            ? '[transform:rotateY(180deg)]'
            : '[transform:rotateY(0deg)]',
        )}
      >
        {/* Front of card */}
        <div
          className={cn(
            'absolute inset-0 h-full w-full',
            '[transform:rotateY(0deg)] [backface-visibility:hidden]',
            'overflow-hidden rounded-3xl',
            'bg-[#0A0A0A]',
            'border border-white/10',
            'shadow-2xl',
            'transition-all duration-700',
            'group-hover:border-[#D4AF37]/30',
            isFlipped ? 'opacity-0' : 'opacity-100',
          )}
        >
          {/* Background gradient effect */}
          <div className="from-[#D4AF37]/5 absolute inset-0 bg-gradient-to-br via-transparent to-white/5" />

          {/* Animated code blocks / Visual Section */}
          <div className="absolute inset-x-0 top-0 h-[60%] flex items-center justify-center">
            <div className="relative flex h-[100px] w-[200px] flex-col items-center justify-center gap-2">
              {/* Code blocks animation */}
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    'h-2 rounded-sm',
                    'from-[#D4AF37]/20 via-[#D4AF37]/30 to-[#D4AF37]/20 bg-gradient-to-r',
                    'animate-[slideIn_2s_ease-in-out_infinite]',
                    'opacity-0',
                  )}
                  style={{
                    width: `${60 + Math.random() * 40}%`,
                    animationDelay: `${i * 0.2}s`,
                    marginLeft: `${Math.random() * 20}%`,
                  }}
                />
              ))}

              {/* Central icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className={cn(
                    'h-14 w-14 rounded-2xl',
                    'from-[#D4AF37] via-[#D4AF37]/90 to-[#996515] bg-gradient-to-br',
                    'flex items-center justify-center',
                    'shadow-[#D4AF37]/25 shadow-xl',
                    'transition-all duration-500 group-hover:scale-110 group-hover:rotate-12',
                  )}
                >
                    {title.includes('Performance') && <Zap className="h-7 w-7 text-black" />}
                    {title.includes('Automação') && <Rocket className="h-7 w-7 text-black" />}
                    {title.includes('Design') && <Layers className="h-7 w-7 text-black" />}
                    {!title.includes('Performance') && !title.includes('Automação') && !title.includes('Design') && <Rocket className="h-7 w-7 text-black" />}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom content */}
          <div className="absolute right-0 bottom-0 left-0 p-8">
            <div className="flex items-center justify-between gap-3">
              <div className="space-y-2">
                <h3 className="text-xl leading-snug font-black tracking-tighter text-white uppercase transition-all duration-500 ease-out group-hover:translate-y-[-4px]">
                  {title}
                </h3>
                <p className="line-clamp-2 text-xs tracking-tight text-white/40 transition-all delay-[50ms] duration-500 ease-out group-hover:translate-y-[-4px] uppercase font-bold tracking-widest">
                  {subtitle}
                </p>
              </div>
              <div className="group/icon relative">
                <div
                  className={cn(
                    'absolute inset-[-8px] rounded-lg transition-opacity duration-300',
                    'from-[#D4AF37]/20 via-[#D4AF37]/10 bg-gradient-to-br to-transparent',
                    'opacity-0 group-hover/icon:opacity-100',
                  )}
                />
                <ArrowRight className="text-[#D4AF37] relative z-10 h-5 w-5 transition-all duration-300 group-hover/icon:scale-110 group-hover/icon:translate-x-1" />
              </div>
            </div>
          </div>
        </div>

        {/* Back of card */}
        <div
          className={cn(
            'absolute inset-0 h-full w-full',
            '[transform:rotateY(180deg)] [backface-visibility:hidden]',
            'rounded-3xl p-8',
            'bg-[#0A0A0A]',
            'border border-[#D4AF37]/20',
            'shadow-2xl',
            'flex flex-col',
            'transition-all duration-700',
            'group-hover:border-[#D4AF37]/40',
            !isFlipped ? 'opacity-0' : 'opacity-100',
          )}
        >
          {/* Background gradient */}
          <div className="from-[#D4AF37]/5 absolute inset-0 rounded-3xl bg-gradient-to-br via-transparent to-white/5" />

          <div className="relative z-10 flex-1 space-y-6">
            <div className="space-y-3">
              <div className="mb-4 flex items-center gap-3">
                <div className="from-[#D4AF37] via-[#D4AF37]/90 to-[#996515] flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br">
                  <Code2 className="h-5 w-5 text-black" />
                </div>
                <h3 className="text-xl leading-snug font-black tracking-tighter text-white uppercase">
                  {title}
                </h3>
              </div>
              <p className="text-xs text-white/60 leading-relaxed font-medium">
                {description}
              </p>
            </div>

            <div className="space-y-3.5 pt-2">
              {features.map((feature, index) => {
                return (
                  <div
                    key={feature}
                    className="flex items-center gap-3 text-xs text-white/50 transition-all duration-500"
                    style={{
                      transform: isFlipped
                        ? 'translateX(0)'
                        : 'translateX(-10px)',
                      opacity: isFlipped ? 1 : 0,
                      transitionDelay: `${index * 100 + 200}ms`,
                    }}
                  >
                    <div className="bg-[#D4AF37]/10 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/20">
                      <Zap className="text-[#D4AF37] h-3 w-3 fill-[#D4AF37]" />
                    </div>
                    <span className="font-bold uppercase tracking-widest text-[9px]">{feature}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative z-10 mt-auto border-t border-white/5 pt-6">
            <div
              onClick={(e) => {
                e.stopPropagation();
                if (onClickAction) onClickAction();
              }}
              className={cn(
                'group/start relative',
                'flex items-center justify-between',
                'rounded-xl p-3',
                'transition-all duration-300',
                'bg-white/5',
                'hover:bg-[#D4AF37]/10',
                'hover:scale-[1.02] hover:cursor-pointer',
                'hover:border-[#D4AF37]/20 border border-transparent',
              )}
            >
              <span className="group-hover/start:text-[#D4AF37] text-[10px] font-black uppercase tracking-widest text-white transition-colors duration-300">
                Solicitar Diagnóstico
              </span>
              <div className="group/icon relative">
                <div
                  className={cn(
                    'absolute inset-[-6px] rounded-lg transition-all duration-300',
                    'from-[#D4AF37]/20 via-[#D4AF37]/10 bg-gradient-to-br to-transparent',
                    'scale-90 opacity-0 group-hover/start:scale-100 group-hover/start:opacity-100',
                  )}
                />
                <ArrowRight className="text-[#D4AF37] relative z-10 h-4 w-4 transition-all duration-300 group-hover/start:translate-x-1" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideIn {
          0% {
            transform: translateX(-100px);
            opacity: 0;
          }
          50% {
            transform: translateX(0);
            opacity: 0.8;
          }
          100% {
            transform: translateX(100px);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

// Mock Layers icon for the local scope if missing
const Layers = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
    </svg>
);
