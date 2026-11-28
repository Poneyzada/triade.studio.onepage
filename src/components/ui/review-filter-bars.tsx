"use client";

import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import * as React from "react";
import { RiStarFill } from "@remixicon/react";
import { cn } from "../../lib/utils";

const ReviewFilterGroup = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>
>(({ className, ...props }, ref) => (
  <RadioGroupPrimitive.Root
    ref={ref}
    className={cn("flex flex-col gap-2 w-full max-w-md", className)}
    {...props}
  />
));
ReviewFilterGroup.displayName = RadioGroupPrimitive.Root.displayName;

const ReviewFilterItem = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item> & {
    stars: number;
    count: number;
    total: number;
  }
>(({ className, stars, count, total, ...props }, ref) => {
  const percentage = total > 0 ? Math.round((count / total) * 100) : 0;

  return (
    <RadioGroupPrimitive.Item
      ref={ref}
      className={cn(
        "relative flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3 transition-all",
        "hover:border-[#D4AF37]/50 hover:bg-white/10",
        "data-[state=checked]:border-[#D4AF37] data-[state=checked]:bg-[#D4AF37]/5",
        className
      )}
      {...props}
    >
      {/* Star rating */}
      <div className="flex items-center gap-0.5 min-w-[72px]">
        {Array.from({ length: 5 }).map((_, i) => (
          <RiStarFill
            key={i}
            size={14}
            className={i < stars ? "text-[#D4AF37]" : "text-white/10"}
          />
        ))}
      </div>

      {/* Progress bar */}
      <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#996515]"
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* Count */}
      <span className="text-[10px] font-bold text-white/40 w-8 text-right uppercase tracking-widest">
        {count}
      </span>
    </RadioGroupPrimitive.Item>
  );
});
ReviewFilterItem.displayName = "ReviewFilterItem";

export { ReviewFilterGroup, ReviewFilterItem };
