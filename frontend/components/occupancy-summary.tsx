'use client'

import { Table } from '@/lib/types'
import { CheckCircle2, XCircle, Clock, Sparkles } from 'lucide-react'

interface OccupancySummaryProps {
  tables: Table[]
}

export function OccupancySummary({ tables }: OccupancySummaryProps) {
  const available = tables.filter((t) => t.status === 'available').length
  const occupied = tables.filter((t) => t.status === 'occupied').length
  const reserved = tables.filter((t) => t.status === 'reserved').length
  const cleaning = tables.filter((t) => t.status === 'cleaning').length
  const total = tables.length

  const availablePercent = total > 0 ? (available / total) * 100 : 0

  return (
    <div className="flex items-center gap-6 p-4 bg-card rounded-xl border border-border">
      <div className="flex items-center gap-2">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-status-available/20">
          <CheckCircle2 className="w-5 h-5 text-status-available" />
        </div>
        <div>
          <p className="text-2xl font-bold">{available}</p>
          <p className="text-xs text-muted-foreground">Available</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-status-occupied/20">
          <XCircle className="w-5 h-5 text-status-occupied" />
        </div>
        <div>
          <p className="text-2xl font-bold">{occupied}</p>
          <p className="text-xs text-muted-foreground">Occupied</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-status-reserved/20">
          <Clock className="w-5 h-5 text-status-reserved" />
        </div>
        <div>
          <p className="text-2xl font-bold">{reserved}</p>
          <p className="text-xs text-muted-foreground">Reserved</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-status-cleaning/20">
          <Sparkles className="w-5 h-5 text-status-cleaning" />
        </div>
        <div>
          <p className="text-2xl font-bold">{cleaning}</p>
          <p className="text-xs text-muted-foreground">Cleaning</p>
        </div>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm text-muted-foreground">Availability</p>
          <p className="text-lg font-bold">{availablePercent.toFixed(0)}%</p>
        </div>
        <div className="w-24 h-3 rounded-full bg-secondary overflow-hidden">
          <div
            className="h-full bg-status-available transition-all duration-500"
            style={{ width: `${availablePercent}%` }}
          />
        </div>
      </div>
    </div>
  )
}
