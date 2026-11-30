import * as React from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";
import { X } from "lucide-react";

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  maxWidthClass?: string;
  zIndexClass?: string;
  ariaLabel?: string;
}

/**
 * Responsive modal / mobile-first bottom sheet following Emil Kowalski's
 * gesture & drawer principles: 1:1 pointer tracking, velocity-aware swipe
 * dismissal on mobile, and centered fast ease-out entry on desktop.
 */
export function BottomSheet({
  isOpen,
  onClose,
  children,
  maxWidthClass = "sm:max-w-lg",
  zIndexClass = "z-[220]",
  ariaLabel = "Painel interativo",
}: BottomSheetProps) {
  const dragY = useMotionValue(0);
  const backdropOpacity = useTransform(dragY, [0, 320], [1, 0]);
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  React.useEffect(() => {
    if (!isOpen) return;
    dragY.set(0);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose, dragY]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className={`fixed inset-0 ${zIndexClass} flex items-end sm:items-center justify-center sm:p-6`}
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            style={{ opacity: isMobile ? backdropOpacity : undefined }}
            onClick={onClose}
            className="absolute inset-0 bg-black/82 backdrop-blur-md cursor-pointer"
          />

          {/* Sheet / Modal Panel */}
          <motion.div
            initial={
              isMobile
                ? { y: "100%", opacity: 1 }
                : { opacity: 0, scale: 0.96, y: 12 }
            }
            animate={
              isMobile
                ? { y: 0, opacity: 1 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              isMobile
                ? { y: "100%", opacity: 1 }
                : { opacity: 0, scale: 0.96, y: 10 }
            }
            transition={
              isMobile
                ? { duration: 0.38, ease: [0.32, 0.72, 0, 1] }
                : { duration: 0.22, ease: [0.23, 1, 0.32, 1] }
            }
            drag={isMobile ? "y" : false}
            dragConstraints={{ top: 0 }}
            dragElastic={{ top: 0.08, bottom: 0.4 }}
            dragMomentum={false}
            style={{ y: isMobile ? dragY : undefined }}
            onDragEnd={(_, info) => {
              if (!isMobile) return;
              if (info.offset.y > 100 || info.velocity.y > 420) {
                onClose();
              } else {
                animate(dragY, 0, {
                  type: "spring",
                  duration: 0.4,
                  bounce: 0.15,
                  velocity: info.velocity.y,
                });
              }
            }}
            className={`relative w-full ${maxWidthClass} bg-[#0A0A0A] border border-white/15 rounded-t-[2rem] sm:rounded-3xl shadow-[0_-10px_80px_rgba(0,0,0,0.95)] z-10 flex flex-col max-h-[90dvh] overflow-hidden`}
          >
            {/* Mobile Drag Handle */}
            <div className="sm:hidden pt-3 pb-1 flex justify-center shrink-0 touch-none cursor-grab active:cursor-grabbing">
              <div className="w-11 h-1.5 rounded-full bg-white/20" />
            </div>

            {/* Close button (always accessible on mobile and desktop) */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar"
              className="flex absolute top-3.5 right-3.5 sm:top-5 sm:right-5 z-30 h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white/70 hover:text-white active:scale-95 transition-all duration-150 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="sheet-scroll flex-1 hide-scrollbar safe-bottom">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
