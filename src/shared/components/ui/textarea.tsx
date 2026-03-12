import * as React from "react";

import { cn } from '@/lib/utils';

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-[120px] w-full rounded-[10px] border border-[#E3E7ED] bg-[#F8F9FF] px-4 py-3 text-base text-[#2E3B44] transition-[color,box-shadow] outline-none resize-none placeholder:text-[#9CA6B5] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-[#003399] focus-visible:ring-[#003399]/20 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };