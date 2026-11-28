"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Star, CheckCircle2 } from "lucide-react";
import { cn } from "../../lib/utils";

interface RatingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (rating: number) => void;
}

export function RatingModal({ isOpen, onClose, onSubmit }: RatingModalProps) {
  const [rating, setRating] = React.useState(0);
  const [hoveredRating, setHoveredRating] = React.useState(0);
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return;
    
    onSubmit(rating);
    setIsSubmitted(true);
    
    // Auto close after success message
    setTimeout(() => {
      onClose();
      // Reset after animation
      setTimeout(() => {
        setIsSubmitted(false);
        setRating(0);
      }, 500);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-[#0A0A0A] border border-white/10 rounded-3xl p-8 shadow-2xl overflow-hidden"
          >
            {/* Background Glow */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#D4AF37]/10 blur-[80px] rounded-full pointer-events-none" />
            
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-white/20 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <h3 className="text-2xl font-black uppercase tracking-tighter text-white">Avaliar <span className="text-[#D4AF37]">Projeto</span></h3>
                    <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Como foi sua experiência com a Tríade Studio?</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="flex justify-center gap-2 py-4">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onMouseEnter={() => setHoveredRating(star)}
                          onMouseLeave={() => setHoveredRating(0)}
                          onClick={() => setRating(star)}
                          className="relative group transition-transform hover:scale-110 active:scale-90"
                        >
                          <Star
                            size={40}
                            className={cn(
                              "transition-all duration-300 fill-transparent stroke-white/10 stroke-[1.5px]",
                              (hoveredRating || rating) >= star && "fill-[#D4AF37] stroke-[#D4AF37] drop-shadow-[0_0_10px_rgba(212,175,55,0.5)]"
                            )}
                          />
                        </button>
                      ))}
                    </div>

                    <button
                      type="submit"
                      disabled={rating === 0}
                      className={cn(
                        "w-full py-4 rounded-xl font-black uppercase tracking-widest text-[11px] transition-all duration-300",
                        rating > 0 
                          ? "bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/20 hover:bg-[#996515]" 
                          : "bg-white/5 text-white/20 cursor-not-allowed"
                      )}
                    >
                      Enviar Avaliação
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 flex flex-col items-center text-center space-y-4"
                >
                  <div className="w-20 h-20 rounded-full bg-[#D4AF37]/10 flex items-center justify-center border border-[#D4AF37]/20 shadow-2xl shadow-[#D4AF37]/10">
                    <CheckCircle2 size={40} className="text-[#D4AF37]" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-black uppercase tracking-tighter text-white">Obrigado!</h3>
                    <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Sua avaliação foi registrada com sucesso.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
