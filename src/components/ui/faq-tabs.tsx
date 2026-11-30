import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "../../lib/utils";

export const FAQ = ({
  title = "FAQs",
  subtitle = "Frequently Asked Questions",
  categories,
  faqData,
  className,
  ...props
}: any) => {
  const categoryKeys = Object.keys(categories);
  const [selectedCategory, setSelectedCategory] = useState(categoryKeys[0]);

  return (
    <section
      className={cn(
        "relative overflow-hidden bg-transparent px-4 py-8 md:py-12 text-foreground",
        className
      )}
      {...props}
    >
      <FAQHeader title={title} subtitle={subtitle} />
      <FAQTabs
        categories={categories}
        selected={selectedCategory}
        setSelected={setSelectedCategory}
      />
      <FAQList faqData={faqData} selected={selectedCategory} />
    </section>
  );
};

const FAQHeader = ({ title, subtitle }: any) => (
  <div className="relative z-10 flex flex-col items-center justify-center text-center">
    <span className="mb-2.5 inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full font-black text-[#D4AF37] uppercase tracking-widest text-[10px]">
      {subtitle}
    </span>
    <h2 className="mb-5 text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">
      Perguntas <span className="text-[#D4AF37]">{title}</span>
    </h2>
    <span className="pointer-events-none absolute -top-[320px] left-1/2 z-0 h-[420px] w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#D4AF37]/10 to-[#D4AF37]/5 blur-3xl" />
  </div>
);

const FAQTabs = ({ categories, selected, setSelected }: any) => (
  <div className="relative z-10 flex flex-wrap items-center justify-center gap-2">
    {Object.entries(categories).map(([key, label]: any) => {
      const isSelected = selected === key;
      return (
        <button
          key={key}
          type="button"
          onClick={() => setSelected(key)}
          className={cn(
            "relative overflow-hidden whitespace-nowrap rounded-full border px-4 py-2 text-[10px] md:text-xs font-bold uppercase tracking-widest transition-colors duration-150 active:scale-[0.97] cursor-pointer",
            isSelected
              ? "border-[#D4AF37] text-black"
              : "border-white/10 bg-white/[0.03] text-white/50 hover:text-white hover:border-white/20"
          )}
        >
          {isSelected && (
            <motion.span
              layoutId="faq-active-pill"
              transition={{ type: "spring", duration: 0.35, bounce: 0.14 }}
              className="absolute inset-0 z-0 bg-gradient-to-r from-[#D4AF37] to-[#996515] shadow-[0_0_20px_rgba(212,175,55,0.25)]"
            />
          )}
          <span className="relative z-10">{label}</span>
        </button>
      );
    })}
  </div>
);

const FAQList = ({ faqData, selected }: any) => (
  <div className="mx-auto mt-7 max-w-3xl">
    <AnimatePresence mode="wait">
      {Object.entries(faqData).map(([category, questions]: any) => {
        if (selected === category) {
          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="space-y-3.5"
            >
              {questions.map((faq: any, index: number) => (
                <FAQItem key={index} defaultOpen={index === 0} {...faq} />
              ))}
            </motion.div>
          );
        }
        return null;
      })}
    </AnimatePresence>
  </div>
);

const FAQItem = ({ question, answer, defaultOpen = false }: any) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <motion.div
      animate={isOpen ? "open" : "closed"}
      className={cn(
        "rounded-2xl border transition-colors duration-200 overflow-hidden",
        isOpen
          ? "bg-[#111] border-[#D4AF37]/30"
          : "bg-[#0A0A0A] border-white/10 hover:border-white/20"
      )}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between gap-4 p-5 md:p-6 text-left cursor-pointer"
      >
        <span
          className={cn(
            "text-xs md:text-sm font-bold uppercase tracking-wider transition-colors duration-150",
            isOpen ? "text-[#D4AF37]" : "text-white"
          )}
        >
          {question}
        </span>
        <motion.span
          variants={{
            open: { rotate: "45deg" },
            closed: { rotate: "0deg" },
          }}
          transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
          className="shrink-0"
        >
          <Plus
            className={cn(
              "h-5 w-5 transition-colors duration-150",
              isOpen ? "text-[#D4AF37]" : "text-white/50"
            )}
          />
        </motion.span>
      </button>
      <motion.div
        initial={false}
        animate={{
          height: isOpen ? "auto" : "0px",
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
        className="overflow-hidden px-5 md:px-6"
      >
        <p className="pb-6 text-white/60 text-xs md:text-sm leading-relaxed">{answer}</p>
      </motion.div>
    </motion.div>
  );
};
