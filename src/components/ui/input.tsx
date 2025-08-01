import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "file:text-ink-900 placeholder:text-mid-grey-400 selection:bg-orange-500 selection:text-white dark:bg-ink-800 border-mid-grey-400 flex h-9 w-full min-w-0 rounded-md border bg-warm-grey-100 px-3 py-1 text-body transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-body file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "focus-visible:border-orange-500 focus-visible:ring-orange-500 focus-visible:ring-[2px] focus-visible:ring-offset-2",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Input }
