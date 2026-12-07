import { useId, type ReactNode } from 'react'

type NumberFieldProps = {
  label: string
  hideLabel?: boolean
  value: string
  placeholder?: string
  onChange: (value: string) => void
  error?: string
  icon?: ReactNode
  inputMode?: 'decimal' | 'numeric'
}
export function NumberField({
  label,
  hideLabel = false,
  value,
  placeholder = '0',
  onChange,
  error,
  icon,
  inputMode = 'decimal',
}: NumberFieldProps) {
  const id = useId()
  const errorId = `${id}-error`

  return (
    <div className='flex flex-col gap-2'>
      <div
        className={`flex items-baseline justify-between ${hideLabel ? 'sr-only' : ''}`}
      >
        <label className='text-sm font-semibold text-slate-500' htmlFor={id}>
          {label}
        </label>
        {error && (
          <span id={errorId} className='text-sm font-semibold text-orange-700'>
            {error}
          </span>
        )}
      </div>

      <div className='relative'>
        {icon && (
          <span
            className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-400'
            aria-hidden='true'
          >
            {icon}
          </span>
        )}
        <input
          id={id}
          inputMode={inputMode}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`w-full h-12 rounded-xl bg-slate-100 px-4 text-right font-display text-2xl font-bold outline-none
      focus:ring-2 focus:ring-slate-900 ${icon ? 'pl-10' : ''} ${error ? 'ring-2 ring-orange-700' : ''}`}
        />
      </div>
    </div>
  )
}
