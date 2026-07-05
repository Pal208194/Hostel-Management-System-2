import { cn } from "@/lib/utils"

export function ProgressBar({
  value,
  className,
  barClassName,
}: {
  value: number // 0 - 100
  className?: string
  barClassName?: string
}) {
  const pct = Math.max(0, Math.min(100, value))
  return (
    <div className={cn("h-2 w-full overflow-hidden rounded-full bg-secondary", className)}>
      <div
        className={cn("h-full rounded-full bg-primary transition-all", barClassName)}
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}

export function BarRow({
  label,
  value,
  max,
  caption,
  barClassName,
}: {
  label: string
  value: number
  max: number
  caption?: string
  barClassName?: string
}) {
  const pct = max > 0 ? (value / max) * 100 : 0
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="font-mono text-muted-foreground">{caption ?? value}</span>
      </div>
      <ProgressBar value={pct} barClassName={barClassName} />
    </div>
  )
}
