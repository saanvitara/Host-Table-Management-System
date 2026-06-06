'use client'

import { FilterState, TableStatus, TableType } from '@/lib/types'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Search, SlidersHorizontal } from 'lucide-react'

interface FiltersBarProps {
  filters: FilterState
  onFiltersChange: (filters: FilterState) => void
  searchQuery: string
  onSearchChange: (query: string) => void
}

export function FiltersBar({
  filters,
  onFiltersChange,
  searchQuery,
  onSearchChange,
}: FiltersBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 p-4 bg-card rounded-xl border border-border">
      <div className="flex items-center gap-2 text-muted-foreground">
        <SlidersHorizontal className="w-4 h-4" />
        <span className="text-sm font-medium">Filters</span>
      </div>

      <div className="relative flex-1 min-w-[200px]">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search table number..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9"
        />
      </div>

      <Select
        value={filters.status}
        onValueChange={(value) =>
          onFiltersChange({ ...filters, status: value as TableStatus | 'all' })
        }
      >
        <SelectTrigger className="w-[140px]">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Status</SelectItem>
          <SelectItem value="available">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-status-available" />
              Available
            </div>
          </SelectItem>
          <SelectItem value="occupied">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-status-occupied" />
              Occupied
            </div>
          </SelectItem>
          <SelectItem value="reserved">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-status-reserved" />
              Reserved
            </div>
          </SelectItem>
          <SelectItem value="cleaning">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-status-cleaning" />
              Cleaning
            </div>
          </SelectItem>
        </SelectContent>
      </Select>

      <Select
        value={filters.capacity}
        onValueChange={(value) =>
          onFiltersChange({ ...filters, capacity: value })
        }
      >
        <SelectTrigger className="w-[140px]">
          <SelectValue placeholder="Capacity" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Sizes</SelectItem>
          <SelectItem value="2">2 seats</SelectItem>
          <SelectItem value="4">4 seats</SelectItem>
          <SelectItem value="6+">6+ seats</SelectItem>
        </SelectContent>
      </Select>

      <Select
        value={filters.tableType}
        onValueChange={(value) =>
          onFiltersChange({ ...filters, tableType: value as TableType | 'all' })
        }
      >
        <SelectTrigger className="w-[140px]">
          <SelectValue placeholder="Type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Types</SelectItem>
          <SelectItem value="standard">Standard</SelectItem>
          <SelectItem value="vip">VIP</SelectItem>
          <SelectItem value="patio">Patio</SelectItem>
          <SelectItem value="bar">Bar</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
