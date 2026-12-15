import type { LucideIcon } from "lucide-react"
import { Award } from "lucide-react"

const DEFAULT_MESSAGE =
  "20% of accepted papers will be eligible for further review and possible publication in IEEE Transactions on Industry Applications"

function TickerCopy({ message, icon: Icon, textClassName }: { message: string; icon: LucideIcon; textClassName: string }) {
  return (
    <span className={`flex shrink-0 items-center gap-3 whitespace-nowrap px-6 text-sm font-bold tracking-wide ${textClassName}`}>
      <Icon className="size-4 shrink-0" />
      {message}
    </span>
  )
}

export function AnnouncementTicker({
  message = DEFAULT_MESSAGE,
  icon = Award,
  bgClassName = "bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400",
  textClassName = "text-slate-900",
}: {
  message?: string
  icon?: LucideIcon
  bgClassName?: string
  textClassName?: string
}) {
  return (
    <div className={`relative w-full overflow-hidden py-2 ${bgClassName}`}>
      <div className="flex w-max animate-marquee-seamless">
        <TickerCopy message={message} icon={icon} textClassName={textClassName} />
        <TickerCopy message={message} icon={icon} textClassName={textClassName} />
      </div>
    </div>
  )
}
