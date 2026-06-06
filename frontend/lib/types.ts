export type TableStatus = 'available' | 'occupied' | 'reserved' | 'cleaning'

export type TableType = 'standard' | 'vip' | 'patio' | 'bar'

export type Section = 'indoor' | 'outdoor' | 'bar' | 'patio'

export interface Table {
  id: number
  tableNumber: string
  capacity: number
  tableType: TableType
  section: Section
  status: TableStatus
  xPosition: number
  yPosition: number
  notes?: string
  shape?: 'rectangle' | 'circle'
}

export interface FilterState {
  status: TableStatus | 'all'
  capacity: string
  tableType: TableType | 'all'
}
