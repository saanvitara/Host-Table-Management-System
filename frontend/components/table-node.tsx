'use client'

import { Table, TableStatus } from '@/lib/types'
import { cn } from '@/lib/utils'
import { Users } from 'lucide-react'

interface TableNodeProps {
  table: Table
  onClick: (table: Table) => void
  isSelected: boolean
}

const statusColors: Record<TableStatus, string> = {
  available: 'bg-status-available hover:bg-status-available/80',
  occupied: 'bg-status-occupied hover:bg-status-occupied/80',
  reserved: 'bg-status-reserved hover:bg-status-reserved/80',
  cleaning: 'bg-status-cleaning hover:bg-status-cleaning/80',
}

const typeIndicators: Record<string, string> = {
  vip: 'ring-2 ring-amber-400 ring-offset-2 ring-offset-background',
  bar: 'ring-2 ring-cyan-400 ring-offset-2 ring-offset-background',
  patio: 'ring-2 ring-emerald-400 ring-offset-2 ring-offset-background',
  standard: '',
}

export function TableNode({ table, onClick, isSelected }: TableNodeProps) {
  const isCircle = table.shape === 'circle'
  const baseSize = table.capacity <= 2 ? 'w-14 h-14' : table.capacity <= 4 ? 'w-20 h-16' : table.capacity <= 6 ? 'w-24 h-18' : 'w-28 h-20'
  
  return (
    <button
      onClick={() => onClick(table)}
      className={cn(
        'absolute flex flex-col items-center justify-center transition-all duration-200 cursor-pointer',
        baseSize,
        isCircle ? 'rounded-full' : 'rounded-lg',
        statusColors[table.status],
        typeIndicators[table.tableType],
        isSelected && 'scale-110 shadow-lg shadow-primary/50 z-10',
        'hover:scale-105 active:scale-95'
      )}
      style={{
        left: table.xPosition,
        top: table.yPosition,
      }}
    >
      <span className="font-bold text-xs text-foreground/90">{table.tableNumber}</span>
      <div className="flex items-center gap-0.5 text-foreground/70">
        <Users className="w-2.5 h-2.5" />
        <span className="text-[10px]">{table.capacity}</span>
      </div>
    </button>
  )
}
