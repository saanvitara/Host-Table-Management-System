import { Table, TableStatus, FilterState } from '../lib/types'

const BASE = 'http://localhost:5000/api'

export async function fetchTables(
  filters: Partial<FilterState> & { search?: string } = {}
): Promise<Table[]> {
  const params = new URLSearchParams()
  if (filters.status    && filters.status    !== 'all') params.set('status',    filters.status)
  if (filters.tableType && filters.tableType !== 'all') params.set('tableType', filters.tableType)
  if (filters.capacity  && filters.capacity  !== 'all') params.set('capacity',  filters.capacity)
  if (filters.search)                                   params.set('search',    filters.search)

  const res = await fetch(`${BASE}/tables?${params}`)
  if (!res.ok) throw new Error('Failed to fetch tables')
  return res.json()
}

export async function updateTableStatus(
  tableId: number,
  status: TableStatus
): Promise<Table> {
  const res = await fetch(`${BASE}/tables/${tableId}/status`, {
    method:  'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify({ status }),
  })
  if (!res.ok) throw new Error('Failed to update status')
  return res.json()
}

export async function resetTables(): Promise<Table[]> {
  const res = await fetch(`${BASE}/tables/reset`, { method: 'POST' })
  if (!res.ok) throw new Error('Failed to reset tables')
  return res.json()
}