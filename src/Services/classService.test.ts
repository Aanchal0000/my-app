import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { FitnessClass } from '../types'

function makeClass(id: number, name: string): FitnessClass {
  return {
    id,
    name,
    instructor: 'Sita Sharma',
    category: 'Yoga',
    date: '2027-01-11',
    time: '07:00',
    durationMinutes: 60,
    location: 'Studio A',
    capacity: 20,
    booked: 12,
  }
}

const sample = [makeClass(1, 'Sunrise Yoga'), makeClass(2, 'Core Pilates')]

async function loadService() {
  vi.resetModules()
  return await import('./classService')
}

beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({ ok: true, json: async () => sample }),
  )
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('classService', () => {
  it('loads classes from the JSON file', async () => {
    const { getClasses } = await loadService()
    const result = await getClasses()
    expect(result).toHaveLength(2)
    expect(result[0].name).toBe('Sunrise Yoga')
  })

  it('throws an error when the JSON file cannot be loaded', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }))
    const { getClasses } = await loadService()
    await expect(getClasses()).rejects.toThrow('Could not load classes')
  })

  it('creates a class in client state', async () => {
    const { createClass, getClasses } = await loadService()
    const { id: _id, ...newClass } = makeClass(0, 'Evening Zumba')
    await createClass(newClass)
    const result = await getClasses()
    expect(result).toHaveLength(3)
    expect(result.some((item) => item.name === 'Evening Zumba')).toBe(true)
  })

  it('deletes a class from client state', async () => {
    const { deleteClass, getClasses } = await loadService()
    await deleteClass(1)
    const result = await getClasses()
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe(2)
  })
})