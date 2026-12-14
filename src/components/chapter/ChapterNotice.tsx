import { CircleAlert } from 'lucide-react'

export function ChapterNotice({ text }: { text: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-danger bg-danger-soft px-2 py-0.5 text-xs font-semibold text-danger">
      <CircleAlert aria-hidden size={14} strokeWidth={1.75} />
      {text}
    </span>
  )
}
