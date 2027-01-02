import { useEffect, useState } from 'react'
import type { ChangeEvent, FocusEvent, FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { createClass, getClasses, updateClass } from '../services/classService'
import type { Category, NewFitnessClass } from '../types'

const categories: Category[] = ['Yoga', 'HIIT', 'Pilates', 'Spin', 'Strength', 'Zumba']

const emptyForm: NewFitnessClass = {
  name: '',
  instructor: '',
  category: 'Yoga',
  date: '',
  time: '',
  durationMinutes: 60,
  location: '',
  capacity: 20,
  booked: 0,
}

type Errors = Partial<Record<keyof NewFitnessClass, string>>

function validate(values: NewFitnessClass): Errors {
  const errors: Errors = {}
  if (values.name.trim().length < 3) errors.name = 'Class name must be at least 3 characters.'
  if (!values.instructor.trim()) errors.instructor = 'Instructor is required.'
  if (!values.location.trim()) errors.location = 'Location is required.'
  if (!values.date) errors.date = 'Please choose a date.'
  if (!values.time) errors.time = 'Please choose a time.'
  if (values.durationMinutes < 15 || values.durationMinutes > 180) {
    errors.durationMinutes = 'Duration must be between 15 and 180 minutes.'
  }
  if (values.capacity < 1 || values.capacity > 100) {
    errors.capacity = 'Capacity must be between 1 and 100.'
  }
  if (values.booked < 0 || values.booked > values.capacity) {
    errors.booked = 'Booked must be between 0 and the capacity.'
  }
  return errors
}

type FieldProps = {
  label: string
  name: keyof NewFitnessClass
  type?: string
  value: string | number
  error?: string
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
  onBlur: (event: FocusEvent<HTMLInputElement>) => void
}

function Field({ label, name, type = 'text', value, error, onChange, onBlur }: FieldProps) {
  return (
    <div>
      <label htmlFor={name}>{label}</label>{' '}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
      />
      {error && (
        <p id={`${name}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export default function ClassFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [values, setValues] = useState<NewFitnessClass>(emptyForm)
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [loading, setLoading] = useState(Boolean(id))
  const [saving, setSaving] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    getClasses()
      .then((list) => {
        const found = list.find((item) => item.id === Number(id))
        if (found) setValues(found)
        else setSubmitError('That class could not be found.')
      })
      .catch(() => setSubmitError('Sorry, we could not load that class.'))
      .finally(() => setLoading(false))
  }, [id])

  const errors = validate(values)
  const hasErrors = Object.keys(errors).length > 0
  const shown = (name: keyof NewFitnessClass) => (touched[name] ? errors[name] : undefined)

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = event.target
    setValues((current) => ({
      ...current,
      [name]: type === 'number' ? Number(value) : value,
    }))
  }

  const handleBlur = (event: FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name } = event.target
    setTouched((current) => ({ ...current, [name]: true }))
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (hasErrors) return
    setSaving(true)
    setSubmitError(null)
    try {
      if (id) await updateClass({ ...values, id: Number(id) })
      else await createClass(values)
      navigate('/list')
    } catch {
      setSubmitError('Sorry, we could not save the class. Please try again.')
      setSaving(false)
    }
  }

  if (loading) return <p>Loading class...</p>

  return (
    <main>
      <h1>{id ? 'Edit class' : 'Add class'}</h1>
      <form onSubmit={handleSubmit} noValidate>
        <Field label="Class name" name="name" value={values.name} error={shown('name')} onChange={handleChange} onBlur={handleBlur} />
        <Field label="Instructor" name="instructor" value={values.instructor} error={shown('instructor')} onChange={handleChange} onBlur={handleBlur} />

        <div>
          <label htmlFor="category">Category</label>{' '}
          <select id="category" name="category" value={values.category} onChange={handleChange} onBlur={handleBlur}>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <Field label="Date" name="date" type="date" value={values.date} error={shown('date')} onChange={handleChange} onBlur={handleBlur} />
        <Field label="Time" name="time" type="time" value={values.time} error={shown('time')} onChange={handleChange} onBlur={handleBlur} />
        <Field label="Duration (minutes)" name="durationMinutes" type="number" value={values.durationMinutes} error={shown('durationMinutes')} onChange={handleChange} onBlur={handleBlur} />
        <Field label="Location" name="location" value={values.location} error={shown('location')} onChange={handleChange} onBlur={handleBlur} />
        <Field label="Capacity" name="capacity" type="number" value={values.capacity} error={shown('capacity')} onChange={handleChange} onBlur={handleBlur} />
        <Field label="Booked" name="booked" type="number" value={values.booked} error={shown('booked')} onChange={handleChange} onBlur={handleBlur} />

        {submitError && <p role="alert">{submitError}</p>}

        <button type="submit" disabled={hasErrors || saving}>
          {saving ? 'Saving...' : 'Save class'}
        </button>
      </form>
    </main>
  )
}