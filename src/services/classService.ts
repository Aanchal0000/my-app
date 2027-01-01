import type { FitnessClass, NewFitnessClass } from '../types'

const DELAY_MS = 500
let cache: FitnessClass[] | null = null

const wait = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms))

async function loadAll(): Promise<FitnessClass[]> {
  if (cache) return cache
  const response = await fetch(`${import.meta.env.BASE_URL}data/classes.json`)
  if (!response.ok) throw new Error('Could not load classes')
  const data = (await response.json()) as FitnessClass[]
  cache = data
  return data
}

export async function getClasses(): Promise<FitnessClass[]> {
  await wait(DELAY_MS)
  return [...(await loadAll())]
}

export async function createClass(data: NewFitnessClass): Promise<FitnessClass> {
  await wait(DELAY_MS)
  const list = await loadAll()
  const created: FitnessClass = { ...data, id: Date.now() }
  cache = [...list, created]
  return created
}

export async function updateClass(updated: FitnessClass): Promise<FitnessClass> {
  await wait(DELAY_MS)
  const list = await loadAll()
  if (!list.some((item) => item.id === updated.id)) {
    throw new Error('Class not found')
  }
  cache = list.map((item) => (item.id === updated.id ? updated : item))
  return updated
}

export async function deleteClass(id: number): Promise<void> {
  await wait(DELAY_MS)
  const list = await loadAll()
  cache = list.filter((item) => item.id !== id)
}