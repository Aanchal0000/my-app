export type Category = 'Yoga' | 'HIIT' | 'Pilates' | 'Spin' | 'Strength' | 'Zumba'

export type FitnessClass = {
  id: number
  name: string
  instructor: string
  category: Category
  date: string
  time: string
  durationMinutes: number
  location: string
  capacity: number
  booked: number
}

export type NewFitnessClass = Omit<FitnessClass, 'id'>