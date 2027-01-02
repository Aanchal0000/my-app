import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { FitnessClass } from '../types'

type Props = {
  fitnessClass: FitnessClass
  onDelete: (id: number) => void
}

export default function ClassCard({ fitnessClass, onDelete }: Props) {
  const [confirming, setConfirming] = useState(false)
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

      {confirming ? (
        <p role="alert">
          Delete this class?{' '}
          <button onClick={() => onDelete(fitnessClass.id)}>Yes, delete</button>{' '}
          <button onClick={() => setConfirming(false)}>Cancel</button>
        </p>
      ) : (
        <>
          <Link to={`/edit/${fitnessClass.id}`}>Edit</Link>{' '}
          <button onClick={() => setConfirming(true)}>Delete</button>
        </>
      )}
    </li>
  )
}