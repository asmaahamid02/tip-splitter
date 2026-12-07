import { TipCalculator } from './components/TipCalculator'

function App() {
  return (
    <main className='min-h-screen bg-slate-100 text-slate-900 flex flex-col items-center gap-8 px-4 py-8 md:py-14'>
      <h1 className='font-display text-2xl md:text-3xl font-bold tracking-wide'>
        Tip Splitter
      </h1>

      <TipCalculator />
    </main>
  )
}

export default App
