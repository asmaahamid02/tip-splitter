import { NumberField } from './NumberField'
import { TipButton } from './TipButton'

const TIP_OPTIONS = [5, 10, 15, 25, 50]

type TipSelectorProps = {
  selectedTip: number | null
  customTip: string
  onSelectTip: (percent: number) => void
  onCustomChange: (value: string) => void
}
export function TipSelector({
  selectedTip,
  customTip,
  onSelectTip,
  onCustomChange,
}: TipSelectorProps) {
  return (
    <fieldset>
      <legend className='mb-2 text-sm font-semibold text-slate-500'>
        Select tip %
      </legend>
      <div className='grid grid-cols-2 md:grid-cols-3 gap-3'>
        {TIP_OPTIONS.map((percent) => (
          <TipButton
            key={percent}
            percent={percent}
            active={customTip === '' && selectedTip === percent}
            onClick={() => onSelectTip(percent)}
          />
        ))}

        <NumberField
          label='Custom tip percent'
          hideLabel
          placeholder='Custom'
          value={customTip}
          onChange={onCustomChange}
        />
      </div>
    </fieldset>
  )
}
