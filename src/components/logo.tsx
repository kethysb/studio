import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("text-2xl font-medium tracking-[0.2em] text-white", className)}>
      AURORA
    </div>
  )
}

    