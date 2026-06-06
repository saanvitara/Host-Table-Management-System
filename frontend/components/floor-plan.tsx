'use client'

import { Table } from '@/lib/types'
import { TableNode } from './table-node'

interface FloorPlanProps {
  tables: Table[]
  selectedTable: Table | null
  onTableClick: (table: Table) => void
}

export function FloorPlan({ tables, selectedTable, onTableClick }: FloorPlanProps) {
  return (
    <div className="relative w-full h-full bg-card rounded-xl border border-border overflow-hidden">
      {/* Section Labels */}
      <div className="absolute top-4 left-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
        Main Dining
      </div>
      <div className="absolute top-[280px] left-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
        VIP Section
      </div>
      <div className="absolute top-[260px] right-20 text-xs font-medium text-muted-foreground uppercase tracking-wider">
        Bar
      </div>
      <div className="absolute top-[410px] left-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
        Patio
      </div>

      {/* Section Dividers */}
      <div className="absolute top-[260px] left-4 right-4 h-px bg-border" />
      <div className="absolute top-[400px] left-4 right-4 h-px bg-border" />

      {/* Bar Counter */}
      <div className="absolute top-[280px] right-8 w-4 h-[100px] bg-secondary rounded-lg" />

      {/* Entrance Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg">
        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        <span className="text-xs font-medium text-muted-foreground">Entrance</span>
      </div>

      {/* Tables */}
      {tables.map((table) => (
        <TableNode
          key={table.id}
          table={table}
          onClick={onTableClick}
          isSelected={selectedTable?.id === table.id}
        />
      ))}

      {/* Legend */}
      <div className="absolute bottom-4 right-4 flex items-center gap-4 px-4 py-2 bg-secondary/80 backdrop-blur-sm rounded-lg">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-status-available" />
          <span className="text-xs text-muted-foreground">Available</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-status-occupied" />
          <span className="text-xs text-muted-foreground">Occupied</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-status-reserved" />
          <span className="text-xs text-muted-foreground">Reserved</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-status-cleaning" />
          <span className="text-xs text-muted-foreground">Cleaning</span>
        </div>
      </div>
    </div>
  )
}
