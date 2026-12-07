type TipButtonProps = {
  active: boolean
  percent: number
  onClick: () => void
}
export function TipButton({ active, percent, onClick }: TipButtonProps) {
  return (
    <button
      type='button'
      aria-pressed={active}
      className={`h-12 rounded-xl font-display text-xl font-bold cursor-pointer ${active ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-900 hover:bg-slate-200'}`}
      onClick={onClick}
    >
      {percent}%
    </button>
  )
}
