import { DollarSignIcon, UserIcon } from 'lucide-react'
import { NumberField } from './NumberField'
import { TipSelector } from './TipSelector'
import { ResultPanel } from './ResultPanel'
import { calculateSplit } from '../utils/calculate'
import { useState } from 'react'
import { formatCurrency } from '../utils/formatCurrency'

export function TipCalculator() {
  const [bill, setBill] = useState('')
  const [customTip, setCustomTip] = useState('')
  const [people, setPeople] = useState('')
  const [selectedTip, setSelectedTip] = useState<number | null>(null)

  const handleSelectTip = (percent: number) => {
    setSelectedTip(percent)
    setCustomTip('')
  }

  const handleCustomTipChange = (value: string) => {
    if (/^\d*\.?\d{0,2}$/.test(value)) {
      setCustomTip(value)
    }
    setSelectedTip(null)
  }

  const handleReset = () => {
    setBill('')
    setCustomTip('')
    setPeople('')
    setSelectedTip(null)
  }

  const billAmount = parseFloat(bill)
  const tipPercent = customTip !== '' ? parseFloat(customTip) : selectedTip
  const numOfPeople = parseInt(people, 10)

  const zeroPeople = people !== '' && numOfPeople === 0
  const isValid =
    billAmount >= 0 && tipPercent !== null && tipPercent >= 0 && numOfPeople > 0
  const { tipPerPerson, totalPerPerson } = isValid
    ? calculateSplit(billAmount, tipPercent, numOfPeople)
    : { tipPerPerson: 0, totalPerPerson: 0 }

  const canReset =
    bill !== '' || customTip !== '' || selectedTip !== null || people !== ''

  return (
    <section className='w-full max-w-4xl bg-white rounded-3xl shadow-xl shadow-slate-900/5 p-6 md:p-8 grid gap-6 md:grid-cols-2 md:gap-12'>
      <article className='flex flex-col gap-6'>
        <NumberField
          label='Bill'
          value={bill}
          onChange={(value) => {
            if (/^\d*\.?\d{0,2}$/.test(value)) {
              setBill(value)
            }
          }}
          icon={<DollarSignIcon size={18} />}
        />

        <TipSelector
          selectedTip={selectedTip}
          customTip={customTip}
          onSelectTip={handleSelectTip}
          onCustomChange={handleCustomTipChange}
        />

        <NumberField
          label='Number of people'
          inputMode='numeric'
          value={people}
          onChange={(value) => {
            if (/^\d*$/.test(value)) {
              setPeople(value)
            }
          }}
          error={zeroPeople ? "Can't be zero" : undefined}
          icon={<UserIcon size={18} />}
        />
      </article>

      <ResultPanel
        tipAmount={formatCurrency(tipPerPerson)}
        total={formatCurrency(totalPerPerson)}
        disabled={!canReset}
        onReset={handleReset}
      />
    </section>
  )
}
