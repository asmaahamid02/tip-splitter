export const calculateSplit = (
  bill: number,
  tipPercent: number,
  people: number,
) => {
  if (people <= 0) {
    throw new Error('Number of people must be greater than zero.')
  }
  const tipAmount = (bill * tipPercent) / 100
  const tipPerPerson = tipAmount / people
  const totalPerPerson = bill / people + tipPerPerson

  return { tipPerPerson, totalPerPerson }
}
