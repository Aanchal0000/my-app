import type { FitnessClass } from '../types'

type Props = {
  fitnessClass: FitnessClass
}

export default function ClassCard({ fitnessClass }: Props) {
  const spotsLeft = fitnessClass.capacity - fitnessClass.booked

  return (
    <li>
      <h2>{fitnessClass.name}</h2>
      <p>
        {fitnessClass.instructor} · {fitnessClass.category}
      </p>
      <p>
        {fitnessClass.date} at {fitnessClass.time} ({fitnessClass.durationMinutes} min)
      </p>
      <p>{fitnessClass.location}</p>
      <p>{spotsLeft > 0 ? `${spotsLeft} spots left` : 'Fully booked'}</p>
    </li>
  )
}