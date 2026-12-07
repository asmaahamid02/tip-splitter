type ResultPanelProps = {
  tipAmount: string
  total: string
  disabled: boolean
  onReset: () => void
}

export function ResultPanel({
  tipAmount,
  total,
  disabled,
  onReset,
}: ResultPanelProps) {
  return (
    <article className='bg-slate-900 rounded-2xl p-6 md:p-8 flex flex-col justify-between gap-8'>
      <div className='flex flex-col gap-7'>
        <ResultRow label='Tip amount' amount={tipAmount} />
        <ResultRow label='Total' amount={total} />
      </div>

      <button
        type='button'
        disabled={disabled}
        onClick={onReset}
        className='h-12 uppercase cursor-pointer rounded-xl bg-lime-300 text-slate-900 font-display font-bold tracking-widest hover:bg-lime-200 disabled:opacity-40 disabled:cursor-not-allowed'
      >
        Reset
      </button>
    </article>
  )
}

function ResultRow({ label, amount }: { label: string; amount: string }) {
  return (
    <div className='flex items-center justify-between gap-4'>
      <div className='flex flex-col'>
        <span className='font-semibold text-white'>{label}</span>
        <span className='text-sm text-slate-400'>/ person</span>
      </div>
      <span className='font-display text-3xl font-bold text-lime-300 md:text-5xl'>
        {amount}
      </span>
    </div>
  )
}
